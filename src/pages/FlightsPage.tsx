import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, BookmarkCheck, Luggage, Plane, Scale, X } from 'lucide-react';
import { CLASS_MULTIPLIER, FLIGHTS, formatCurrency, formatDuration } from '../data/seedData';
import { FlightSearchForm } from '../components/FlightSearchForm';
import { useAerova } from '../context/AerovaContext';
import { Flight, TravelClass } from '../types';

export function FlightsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser, isWishlisted, toggleWishlist, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const initialFrom = searchParams.get('from') ?? '';
  const initialTo = searchParams.get('to') ?? '';
  const initialTrip = (searchParams.get('tripType') as 'round-trip' | 'one-way') ?? 'round-trip';
  const initialDepart = searchParams.get('depart') ?? '2026-05-14';
  const initialReturn = searchParams.get('ret') ?? '2026-05-22';
  const initialPax = Number(searchParams.get('pax') ?? 1) || 1;
  const initialClass = (searchParams.get('cls') as TravelClass) ?? 'Economy';

  const [fromFilter, setFromFilter] = useState(initialFrom);
  const [toFilter, setToFilter] = useState(initialTo);
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>(initialTrip);
  const [passengers, setPassengers] = useState(initialPax);
  const [travelClass, setTravelClass] = useState<TravelClass>(initialClass);
  const [stopsFilter, setStopsFilter] = useState<'all' | 'nonstop' | '1stop'>('all');
  const [maxPrice, setMaxPrice] = useState(2500);
  const [refundableOnly, setRefundableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'depart'>('price');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [previewFlight, setPreviewFlight] = useState<Flight | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);

  const multiplier = CLASS_MULTIPLIER[travelClass] ?? 1;

  const filtered = useMemo(() => {
    const f = fromFilter.trim().toUpperCase().slice(0, 3);
    const t = toFilter.trim().toUpperCase().slice(0, 3);
    const list = FLIGHTS.filter((flt) => {
      if (f && f.length >= 2 && flt.fromCode !== f && !flt.fromCity.toUpperCase().includes(f)) return false;
      if (t && t.length >= 2 && flt.toCode !== t && !flt.toCity.toUpperCase().includes(t)) return false;
      if (stopsFilter === 'nonstop' && flt.stops !== 0) return false;
      if (stopsFilter === '1stop' && flt.stops === 0) return false;
      if (refundableOnly && !flt.refundable) return false;
      const fare = Math.round(flt.basePriceUSD * multiplier);
      if (fare > maxPrice) return false;
      return true;
    });

    if (sortBy === 'duration') return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    if (sortBy === 'depart') return [...list].sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    return [...list].sort((a, b) => a.basePriceUSD - b.basePriceUSD);
  }, [fromFilter, toFilter, stopsFilter, maxPrice, refundableOnly, sortBy, multiplier]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? [...prev.slice(1), id] : [...prev, id]
    );
  };

  const comparedFlights = FLIGHTS.filter((f) => compareIds.includes(f.id));

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            {t.pages.flightsKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.flightsTitle}
          </h1>
        </div>
        <p className="text-xs text-[#142E4C]/70 dark:text-white/65 max-w-sm">
          {t.pages.flightsDemo}
        </p>
      </div>

      <FlightSearchForm
        initialFrom={fromFilter || 'JFK'}
        initialTo={toFilter || 'IST'}
        initialTripType={tripType}
        initialDepart={initialDepart}
        initialReturn={initialReturn}
        initialPassengers={passengers}
        initialClass={travelClass}
        onSearchSubmit={(params) => {
          setFromFilter(params.from);
          setToFilter(params.to);
          setTripType(params.tripType);
          setPassengers(params.passengers);
          setTravelClass(params.travelClass);
          setSearchParams({
            from: params.from,
            to: params.to,
            tripType: params.tripType,
            depart: params.departDate,
            ret: params.returnDate,
            pax: String(params.passengers),
            cls: params.travelClass,
          });
        }}
      />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">{t.pages.filters}</h2>
            <button
              type="button"
              onClick={() => {
                setFromFilter('');
                setToFilter('');
                setStopsFilter('all');
                setMaxPrice(5000);
                setRefundableOnly(false);
              }}
              className="text-xs text-[#0E7C9B] dark:text-[#51C9E8] hover:underline"
            >
              {t.pages.showAllRoutes}
            </button>
          </div>

          <div>
            <p className="text-xs font-medium text-[#142E4C]/70 dark:text-white/70 mb-2">{t.pages.stops}</p>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#F0F4F8] dark:bg-[#071426] text-xs">
              {[
                ['all', t.pages.any],
                ['nonstop', t.pages.direct],
                ['1stop', t.pages.oneStop],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setStopsFilter(k as 'all' | 'nonstop' | '1stop')}
                  className={`py-1.5 rounded-md font-medium transition-colors ${
                    stopsFilter === k
                      ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                      : 'text-[#142E4C]/65 dark:text-white/60'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-[#142E4C]/70 dark:text-white/70">{t.pages.maxFare}</span>
              <span className="font-mono tabular-nums">{formatCurrency(maxPrice, currency)}</span>
            </div>
            <input
              type="range"
              min={200}
              max={6000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D8B779]"
            />
          </div>

          <label className="flex items-center gap-2.5 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={refundableOnly}
              onChange={(e) => setRefundableOnly(e.target.checked)}
              className="accent-[#D8B779] w-4 h-4 rounded"
            />
            <span>{t.pages.refundableOnly}</span>
          </label>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#142E4C]/10 dark:border-white/10">
            <p className="text-xs text-[#142E4C]/70 dark:text-white/65">
              <span className="font-mono tabular-nums font-medium text-[#071426] dark:text-white">{filtered.length}</span> {t.pages.showingFlights}
              {(fromFilter || toFilter) && (
                <>
                  {' '}· <span className="font-mono">{fromFilter || 'ANY'} → {toFilter || 'ANY'}</span>
                </>
              )}
            </p>
            <div className="flex items-center gap-3">
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#51C9E8] text-xs font-medium text-[#0E7C9B] dark:text-[#51C9E8]"
                >
                  <Scale className="w-3.5 h-3.5" />
                  {t.pages.compare} ({compareIds.length})
                </button>
              )}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'price' | 'duration' | 'depart')}
                aria-label="Sort flights"
                className="h-9 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] text-xs"
              >
                <option value="price">Lowest Sample Fare</option>
                <option value="duration">Shortest Duration</option>
                <option value="depart">Earliest Departure</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]">
              <Plane className="w-8 h-8 text-[#D8B779] mx-auto mb-3" />
              <p className="font-medium mb-1">No matching flights in the demo timetable</p>
              <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mb-4">
                Try clearing the route filter or raising the maximum fare ceiling.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFromFilter('');
                  setToFilter('');
                  setMaxPrice(6000);
                  setStopsFilter('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold"
              >
                Show All Demo Flights
              </button>
            </div>
          ) : (
            filtered.map((flt) => {
              const oneWayFare = Math.round(flt.basePriceUSD * multiplier);
              const totalEstimate = oneWayFare * passengers * (tripType === 'round-trip' ? 1.85 : 1);
              const saved = isWishlisted(flt.id);
              const comparing = compareIds.includes(flt.id);

              return (
                <div
                  key={flt.id}
                  className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-5 sm:p-6 hover:border-[#D8B779]/70 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#142E4C]/65 dark:text-white/60">
                        <span>
                          <strong className="text-[#071426] dark:text-white">{flt.airline}</strong> · {flt.flightNumber} · {flt.aircraft}
                        </span>
                        <span>{flt.refundable ? 'Refundable option' : 'Standard fare rules'}</span>
                      </div>

                      <div className="flex items-center gap-4 sm:gap-8">
                        <div>
                          <p className="font-mono text-2xl font-medium tabular-nums">{flt.departureTime}</p>
                          <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                            {flt.fromCode} · {flt.fromCity}
                          </p>
                        </div>

                        <div className="flex-1 flex flex-col items-center min-w-[90px]">
                          <span className="text-[11px] font-mono text-[#142E4C]/60 dark:text-white/55 mb-1">
                            {formatDuration(flt.durationMinutes)}
                          </span>
                          <div className="w-full h-px bg-[#142E4C]/20 dark:bg-white/20 relative">
                            <Plane className="w-3.5 h-3.5 text-[#D8B779] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#0D2038] px-0.5" />
                          </div>
                          <span className="text-[11px] text-[#142E4C]/60 dark:text-white/55 mt-1">
                            {flt.stops === 0 ? 'Non-stop' : `1 stop (${flt.stopCity})`}
                          </span>
                        </div>

                        <div className="text-right">
                          <p className="font-mono text-2xl font-medium tabular-nums">{flt.arrivalTime}</p>
                          <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                            {flt.toCode} · {flt.toCity}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#142E4C]/65 dark:text-white/60">
                        <span className="inline-flex items-center gap-1">
                          <Luggage className="w-3.5 h-3.5 text-[#D8B779]" />
                          {flt.baggage}
                        </span>
                        <span>{travelClass}</span>
                        <button
                          type="button"
                          onClick={() => setPreviewFlight(flt)}
                          className="text-[#0E7C9B] dark:text-[#51C9E8] hover:underline"
                        >
                          Flight details
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCompare(flt.id)}
                          className={comparing ? 'text-[#8E6A26] dark:text-[#D8B779] font-medium' : 'hover:text-[#071426] dark:hover:text-white'}
                        >
                          {comparing ? 'In comparison' : '+ Compare'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            toggleWishlist({
                              kind: 'flight',
                              refId: flt.id,
                              title: `${flt.fromCode} → ${flt.toCode} (${flt.flightNumber})`,
                              subtitle: `${flt.airline} · ${formatDuration(flt.durationMinutes)}`,
                              route: `/flights/${flt.id}`,
                              priceHintUSD: oneWayFare,
                              posterTheme: 'dubai',
                            })
                          }
                          className="inline-flex items-center gap-1 hover:text-[#D8B779]"
                        >
                          {saved ? <BookmarkCheck className="w-3.5 h-3.5 text-[#D8B779]" /> : <Bookmark className="w-3.5 h-3.5" />}
                          {saved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </div>

                    <div className="md:w-48 md:border-l md:border-[#142E4C]/10 md:dark:border-white/10 md:pl-6 flex flex-row md:flex-col items-center md:items-end justify-between gap-3">
                      <div className="md:text-right">
                        <p className="text-[11px] text-[#142E4C]/55 dark:text-white/50">
                          Indicative {tripType === 'round-trip' ? 'round-trip' : 'one-way'} ({passengers} {passengers === 1 ? 'guest' : 'guests'})
                        </p>
                        <p className="font-mono text-2xl font-semibold tabular-nums">
                          {formatCurrency(totalEstimate, currency)}
                        </p>
                      </div>
                      <Link
                        to={`/flights/${flt.id}?cls=${encodeURIComponent(travelClass)}&pax=${passengers}&tripType=${tripType}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors whitespace-nowrap"
                      >
                        {t.pages.selectBtn}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Flight Details Modal */}
      {previewFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071426]/75 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl bg-white dark:bg-[#0D2038] border border-[#142E4C]/15 dark:border-white/15 p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                  {previewFlight.airline} · {previewFlight.flightNumber}
                </p>
                <h3 className="font-display text-3xl font-medium mt-1">
                  {previewFlight.fromCity} to {previewFlight.toCity}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFlight(null)}
                className="p-1.5 rounded-lg hover:bg-[#F0F4F8] dark:hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs py-4 border-y border-[#142E4C]/10 dark:border-white/10">
              <div><span className="text-[#142E4C]/55 dark:text-white/50 block mb-1">Aircraft</span>{previewFlight.aircraft}</div>
              <div><span className="text-[#142E4C]/55 dark:text-white/50 block mb-1">Duration</span>{formatDuration(previewFlight.durationMinutes)}</div>
              <div><span className="text-[#142E4C]/55 dark:text-white/50 block mb-1">Checked Baggage</span>{previewFlight.baggage}</div>
              <div><span className="text-[#142E4C]/55 dark:text-white/50 block mb-1">Carry-on</span>{previewFlight.cabinBaggage}</div>
            </div>
            <div>
              <p className="text-xs font-medium mb-2">Onboard amenities (sample)</p>
              <ul className="grid grid-cols-2 gap-2 text-xs text-[#142E4C]/75 dark:text-white/70">
                {previewFlight.amenities.map((a) => (
                  <li key={a}>· {a}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setPreviewFlight(null)} className="px-4 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs">
                Close
              </button>
              <Link
                to={`/flights/${previewFlight.id}?cls=${encodeURIComponent(travelClass)}&pax=${passengers}&tripType=${tripType}`}
                className="px-5 py-2 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold"
              >
                Continue to Request
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {compareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071426]/75 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-xl bg-white dark:bg-[#0D2038] border border-[#142E4C]/15 dark:border-white/15 p-6 space-y-5 overflow-x-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl font-medium">Flight Comparison (Sample Data)</h3>
              <button type="button" onClick={() => setCompareOpen(false)} aria-label="Close comparison">
                <X className="w-5 h-5" />
              </button>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#142E4C]/15 dark:border-white/15">
                  <th className="py-2 pr-4 text-[#142E4C]/60 dark:text-white/60">Attribute</th>
                  {comparedFlights.map((f) => (
                    <th key={f.id} className="py-2 px-3 font-mono">{f.flightNumber} ({f.fromCode}→{f.toCode})</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
                <tr>
                  <td className="py-3 pr-4 text-[#142E4C]/60 dark:text-white/60">Airline</td>
                  {comparedFlights.map((f) => <td key={f.id} className="py-3 px-3">{f.airline}</td>)}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#142E4C]/60 dark:text-white/60">Duration</td>
                  {comparedFlights.map((f) => <td key={f.id} className="py-3 px-3 font-mono">{formatDuration(f.durationMinutes)}</td>)}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#142E4C]/60 dark:text-white/60">Stops</td>
                  {comparedFlights.map((f) => <td key={f.id} className="py-3 px-3">{f.stops === 0 ? 'Non-stop' : f.stopCity}</td>)}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#142E4C]/60 dark:text-white/60">Baggage</td>
                  {comparedFlights.map((f) => <td key={f.id} className="py-3 px-3">{f.baggage}</td>)}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#142E4C]/60 dark:text-white/60">Sample Fare</td>
                  {comparedFlights.map((f) => (
                    <td key={f.id} className="py-3 px-3 font-mono font-semibold tabular-nums">
                      {formatCurrency(Math.round(f.basePriceUSD * multiplier), currency)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
