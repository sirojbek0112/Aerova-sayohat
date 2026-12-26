import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Check, Info } from 'lucide-react';
import { VISA_REQUIREMENTS } from '../data/seedData';
import { useAerova } from '../context/AerovaContext';

export function VisaInfoPage() {
  const [params] = useSearchParams();
  const { destinations, t } = useAerova();
  const [selectedSlug, setSelectedSlug] = useState(params.get('dest') ?? VISA_REQUIREMENTS[0].destinationSlug);
  const [passport, setPassport] = useState('United States / EU / UK (Sample)');

  const entry = VISA_REQUIREMENTS.find((v) => v.destinationSlug === selectedSlug) ?? VISA_REQUIREMENTS[0];
  const dest = destinations.find((d) => d.slug === entry.destinationSlug);

  return (
    <div className="pt-28 pb-24 max-w-[1260px] mx-auto px-5 sm:px-8">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
          {t.pages.visaKicker}
        </p>
        <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
          {t.pages.visaTitle}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#142E4C]/70 dark:text-white/65">
          Indicative entry guidance for AEROVA’s core destinations. Rules change frequently and depend on passport nationality — always confirm with official government sources before departure.
        </p>
      </div>

      <div className="mb-8 flex items-start gap-3 p-4 rounded-xl border border-[#51C9E8]/35 bg-[#51C9E8]/8 text-xs">
        <Info className="w-4 h-4 text-[#0E7C9B] dark:text-[#51C9E8] shrink-0 mt-0.5" />
        <span>Indicative reference only — not legal or consular advice.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-4">
          <div className="text-xs">
            <label className="block font-medium mb-1.5 text-[#142E4C]/75 dark:text-white/75">Passport profile (sample)</label>
            <select
              value={passport}
              onChange={(e) => setPassport(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038]"
            >
              <option>United States / EU / UK (Sample)</option>
              <option>Canada / Australia / Japan (Sample)</option>
              <option>Other International Passports</option>
            </select>
          </div>

          <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] divide-y divide-[#142E4C]/10 dark:divide-white/10 overflow-hidden">
            {VISA_REQUIREMENTS.map((v) => {
              const d = destinations.find((x) => x.slug === v.destinationSlug);
              const active = v.destinationSlug === entry.destinationSlug;
              return (
                <button
                  key={v.destinationSlug}
                  type="button"
                  onClick={() => setSelectedSlug(v.destinationSlug)}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between text-xs transition-colors ${
                    active ? 'bg-[#142E4C] text-white' : 'hover:bg-[#F0F4F8] dark:hover:bg-white/5'
                  }`}
                >
                  <span className="font-medium">{d?.name ?? v.country}</span>
                  <span className={active ? 'text-[#D8B779]' : 'text-[#142E4C]/55 dark:text-white/50'}>{v.visaPolicy}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="lg:col-span-8 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#142E4C]/10 dark:border-white/10">
            <div>
              <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8] mb-1">
                {entry.country} · Profile: {passport}
              </p>
              <h2 className="font-display text-4xl font-medium">
                {dest?.name ?? entry.country}
              </h2>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50">Indicative policy</p>
              <p className="text-base font-semibold text-[#8E6A26] dark:text-[#D8B779]">{entry.visaPolicy}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50 mb-1">Indicative Max Stay</p>
              <p className="font-mono font-medium">{entry.maxStayDays} days</p>
            </div>
            <div>
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50 mb-1">Processing Window</p>
              <p className="font-medium">{entry.processingTime}</p>
            </div>
            <div>
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50 mb-1">Estimated Fee</p>
              <p className="font-mono font-medium">{entry.estimatedFeeUSD === 0 ? 'Complimentary (varies)' : `$${entry.estimatedFeeUSD} USD`}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-medium mb-4">Recommended document checklist</h3>
            <ul className="space-y-3 text-sm text-[#142E4C]/80 dark:text-white/75">
              {entry.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#51C9E8] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-lg bg-[#F6F8FB] dark:bg-[#071426] text-xs leading-relaxed text-[#142E4C]/75 dark:text-white/70">
            <strong className="text-[#071426] dark:text-white block mb-1">Passport validity & advisory</strong>
            {entry.validityNote}. {entry.advisory}
          </div>

          {dest && (
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to={`/destinations/${dest.slug}`} className="px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold">
                Explore {dest.name} Guide
              </Link>
              <Link to={`/flights?to=${dest.airportCode}`} className="px-5 py-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs font-medium">
                View Sample Flights
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
