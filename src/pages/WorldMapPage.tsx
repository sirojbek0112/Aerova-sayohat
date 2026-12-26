import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plane, Building2, Calendar } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { Globe3D } from '../components/Globe3D';
import { DestinationArt } from '../components/DestinationArt';
import { formatCurrency } from '../data/seedData';
import { Destination } from '../types';

export function WorldMapPage() {
  const { destinations, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';
  const [selected, setSelected] = useState<Destination>(destinations[0]);

  return (
    <div className="pt-24 pb-16 bg-[#071426] text-white min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D8B779] mb-1.5">
              {t.pages.mapKicker}
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight font-medium">
              {t.pages.mapTitle}
            </h1>
          </div>
          <p className="text-xs text-white/65 max-w-sm">
            {t.pages.mapHint}
          </p>
        </div>

        {/* City quick-jump strip */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
          {destinations.map((d) => {
            const active = selected.slug === d.slug;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelected(d)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D8B779] text-[#071426] border-[#D8B779]'
                    : 'border-white/15 text-white/80 hover:border-[#51C9E8]'
                }`}
              >
                {d.name}
              </button>
            );
          })}
        </div>

        {/* Main 3D Globe + Side Information Panel (outside canvas so center stays 100% clear) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <Globe3D
              destinations={destinations}
              selectedSlug={selected.slug}
              onSelect={(d) => setSelected(d)}
              heightClass="h-[520px] lg:h-[620px]"
              showDock
            />
          </div>

          <aside className="lg:col-span-4 rounded-xl border border-white/12 bg-[#0D2038] overflow-hidden flex flex-col">
            <DestinationArt
              imageUrl={selected.imageUrl}
              posterTheme={selected.posterTheme}
              alt={selected.name}
              className="h-52 w-full shrink-0"
            />
            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#51C9E8]">
                  <span>{selected.region} · {selected.airportCode}</span>
                  <span>
                    {selected.coordinates.lat.toFixed(1)}°, {selected.coordinates.lng.toFixed(1)}°
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-3xl font-medium">{selected.name}</h2>
                  <p className="text-xs text-white/60 mt-0.5">{selected.country}</p>
                </div>
                <p className="text-sm leading-relaxed text-white/75">{selected.description}</p>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs">
                  <div>
                    <p className="text-white/50 flex items-center gap-1 mb-1">
                      <Calendar className="w-3 h-3 text-[#D8B779]" />
                      Best Season
                    </p>
                    <p className="text-white/90">{selected.bestSeason.split(',')[0]}</p>
                  </div>
                  <div>
                    <p className="text-white/50 mb-1">Sample Flight From</p>
                    <p className="font-mono tabular-nums text-white/90">
                      {formatCurrency(selected.startingFlightUSD, currency)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  to={`/destinations/${selected.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
                >
                  {t.pages.openDestGuide}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to={`/flights?to=${selected.airportCode}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-white/15 text-xs text-white/85 hover:border-[#51C9E8] transition-colors"
                  >
                    <Plane className="w-3.5 h-3.5" />
                    {t.nav.flights}
                  </Link>
                  <Link
                    to={`/hotels?city=${encodeURIComponent(selected.name)}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-white/15 text-xs text-white/85 hover:border-[#51C9E8] transition-colors"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    {t.nav.hotels}
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
