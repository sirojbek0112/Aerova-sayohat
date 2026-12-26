import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Bookmark, BookmarkCheck, Compass, Globe2 } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { HERO_IMAGE, formatCurrency } from '../data/seedData';
import { DestinationArt } from '../components/DestinationArt';
import { FlightSearchForm } from '../components/FlightSearchForm';
import { Globe3D } from '../components/Globe3D';
import { MagneticButton, Reveal, TiltCard } from '../components/MotionPrimitives';
import { Destination } from '../types';

gsap.registerPlugin(ScrollTrigger);

function AtmosphericCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.16,
      alpha: 0.15 + Math.random() * 0.4,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 183, 121, ${p.alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none opacity-75" aria-hidden="true" />;
}

export function HomePage() {
  const navigate = useNavigate();
  const { destinations, packages, hotels, announcements, isWishlisted, toggleWishlist, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [selectedGlobeDest, setSelectedGlobeDest] = useState<Destination | null>(destinations[0] ?? null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (bgRef.current && heroRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const featuredDestinations = destinations.filter((d) => d.featured).slice(0, 6);
  const activeAnnouncement = announcements.find((a) => a.active);

  return (
    <div>
      {/* 1. Full-Screen Cinematic Hero */}
      <section ref={heroRef} className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071426] text-white">
        <div ref={bgRef} className="absolute inset-0 overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="AEROVA cinematic coastal alpine horizon at twilight"
            className="w-full h-full object-cover animate-ken-burns"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/45 to-[#071426]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/80 via-[#071426]/25 to-transparent" />
        </div>

        <AtmosphericCanvas />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-32 pb-20 sm:pb-24">
          <div className="max-w-3xl">
            <p className="hero-stagger text-xs sm:text-sm font-medium tracking-[0.22em] text-[#D8B779] mb-5">
              {t.hero.eyebrow}
            </p>
            <h1 className="hero-stagger font-display text-[clamp(2.6rem,6vw,5.25rem)] leading-[1.03] font-medium tracking-tight text-white">
              {t.hero.headline}
            </h1>
            <p className="hero-stagger mt-6 text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                type="button"
                onClick={() => navigate('/destinations')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold tracking-wider hover:bg-[#e4c892] transition-colors whitespace-nowrap"
              >
                {t.hero.exploreBtn}
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <Link
                to="/flights"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wider hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                {t.hero.bookBtn}
              </Link>
            </div>
          </div>

          <div className="hero-stagger mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/65">
            <span>{t.hero.statsStrip}</span>
            {activeAnnouncement && (
              <Link to="/packages" className="text-[#51C9E8] hover:underline whitespace-nowrap">
                {activeAnnouncement.title}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. Flight Quick-Search Bar */}
      <section className="relative z-20 max-w-[1360px] mx-auto px-5 sm:px-8 -mt-10">
        <FlightSearchForm compact />
      </section>

      {/* 3. Asymmetric Featured Destinations Gallery */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-24">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
                {t.home.s1Kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-medium">
                {t.home.s1Title}
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline whitespace-nowrap"
            >
              {t.home.s1Link}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {featuredDestinations.map((dest, idx) => {
            const span =
              idx === 0
                ? 'lg:col-span-7 min-h-[380px] sm:min-h-[440px]'
                : idx === 1
                ? 'lg:col-span-5 min-h-[380px] sm:min-h-[440px]'
                : 'lg:col-span-6 min-h-[310px]';
            const saved = isWishlisted(dest.id);

            return (
              <Reveal key={dest.id} delay={idx * 0.05} className={span}>
                <TiltCard className="h-full">
                  <div className="group relative h-full rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/10 bg-[#0D2038]">
                    <DestinationArt
                      imageUrl={dest.imageUrl}
                      posterTheme={dest.posterTheme}
                      alt={`${dest.name}, ${dest.country}`}
                      className="w-full h-full min-h-[300px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/30 to-transparent" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist({
                          kind: 'destination',
                          refId: dest.id,
                          title: dest.name,
                          subtitle: `${dest.region} · ${dest.bestSeason}`,
                          route: `/destinations/${dest.slug}`,
                          priceHintUSD: dest.startingFlightUSD,
                          posterTheme: dest.posterTheme,
                          imageUrl: dest.imageUrl,
                        });
                      }}
                      className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#071426]/65 text-white hover:text-[#D8B779] flex items-center justify-center transition-colors"
                      aria-label={saved ? `Remove ${dest.name}` : `Save ${dest.name}`}
                    >
                      {saved ? <BookmarkCheck className="w-4 h-4 text-[#D8B779]" /> : <Bookmark className="w-4 h-4" />}
                    </button>

                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end text-white"
                    >
                      <div className="text-xs font-mono text-white/75 mb-1.5">
                        {dest.country} · {dest.airportCode} · {t.home.sampleFrom} {formatCurrency(dest.startingFlightUSD, currency)}
                      </div>
                      <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight group-hover:text-[#D8B779] transition-colors">
                        {dest.name}
                      </h3>
                      <p className="mt-2 text-sm text-white/80 max-w-md line-clamp-2">
                        {dest.tagline}
                      </p>
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive 3D Earth Globe Preview */}
      <section className="border-y border-[#142E4C]/10 dark:border-white/10 bg-[#0A182B] text-white py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-medium tracking-[0.18em] text-[#D8B779]">
                {t.home.s2Kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-medium">
                {t.home.s2Title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-white/75">
                {t.home.s2Body}
              </p>

              {selectedGlobeDest && (
                <div className="p-5 rounded-xl bg-[#0D2038] border border-white/12 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#51C9E8]">
                    <span>{selectedGlobeDest.region}</span>
                    <span>{selectedGlobeDest.airportCode}</span>
                  </div>
                  <h3 className="font-display text-2xl text-white">
                    {selectedGlobeDest.name}, {selectedGlobeDest.country}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70">
                    {selectedGlobeDest.tagline}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/destinations/${selectedGlobeDest.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8B779] hover:underline"
                    >
                      {t.home.openGuide}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/flights?to=${selectedGlobeDest.airportCode}`}
                      className="text-xs text-white/80 hover:text-white"
                    >
                      {t.home.searchFlights}
                    </Link>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/map"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
                >
                  <Globe2 className="w-4 h-4" />
                  {t.home.launchMap}
                </Link>
                <Link
                  to="/visa"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/20 text-white text-xs font-medium hover:border-white/45 transition-colors"
                >
                  {t.home.visaLookup}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Globe3D
                destinations={destinations}
                selectedSlug={selectedGlobeDest?.slug ?? null}
                onSelect={(d) => setSelectedGlobeDest(d)}
                heightClass="h-[440px] sm:h-[520px]"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Horizontal Scrolling Tour Packages Gallery */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-24">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
                {t.home.s3Kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-medium">
                {t.home.s3Title}
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline whitespace-nowrap"
            >
              {t.home.s3Link}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0">
          {packages.slice(0, 5).map((pkg) => (
            <Link
              key={pkg.id}
              to={`/packages?highlight=${pkg.id}`}
              className="group shrink-0 w-[310px] sm:w-[370px] snap-start rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/10 bg-white dark:bg-[#0D2038] flex flex-col"
            >
              <DestinationArt
                imageUrl={pkg.imageUrl}
                posterTheme={pkg.posterTheme}
                alt={pkg.name}
                className="h-52 w-full"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#142E4C]/60 dark:text-white/55 mb-2">
                    {pkg.city} · {pkg.durationDays} {t.home.days} · {pkg.style}
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#071426] dark:text-white group-hover:text-[#8E6A26] dark:group-hover:text-[#D8B779] transition-colors">
                    {pkg.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#142E4C]/70 dark:text-white/65 line-clamp-2">
                    {pkg.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono tabular-nums font-medium text-[#071426] dark:text-white">
                    {t.home.fromLabel} {formatCurrency(pkg.priceUSD, currency)} {t.home.sampleSuffix}
                  </span>
                  <span className="text-[#0E7C9B] dark:text-[#51C9E8] inline-flex items-center gap-1">
                    {t.home.details}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Luxury Stays Spotlight */}
      <section className="border-t border-[#142E4C]/10 dark:border-white/10 bg-white dark:bg-[#09182B] py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
                {t.home.s4Kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-medium">
                {t.home.s4Title}
              </h2>
            </div>
            <Link
              to="/hotels"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline whitespace-nowrap"
            >
              {t.home.s4Link}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotels.slice(0, 3).map((hotel) => (
              <Link
                key={hotel.id}
                to={`/hotels/${hotel.id}`}
                className="group rounded-xl overflow-hidden border border-[#142E4C]/10 dark:border-white/10 bg-[#F6F8FB] dark:bg-[#0D2038] flex flex-col"
              >
                <DestinationArt
                  imageUrl={hotel.imageUrl}
                  posterTheme={hotel.posterTheme}
                  alt={hotel.name}
                  className="h-56 w-full"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#142E4C]/60 dark:text-white/55 mb-1.5">
                      {hotel.city}, {hotel.country} · {hotel.rating.toFixed(1)} {t.home.guestScore}
                    </p>
                    <h3 className="font-display text-2xl font-medium group-hover:text-[#8E6A26] dark:group-hover:text-[#D8B779] transition-colors">
                      {hotel.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#142E4C]/70 dark:text-white/65 line-clamp-2">
                      {hotel.description}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-[#142E4C]/10 dark:border-white/10 text-xs font-mono tabular-nums text-[#071426] dark:text-white">
                    {formatCurrency(hotel.pricePerNightUSD, currency)} / {t.home.perNight} {t.home.sampleSuffix}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quiet Editorial Call-to-Action Strip */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20">
        <div className="rounded-2xl border border-[#142E4C]/12 dark:border-white/12 bg-gradient-to-br from-[#0D2038] to-[#142E4C] text-white p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <Compass className="w-7 h-7 text-[#D8B779] mb-4" />
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75">
              {t.home.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/planner"
              className="px-6 py-3 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors whitespace-nowrap"
            >
              {t.home.ctaPlanner}
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 rounded-lg border border-white/25 text-white text-xs font-medium hover:border-white/50 transition-colors whitespace-nowrap"
            >
              {t.home.ctaAbout}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
