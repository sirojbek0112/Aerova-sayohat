import React, { useState } from 'react';
import { Destination } from '../types';

interface DestinationArtProps {
  imageUrl?: string;
  posterTheme: Destination['posterTheme'];
  alt: string;
  className?: string;
  priority?: boolean;
}

const POSTER_CONFIG: Record<
  Destination['posterTheme'],
  { bg: string; glow: string; coords: string; code: string; accent: string }
> = {
  paris: {
    bg: 'from-[#162944] via-[#0F1E36] to-[#071426]',
    glow: 'rgba(216,183,121,0.22)',
    coords: '48.8566° N · 2.3522° E',
    code: 'CDG',
    accent: '#D8B779',
  },
  london: {
    bg: 'from-[#142B47] via-[#0E1E33] to-[#071426]',
    glow: 'rgba(81,201,232,0.20)',
    coords: '51.5072° N · 0.1276° W',
    code: 'LHR',
    accent: '#51C9E8',
  },
  seoul: {
    bg: 'from-[#18294A] via-[#101D36] to-[#071426]',
    glow: 'rgba(81,201,232,0.24)',
    coords: '37.5665° N · 126.9780° E',
    code: 'ICN',
    accent: '#51C9E8',
  },
  bali: {
    bg: 'from-[#0F3342] via-[#0A2233] to-[#071426]',
    glow: 'rgba(216,183,121,0.25)',
    coords: '8.3405° S · 115.0920° E',
    code: 'DPS',
    accent: '#D8B779',
  },
  rome: {
    bg: 'from-[#2A2636] via-[#171C30] to-[#071426]',
    glow: 'rgba(216,183,121,0.28)',
    coords: '41.9028° N · 12.4964° E',
    code: 'FCO',
    accent: '#D8B779',
  },
  barcelona: {
    bg: 'from-[#12334C] via-[#0D233B] to-[#071426]',
    glow: 'rgba(216,183,121,0.22)',
    coords: '41.3874° N · 2.1686° E',
    code: 'BCN',
    accent: '#51C9E8',
  },
  newyork: {
    bg: 'from-[#16263D] via-[#0E1B2F] to-[#071426]',
    glow: 'rgba(81,201,232,0.22)',
    coords: '40.7128° N · 74.0060° W',
    code: 'JFK',
    accent: '#D8B779',
  },
  istanbul: {
    bg: 'from-[#1B2B44] via-[#102036] to-[#071426]',
    glow: 'rgba(216,183,121,0.28)',
    coords: '41.0082° N · 28.9784° E',
    code: 'IST',
    accent: '#D8B779',
  },
  dubai: {
    bg: 'from-[#102B48] via-[#0A1E36] to-[#071426]',
    glow: 'rgba(81,201,232,0.25)',
    coords: '25.2048° N · 55.2708° E',
    code: 'DXB',
    accent: '#51C9E8',
  },
  tokyo: {
    bg: 'from-[#152341] via-[#0D1A32] to-[#071426]',
    glow: 'rgba(81,201,232,0.22)',
    coords: '35.6762° N · 139.6503° E',
    code: 'HND',
    accent: '#51C9E8',
  },
  maldives: {
    bg: 'from-[#0D384F] via-[#0A253A] to-[#071426]',
    glow: 'rgba(81,201,232,0.28)',
    coords: '3.2028° N · 73.2207° E',
    code: 'MLE',
    accent: '#51C9E8',
  },
  switzerland: {
    bg: 'from-[#17304A] via-[#0F2136] to-[#071426]',
    glow: 'rgba(216,183,121,0.22)',
    coords: '46.8182° N · 8.2275° E',
    code: 'ZRH',
    accent: '#D8B779',
  },
};

function LandmarkSilhouette({ theme, accent }: { theme: Destination['posterTheme']; accent: string }) {
  switch (theme) {
    case 'paris':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="pGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor="#071426" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path d="M0 190 Q100 175 200 185 T400 182 L400 240 L0 240 Z" fill="#0B1B30" />
          <path d="M196 36 L204 36 L210 100 L226 146 L252 195 L234 195 Q200 152 166 195 L148 195 L174 146 L190 100 Z" fill="url(#pGrad)" />
          <line x1="185" y1="108" x2="215" y2="108" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="172" y1="146" x2="228" y2="146" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="200" cy="30" r="3" fill={accent} fillOpacity="0.7" />
          <path d="M20 192 Q200 140 380 192" fill="none" stroke={accent} strokeOpacity="0.18" strokeDasharray="3 6" />
        </svg>
      );
    case 'london':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 185 L400 185 L400 240 L0 240 Z" fill="#0B1B30" />
          <rect x="84" y="96" width="26" height="90" fill="#173252" stroke={accent} strokeOpacity="0.4" />
          <polygon points="84,96 97,62 110,96" fill="#173252" stroke={accent} strokeOpacity="0.45" />
          <rect x="260" y="96" width="26" height="90" fill="#173252" stroke={accent} strokeOpacity="0.4" />
          <polygon points="260,96 273,62 286,96" fill="#173252" stroke={accent} strokeOpacity="0.45" />
          <line x1="110" y1="120" x2="260" y2="120" stroke={accent} strokeOpacity="0.6" strokeWidth="2" />
          <path d="M0 165 Q45 145 84 125 M110 148 Q185 170 260 148 M286 125 Q335 145 400 165" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="195" cy="128" r="36" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.2" />
        </svg>
      );
    case 'seoul':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 175 Q90 110 190 145 T400 120 L400 240 L0 240 Z" fill="#102540" />
          <path d="M0 195 Q120 155 240 178 T400 165 L400 240 L0 240 Z" fill="#0B1B30" />
          <rect x="266" y="70" width="6" height="82" fill={accent} fillOpacity="0.55" />
          <polygon points="256,82 282,82 276,94 262,94" fill={accent} fillOpacity="0.7" />
          <line x1="269" y1="42" x2="269" y2="70" stroke={accent} strokeOpacity="0.75" strokeWidth="1.5" />
          <path d="M70 185 Q120 156 170 185" fill="none" stroke="#D8B779" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M88 185 L152 185 L145 198 L95 198 Z" fill="#173252" stroke="#D8B779" strokeOpacity="0.35" />
        </svg>
      );
    case 'bali':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="290" cy="78" r="32" fill={accent} fillOpacity="0.16" />
          <circle cx="290" cy="78" r="18" fill={accent} fillOpacity="0.28" />
          <path d="M0 170 Q120 96 220 152 T400 126 L400 240 L0 240 Z" fill="#0E2E3F" />
          <path d="M0 186 Q90 168 180 186 T400 180 L400 240 L0 240 Z" fill="#0B1E30" />
          <path d="M120 186 L120 126 L138 140 L138 186 Z" fill="#173748" stroke={accent} strokeOpacity="0.45" />
          <path d="M168 186 L168 126 L150 140 L150 186 Z" fill="#173748" stroke={accent} strokeOpacity="0.45" />
        </svg>
      );
    case 'rome':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 188 L400 188 L400 240 L0 240 Z" fill="#0B1B30" />
          <path d="M88 188 L88 120 Q200 100 312 120 L312 188 Z" fill="#1C253D" stroke={accent} strokeOpacity="0.4" />
          {[112, 144, 176, 208, 240, 272].map((x) => (
            <path key={x} d={`M${x} 188 L${x} 145 Q${x + 10} 133 ${x + 20} 145 L${x + 20} 188`} fill="#071426" stroke={accent} strokeOpacity="0.28" />
          ))}
          {[122, 154, 186, 218, 250].map((x) => (
            <path key={`t-${x}`} d={`M${x} 132 Q${x + 8} 122 ${x + 16} 132`} fill="none" stroke={accent} strokeOpacity="0.45" />
          ))}
        </svg>
      );
    case 'barcelona':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 190 Q110 176 220 188 T400 184 L400 240 L0 240 Z" fill="#0B1B30" />
          {[148, 174, 200, 226, 252].map((x, idx) => {
            const h = idx === 2 ? 128 : idx === 1 || idx === 3 ? 104 : 82;
            return (
              <path
                key={x}
                d={`M${x - 7} 190 L${x - 3} ${190 - h} L${x} ${190 - h - 12} L${x + 3} ${190 - h} L${x + 7} 190 Z`}
                fill="#16324E"
                stroke={accent}
                strokeOpacity={0.35 + (idx === 2 ? 0.35 : 0)}
              />
            );
          })}
          <circle cx="84" cy="70" r="24" fill="#D8B779" fillOpacity="0.18" />
        </svg>
      );
    case 'newyork':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 192 L400 192 L400 240 L0 240 Z" fill="#0B1B30" />
          {[
            [62, 132, 22],
            [92, 108, 28],
            [128, 140, 24],
            [162, 76, 30],
            [198, 42, 20],
            [226, 98, 32],
            [266, 120, 24],
            [298, 88, 28],
            [334, 138, 24],
          ].map(([x, y, w], i) => (
            <rect key={i} x={x} y={y} width={w} height={192 - y} fill="#142C4A" stroke={accent} strokeOpacity={0.22 + (i === 4 ? 0.38 : 0)} />
          ))}
          <line x1="208" y1="18" x2="208" y2="42" stroke={accent} strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="0" y1="196" x2="400" y2="196" stroke="#51C9E8" strokeOpacity="0.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 175 L80 120 L155 156 L230 96 L310 148 L400 108 L400 240 L0 240 Z" fill="#102540" />
          <path d="M0 190 Q200 155 400 190 L400 240 L0 240 Z" fill="#0B1B30" />
          <circle cx="315" cy="68" r="22" fill={accent} fillOpacity="0.2" />
        </svg>
      );
  }
}

export function DestinationArt({
  imageUrl,
  posterTheme,
  alt,
  className = '',
  priority = false,
}: DestinationArtProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const cfg = POSTER_CONFIG[posterTheme] ?? POSTER_CONFIG.paris;

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0D2038] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${cfg.bg} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 72% 28%, ${cfg.glow}, transparent 58%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[78%] transition-transform duration-700 ease-out group-hover:scale-105">
        <LandmarkSilhouette theme={posterTheme} accent={cfg.accent} />
      </div>
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tracking-wider text-white/65">
        <span>{cfg.code}</span>
        <span>{cfg.coords}</span>
      </div>
    </div>
  );
}
