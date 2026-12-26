import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import { AIRPORTS } from '../data/seedData';
import { TravelClass } from '../types';
import { useAerova } from '../context/AerovaContext';

interface FlightSearchFormProps {
  initialFrom?: string;
  initialTo?: string;
  initialTripType?: 'round-trip' | 'one-way';
  initialDepart?: string;
  initialReturn?: string;
  initialPassengers?: number;
  initialClass?: TravelClass;
  compact?: boolean;
  onSearchSubmit?: (params: {
    from: string;
    to: string;
    tripType: 'round-trip' | 'one-way';
    departDate: string;
    returnDate: string;
    passengers: number;
    travelClass: TravelClass;
  }) => void;
}

export function FlightSearchForm({
  initialFrom = 'JFK',
  initialTo = 'IST',
  initialTripType = 'round-trip',
  initialDepart = '2026-05-14',
  initialReturn = '2026-05-22',
  initialPassengers = 1,
  initialClass = 'Economy',
  compact = false,
  onSearchSubmit,
}: FlightSearchFormProps) {
  const navigate = useNavigate();
  const { t } = useAerova();
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>(initialTripType);
  const [fromQuery, setFromQuery] = useState(initialFrom);
  const [toQuery, setToQuery] = useState(initialTo);
  const [departDate, setDepartDate] = useState(initialDepart);
  const [returnDate, setReturnDate] = useState(initialReturn);
  const [passengers, setPassengers] = useState(initialPassengers);
  const [travelClass, setTravelClass] = useState<TravelClass>(initialClass);
  const [openField, setOpenField] = useState<'from' | 'to' | null>(null);

  const fromMatches = useMemo(() => {
    const q = fromQuery.trim().toLowerCase();
    if (!q) return AIRPORTS;
    return AIRPORTS.filter(
      (a) =>
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
    );
  }, [fromQuery]);

  const toMatches = useMemo(() => {
    const q = toQuery.trim().toLowerCase();
    if (!q) return AIRPORTS;
    return AIRPORTS.filter(
      (a) =>
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
    );
  }, [toQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedFrom = fromQuery.slice(0, 3).toUpperCase();
    const resolvedTo = toQuery.slice(0, 3).toUpperCase();
    if (onSearchSubmit) {
      onSearchSubmit({
        from: resolvedFrom,
        to: resolvedTo,
        tripType,
        departDate,
        returnDate,
        passengers,
        travelClass,
      });
      return;
    }
    const qs = new URLSearchParams({
      from: resolvedFrom,
      to: resolvedTo,
      tripType,
      depart: departDate,
      ret: returnDate,
      pax: String(passengers),
      cls: travelClass,
    });
    navigate(`/flights?${qs.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F0F4F8] dark:bg-[#071426]">
          <button
            type="button"
            onClick={() => setTripType('round-trip')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tripType === 'round-trip'
                ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                : 'text-[#142E4C]/70 dark:text-white/60 hover:text-[#071426] dark:hover:text-white'
            }`}
          >
            {t.search.roundTrip}
          </button>
          <button
            type="button"
            onClick={() => setTripType('one-way')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tripType === 'one-way'
                ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                : 'text-[#142E4C]/70 dark:text-white/60 hover:text-[#071426] dark:hover:text-white'
            }`}
          >
            {t.search.oneWay}
          </button>
        </div>

        <span className="text-xs text-[#142E4C]/65 dark:text-white/55">
          {t.search.demoNote}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
        <div className="relative lg:col-span-3">
          <label className="block text-xs font-medium text-[#142E4C]/75 dark:text-white/70 mb-1.5">
            {t.search.from}
          </label>
          <input
            type="text"
            value={fromQuery}
            onFocus={() => setOpenField('from')}
            onBlur={() => window.setTimeout(() => setOpenField(null), 160)}
            onChange={(e) => setFromQuery(e.target.value)}
            placeholder="JFK"
            className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
          />
          {openField === 'from' && (
            <div className="absolute left-0 right-0 top-[74px] z-30 max-h-56 overflow-y-auto rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] shadow-xl py-1">
              {fromMatches.map((a) => (
                <button
                  key={a.code}
                  type="button"
                  onMouseDown={() => {
                    setFromQuery(`${a.code} — ${a.city}`);
                    setOpenField(null);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-[#F0F4F8] dark:hover:bg-[#142E4C]"
                >
                  <span className="text-[#071426] dark:text-white font-medium">
                    {a.city}, {a.country}
                  </span>
                  <span className="font-mono text-[#0E7C9B] dark:text-[#51C9E8]">{a.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative lg:col-span-3">
          <label className="block text-xs font-medium text-[#142E4C]/75 dark:text-white/70 mb-1.5">
            {t.search.to}
          </label>
          <input
            type="text"
            value={toQuery}
            onFocus={() => setOpenField('to')}
            onBlur={() => window.setTimeout(() => setOpenField(null), 160)}
            onChange={(e) => setToQuery(e.target.value)}
            placeholder="IST"
            className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
          />
          {openField === 'to' && (
            <div className="absolute left-0 right-0 top-[74px] z-30 max-h-56 overflow-y-auto rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] shadow-xl py-1">
              {toMatches.map((a) => (
                <button
                  key={a.code}
                  type="button"
                  onMouseDown={() => {
                    setToQuery(`${a.code} — ${a.city}`);
                    setOpenField(null);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-[#F0F4F8] dark:hover:bg-[#142E4C]"
                >
                  <span className="text-[#071426] dark:text-white font-medium">
                    {a.city}, {a.country}
                  </span>
                  <span className="font-mono text-[#0E7C9B] dark:text-[#51C9E8]">{a.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={tripType === 'round-trip' ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <label className="block text-xs font-medium text-[#142E4C]/75 dark:text-white/70 mb-1.5">
            {t.search.departure}
          </label>
          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-[#142E4C]/45 dark:text-white/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
              className="w-full h-11 pl-9 pr-2.5 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-xs font-mono text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
            />
          </div>
        </div>

        {tripType === 'round-trip' && (
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-[#142E4C]/75 dark:text-white/70 mb-1.5">
              {t.search.returnDate}
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#142E4C]/45 dark:text-white/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={departDate}
                className="w-full h-11 pl-9 pr-2.5 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-xs font-mono text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div className={tripType === 'round-trip' ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <label className="block text-xs font-medium text-[#142E4C]/75 dark:text-white/70 mb-1.5">
            {t.search.cabinGuests}
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="relative">
              <Users className="w-3.5 h-3.5 text-[#142E4C]/45 dark:text-white/45 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                aria-label="Passengers"
                className="w-full h-11 pl-7 pr-2 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-xs font-mono text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value as TravelClass)}
              aria-label="Travel class"
              className="w-full h-11 px-2 rounded-lg border border-[#142E4C]/18 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-xs text-[#071426] dark:text-white focus:border-[#51C9E8] focus:outline-none"
            >
              <option value="Economy">{t.search.economy}</option>
              <option value="Premium Economy">{t.search.premium}</option>
              <option value="Business">{t.search.business}</option>
              <option value="First">{t.search.first}</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#142E4C]/60 dark:text-white/55">
          <span>{t.search.popularHubs}</span>
          {['JFK → IST', 'LHR → HND', 'JFK → ZRH', 'DXB → DPS'].map((pair) => {
            const [a, b] = pair.split(' → ');
            return (
              <button
                key={pair}
                type="button"
                onClick={() => {
                  setFromQuery(a);
                  setToQuery(b);
                }}
                className="font-mono hover:text-[#0E7C9B] dark:hover:text-[#51C9E8] transition-colors"
              >
                {pair}
              </button>
            );
          })}
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors whitespace-nowrap"
        >
          {t.search.searchFlights}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </form>
  );
}
