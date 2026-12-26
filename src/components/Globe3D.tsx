import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Compass, Pause, Play, RotateCcw } from 'lucide-react';
import { Destination } from '../types';
import { useAerova } from '../context/AerovaContext';

const GLOBE_RADIUS = 2.0;

// Module-level reusable math helpers (zero GC inside animation loop)
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _targetCam = new THREE.Vector3();

function latLngToVec3(lat: number, lng: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

// Stylized recognizable continental outlines [lng, lat] pairs for zero-dependency procedural Earth texture
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [[-168, 65], [-140, 70], [-115, 68], [-90, 62], [-78, 52], [-60, 48], [-70, 42], [-76, 35], [-81, 25], [-86, 21], [-97, 22], [-96, 17], [-84, 9], [-78, 8], [-82, 11], [-95, 16], [-108, 23], [-117, 32], [-124, 41], [-125, 49], [-136, 57], [-152, 60], [-166, 61]],
  // Greenland
  [[-55, 60], [-42, 60], [-20, 71], [-18, 80], [-40, 83], [-62, 78], [-58, 68]],
  // South America
  [[-78, 9], [-66, 11], [-51, 2], [-35, -6], [-38, -16], [-45, -24], [-53, -34], [-65, -43], [-68, -55], [-74, -50], [-72, -36], [-71, -18], [-81, -5], [-79, 2]],
  // Europe
  [[-10, 36], [-9, 43], [-2, 43], [-5, 48], [2, 51], [8, 54], [10, 58], [5, 62], [18, 69], [30, 70], [42, 66], [42, 50], [32, 46], [26, 41], [23, 37], [15, 38], [13, 45], [5, 43], [-2, 36]],
  // UK & Ireland
  [[-6, 50], [-5, 58], [1, 55], [2, 51]],
  // Africa
  [[-17, 15], [-12, 27], [-6, 35], [10, 37], [25, 32], [33, 31], [43, 12], [51, 12], [41, -4], [40, -16], [34, -26], [27, -34], [18, -34], [14, -22], [12, -6], [8, 4], [-5, 5], [-14, 9]],
  // Madagascar
  [[44, -25], [47, -13], [50, -16], [47, -25]],
  // Asia
  [[27, 41], [42, 42], [48, 30], [58, 22], [68, 24], [76, 8], [86, 21], [95, 16], [103, 2], [108, 12], [116, 22], [122, 31], [129, 36], [135, 42], [142, 52], [158, 58], [176, 66], [148, 72], [105, 75], [70, 72], [48, 68], [40, 50], [30, 46]],
  // Japan
  [[130, 31], [136, 34], [141, 38], [145, 44], [141, 44], [136, 37], [130, 33]],
  // Indonesia / Maritime SE Asia
  [[96, 5], [105, -6], [118, -8], [126, -7], [118, -2], [108, 2], [99, 3]],
  // Australia
  [[114, -22], [129, -13], [142, -11], [153, -27], [149, -37], [137, -35], [125, -33], [115, -34], [113, -26]],
  // New Zealand
  [[167, -46], [174, -41], [178, -37], [174, -35], [171, -41]],
  // Antarctica hint
  [[-180, -78], [-120, -74], [-60, -68], [0, -72], [60, -70], [120, -69], [180, -78], [180, -90], [-180, -90]],
];

function createEarthTextures(maxAnisotropy: number, destinations: Destination[]) {
  const width = 1024;
  const height = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext('2d')!;

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#0C1E35');
  oceanGrad.addColorStop(0.25, '#091A30');
  oceanGrad.addColorStop(0.5, '#071426');
  oceanGrad.addColorStop(0.75, '#091A30');
  oceanGrad.addColorStop(1, '#0E223A');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Ocean is smoother (darker roughness)
  rctx.fillStyle = '#3B3B3B';
  rctx.fillRect(0, 0, width, height);

  const toXY = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];

  // Subtle lat/lng graticule lines
  ctx.strokeStyle = 'rgba(81, 201, 232, 0.11)';
  ctx.lineWidth = 0.8;
  for (let lat = -60; lat <= 60; lat += 20) {
    const [, y] = toXY(0, lat);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  for (let lng = -150; lng <= 180; lng += 30) {
    const [x] = toXY(lng, 0);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Draw continents with champagne-lit deep ocean slate and crisp sky coastlines
  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    rctx.beginPath();
    poly.forEach(([lng, lat], i) => {
      const [x, y] = toXY(lng, lat);
      if (i === 0) {
        ctx.moveTo(x, y);
        rctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
        rctx.lineTo(x, y);
      }
    });
    ctx.closePath();
    rctx.closePath();

    ctx.fillStyle = '#183656';
    ctx.fill();
    ctx.strokeStyle = 'rgba(81, 201, 232, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Land is rougher (matte)
    rctx.fillStyle = '#C8C8C8';
    rctx.fill();
  }

  // Soft golden city halos around featured global destinations
  destinations.forEach((d) => {
    const [x, y] = toXY(d.coordinates.lng, d.coordinates.lat);
    const g = ctx.createRadialGradient(x, y, 0, x, y, 18);
    g.addColorStop(0, 'rgba(216, 183, 121, 0.95)');
    g.addColorStop(0.35, 'rgba(216, 183, 121, 0.35)');
    g.addColorStop(1, 'rgba(216, 183, 121, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
  });

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAnisotropy;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.anisotropy = maxAnisotropy;

  return { colorTex, roughTex };
}

interface Globe3DProps {
  destinations: Destination[];
  selectedSlug: string | null;
  onSelect: (dest: Destination) => void;
  heightClass?: string;
  compact?: boolean;
  showDock?: boolean;
}

const ROUTE_PAIRS: Array<[string, string]> = [
  ['new-york', 'london'],
  ['new-york', 'paris'],
  ['new-york', 'istanbul'],
  ['london', 'dubai'],
  ['london', 'switzerland'],
  ['paris', 'rome'],
  ['paris', 'barcelona'],
  ['istanbul', 'dubai'],
  ['dubai', 'maldives'],
  ['dubai', 'tokyo'],
  ['dubai', 'bali'],
  ['tokyo', 'seoul'],
  ['seoul', 'bali'],
  ['switzerland', 'istanbul'],
];

export function Globe3D({
  destinations,
  selectedSlug,
  onSelect,
  heightClass = 'h-[560px]',
  compact = false,
  showDock = true,
}: Globe3DProps) {
  const { t } = useAerova();
  const mountRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const destinationsRef = useRef(destinations);
  destinationsRef.current = destinations;

  const [autoRotate, setAutoRotate] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [dockOpen, setDockOpen] = useState(!compact);
  const [webglError, setWebglError] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const showRoutesRef = useRef(showRoutes);
  showRoutesRef.current = showRoutes;
  const selectedSlugRef = useRef(selectedSlug);
  selectedSlugRef.current = selectedSlug;

  const focusTriggerRef = useRef<((slug: string | null) => void) | null>(null);

  useEffect(() => {
    focusTriggerRef.current?.(selectedSlug);
  }, [selectedSlug]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL strictly from renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 560);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();

    // Procedural studio environment for metallic gold pins & satin ocean highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 560;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(1.2, 2.2, 5.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 9.5;
    controls.rotateSpeed = 0.55;

    // Warm key + cool sky/ground fill + sky-blue rim
    const hemi = new THREE.HemisphereLight(0x88d4f2, 0x071426, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe9c2, 2.2);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x51c9e8, 1.4);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    // Subtle deep-space starfield
    const starCount = 420;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 14 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.055,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Earth sphere with procedural CanvasTexture
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { colorTex, roughTex } = createEarthTextures(maxAniso, destinationsRef.current);
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: colorTex,
      roughnessMap: roughTex,
      roughness: 0.78,
      metalness: 0.16,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Fresnel atmospheric glow shell
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.075, 48, 32);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float fresnel = pow(1.0 - abs(dot(vNormal, normalize(vViewPos))), 2.8);
          vec3 col = mix(vec3(0.318, 0.788, 0.910), vec3(0.847, 0.718, 0.475), fresnel * 0.25);
          gl_FragColor = vec4(col, fresnel * 0.48);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    globeGroup.add(atmosMesh);

    // Subtle orbital meridian ring
    const ringGeo = new THREE.TorusGeometry(GLOBE_RADIUS * 1.18, 0.004, 8, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd8b779,
      transparent: true,
      opacity: 0.2,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI * 0.43;
    orbitalRing.rotation.y = Math.PI * 0.08;
    globeGroup.add(orbitalRing);

    // Composite 3-part destination beacon pins
    const pinHitTargets: THREE.Mesh[] = [];
    const pinGroups = new Map<string, { group: THREE.Group; capMat: THREE.MeshStandardMaterial; ring: THREE.Mesh }>();

    const baseGeo = new THREE.CylinderGeometry(0.038, 0.048, 0.012, 16);
    const stemGeo = new THREE.CylinderGeometry(0.009, 0.012, 0.14, 12);
    const capGeo = new THREE.SphereGeometry(0.032, 16, 12);
    const haloRingGeo = new THREE.RingGeometry(0.046, 0.064, 24);
    const hitGeo = new THREE.SphereGeometry(0.14, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xd8b779, metalness: 0.9, roughness: 0.22 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xe6d3a7, metalness: 0.85, roughness: 0.28 });

    const destBySlug = new Map<string, Destination>();
    destinationsRef.current.forEach((dest) => {
      destBySlug.set(dest.slug, dest);
      const pos = latLngToVec3(dest.coordinates.lat, dest.coordinates.lng, GLOBE_RADIUS);
      const pinGroup = new THREE.Group();
      pinGroup.position.copy(pos);
      const normal = pos.clone().normalize();
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = 0.006;
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.075;
      const capMat = new THREE.MeshStandardMaterial({
        color: dest.featured ? 0xd8b779 : 0x51c9e8,
        emissive: dest.featured ? 0x6b4f1b : 0x175a6e,
        emissiveIntensity: 0.65,
        metalness: 0.35,
        roughness: 0.25,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 0.155;

      const haloRing = new THREE.Mesh(
        haloRingGeo,
        new THREE.MeshBasicMaterial({
          color: 0x51c9e8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        })
      );
      haloRing.rotation.x = -Math.PI / 2;
      haloRing.position.y = 0.015;

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.12;
      hitMesh.userData.slug = dest.slug;
      hitMesh.layers.set(1);

      pinGroup.add(base, stem, cap, haloRing, hitMesh);
      globeGroup.add(pinGroup);
      pinHitTargets.push(hitMesh);
      pinGroups.set(dest.slug, { group: pinGroup, capMat, ring: haloRing });
    });

    // Animated great-circle flight arcs
    const routesGroup = new THREE.Group();
    const arcPulses: Array<{ curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number; offset: number }> = [];
    const pulseGeo = new THREE.SphereGeometry(0.02, 10, 8);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const arcMat = new THREE.MeshBasicMaterial({
      color: 0x51c9e8,
      transparent: true,
      opacity: 0.34,
    });
    const arcGeos: THREE.BufferGeometry[] = [];

    ROUTE_PAIRS.forEach(([fromSlug, toSlug], idx) => {
      const a = destBySlug.get(fromSlug);
      const b = destBySlug.get(toSlug);
      if (!a || !b) return;
      latLngToVec3(a.coordinates.lat, a.coordinates.lng, GLOBE_RADIUS + 0.015, _vecA);
      latLngToVec3(b.coordinates.lat, b.coordinates.lng, GLOBE_RADIUS + 0.015, _vecB);
      const start = _vecA.clone();
      const end = _vecB.clone();
      const dist = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.22 + dist * 0.16);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.006, 6, false);
      arcGeos.push(tubeGeo);
      const tube = new THREE.Mesh(tubeGeo, arcMat);
      routesGroup.add(tube);

      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      routesGroup.add(pulse);
      arcPulses.push({
        curve,
        mesh: pulse,
        speed: 0.16 + (idx % 4) * 0.035,
        offset: (idx * 0.17) % 1,
      });
    });
    globeGroup.add(routesGroup);

    // Camera transition state
    let transitionActive = false;
    const focusDestination = (slug: string | null) => {
      pinGroups.forEach(({ group, capMat, ring }, key) => {
        const isSel = key === slug;
        const baseScale = isSel ? 1.45 : 1.0;
        group.scale.setScalar(baseScale);
        capMat.color.setHex(isSel ? 0xffffff : destBySlug.get(key)?.featured ? 0xd8b779 : 0x51c9e8);
        capMat.emissiveIntensity = isSel ? 1.2 : 0.65;
        ring.scale.setScalar(isSel ? 1.4 : 1.0);
      });

      if (!slug) {
        _targetCam.set(1.2, 2.2, 5.8);
        transitionActive = true;
        return;
      }
      const d = destBySlug.get(slug);
      if (!d) return;
      latLngToVec3(d.coordinates.lat, d.coordinates.lng, 5.0, _targetCam);
      _targetCam.applyQuaternion(globeGroup.quaternion);
      transitionActive = true;
    };
    focusTriggerRef.current = focusDestination;

    // Cancel camera glide when user grabs the globe
    controls.addEventListener('start', () => {
      transitionActive = false;
    });

    // Raycasting setup restricted to pin hit layer 1
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverTime = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerMove = (ev: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinHitTargets, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (ev: PointerEvent) => {
      const moved = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (moved > 8) return;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinHitTargets, false);
      if (hits.length > 0) {
        const slug = hits[0].object.userData.slug as string;
        const found = destBySlug.get(slug);
        if (found) onSelectRef.current(found);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Frame loop with software WebGL pacing guard
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush?.();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    // Set initial orientation showing Europe, Middle East, and Asia nicely
    globeGroup.rotation.y = -1.95;

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (autoRotateRef.current && !transitionActive && !selectedSlugRef.current && !reducedMotion && !isSoftwareGl) {
        globeGroup.rotation.y += dt * 0.085;
      }

      routesGroup.visible = showRoutesRef.current;
      if (showRoutesRef.current && !reducedMotion) {
        arcPulses.forEach((p) => {
          const t = (elapsed * p.speed + p.offset) % 1;
          p.curve.getPointAt(t, p.mesh.position);
        });
      }

      if (transitionActive) {
        const lambda = isSoftwareGl ? 10 : 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCam.x, lambda, dt || 0.016);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCam.y, lambda, dt || 0.016);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCam.z, lambda, dt || 0.016);
        if (camera.position.distanceTo(_targetCam) < 0.06) {
          transitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      colorTex.dispose();
      roughTex.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      baseGeo.dispose();
      stemGeo.dispose();
      capGeo.dispose();
      haloRingGeo.dispose();
      hitGeo.dispose();
      hitMat.dispose();
      baseMat.dispose();
      stemMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      arcMat.dispose();
      arcGeos.forEach((g) => g.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-xl bg-gradient-to-br from-[#0D2038] to-[#071426] border border-white/10 flex flex-col items-center justify-center p-8 text-center text-white`}
      >
        <Compass className="w-10 h-10 text-[#51C9E8] mb-4" />
        <h3 className="text-2xl font-display mb-2">Interactive Globe Unavailable</h3>
        <p className="text-sm text-white/70 max-w-md mb-6">
          WebGL rendering could not initialize in this browser context. Select any destination below to explore routes and travel guides.
        </p>
        <div className="flex flex-wrap justify-center gap-2 max-w-xl">
          {destinations.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelect(d)}
              className="px-3 py-1.5 text-xs border border-white/20 hover:border-[#D8B779] text-white/90 rounded-lg transition-colors"
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#071426]`}>
      {/* Radial deep-ocean ambient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(20,46,76,0.75) 0%, rgba(7,20,38,1) 68%)',
        }}
      />

      {/* Dedicated isolated WebGL mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-label="Interactive 3D Earth Globe" />

      {/* Collapsible bottom dock (zero backdrop-filter over WebGL canvas) */}
      {showDock && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94vw]">
          <button
            type="button"
            onClick={() => setDockOpen((v) => !v)}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-white/85 bg-[#0D2038]/90 border border-white/15 hover:border-[#51C9E8]/60 transition-colors whitespace-nowrap"
          >
            {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            {dockOpen ? t.globe.hideControls : t.globe.showControls}
          </button>

          {dockOpen && (
            <div className="flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D2038]/95 border border-white/15 text-xs text-white">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 hover:border-[#D8B779] transition-colors whitespace-nowrap"
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5 text-[#D8B779]" /> : <Play className="w-3.5 h-3.5 text-[#51C9E8]" />}
                {autoRotate ? t.globe.pauseSpin : t.globe.autoRotate}
              </button>
              <button
                type="button"
                onClick={() => setShowRoutes((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${
                  showRoutes
                    ? 'border-[#51C9E8] text-[#51C9E8] bg-[#51C9E8]/10'
                    : 'border-white/15 text-white/75 hover:border-white/40'
                }`}
              >
                {showRoutes ? t.globe.hideRoutes : t.globe.showRoutes}
              </button>
              <button
                type="button"
                onClick={() => {
                  focusTriggerRef.current?.(null);
                  setAutoRotate(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 hover:border-white/40 text-white/85 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t.globe.resetView}
              </button>
              <span className="hidden sm:inline text-white/35 px-1">|</span>
              <span className="hidden sm:inline text-white/65 whitespace-nowrap">
                {t.globe.hint}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
