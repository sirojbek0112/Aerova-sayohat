import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { formatCurrency } from '../data/seedData';
import { TripActivity, TripPlan } from '../types';

export function TripPlannerPage() {
  const [params] = useSearchParams();
  const { destinations, trips, saveTrip, deleteTrip, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const [selectedId, setSelectedId] = useState<string>(trips[0]?.id ?? '');
  const [newTripOpen, setNewTripOpen] = useState(Boolean(params.get('dest')));
  const [tripTitle, setTripTitle] = useState('New Custom Journey');
  const [tripDest, setTripDest] = useState(params.get('dest') ?? destinations[0].slug);
  const [startDate, setStartDate] = useState('2026-07-05');
  const [endDate, setEndDate] = useState('2026-07-10');
  const [travelers, setTravelers] = useState(2);
  const [budgetUSD, setBudgetUSD] = useState(3500);

  const [actDay, setActDay] = useState(1);
  const [actTime, setActTime] = useState('10:00');
  const [actTitle, setActTitle] = useState('');
  const [actCat, setActCat] = useState<TripActivity['category']>('Experience');
  const [actCost, setActCost] = useState(0);

  const activeTrip = trips.find((t) => t.id === selectedId) ?? trips[0] ?? null;

  const totalCost = useMemo(() => {
    if (!activeTrip) return 0;
    return activeTrip.activities.reduce((sum, a) => sum + (a.estimatedCostUSD || 0), 0);
  }, [activeTrip]);

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    const d = destinations.find((x) => x.slug === tripDest);
    const created: TripPlan = {
      id: `trip-${Date.now()}`,
      title: tripTitle.trim() || `${d?.name ?? 'Global'} Escape`,
      destinationSlug: tripDest,
      startDate,
      endDate,
      travelers,
      budgetUSD,
      activities: [
        {
          id: `act-${Date.now()}`,
          day: 1,
          time: '14:00',
          title: `Arrival in ${d?.name ?? 'destination'}`,
          category: 'Flight',
          estimatedCostUSD: 0,
        },
      ],
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    saveTrip(created);
    setSelectedId(created.id);
    setNewTripOpen(false);
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !actTitle.trim()) return;
    const next: TripPlan = {
      ...activeTrip,
      activities: [
        ...activeTrip.activities,
        {
          id: `act-${Date.now()}`,
          day: actDay,
          time: actTime,
          title: actTitle.trim(),
          category: actCat,
          estimatedCostUSD: Number(actCost) || 0,
        },
      ].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time)),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    saveTrip(next);
    setActTitle('');
    setActCost(0);
  };

  const handleRemoveActivity = (actId: string) => {
    if (!activeTrip) return;
    saveTrip({
      ...activeTrip,
      activities: activeTrip.activities.filter((a) => a.id !== actId),
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const groupedByDay = useMemo(() => {
    if (!activeTrip) return [];
    const map = new Map<number, TripActivity[]>();
    activeTrip.activities.forEach((a) => {
      const list = map.get(a.day) ?? [];
      list.push(a);
      map.set(a.day, list);
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [activeTrip]);

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            {t.pages.plannerKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.plannerTitle}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setNewTripOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          {t.pages.newTripPlan}
        </button>
      </div>

      {newTripOpen && (
        <form
          onSubmit={handleCreateTrip}
          className="mb-10 p-6 rounded-xl border border-[#D8B779]/50 bg-white dark:bg-[#0D2038] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end text-xs"
        >
          <div className="lg:col-span-2">
            <label className="block mb-1">Trip title</label>
            <input value={tripTitle} onChange={(e) => setTripTitle(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
          </div>
          <div>
            <label className="block mb-1">Destination</label>
            <select value={tripDest} onChange={(e) => setTripDest(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
              {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block mb-1">Start</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full h-10 px-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
          </div>
          <div>
            <label className="block mb-1">Budget (USD)</label>
            <input type="number" min={100} value={budgetUSD} onChange={(e) => setBudgetUSD(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 h-10 rounded-lg bg-[#D8B779] text-[#071426] font-semibold">Create</button>
            <button type="button" onClick={() => setNewTripOpen(false)} className="h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15">Cancel</button>
          </div>
          <div className="hidden lg:block" />
          <div>
            <label className="block mb-1">End</label>
            <input type="date" value={endDate} min={startDate} onChange={(e) => setEndDate(e.target.value)} className="w-full h-10 px-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
          </div>
          <div>
            <label className="block mb-1">Travelers</label>
            <input type="number" min={1} max={12} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-3">
          {trips.map((t) => {
            const active = activeTrip?.id === t.id;
            const dest = destinations.find((d) => d.slug === t.destinationSlug);
            return (
              <div
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId(t.id)}
                className={`p-5 rounded-xl border cursor-pointer transition-colors ${
                  active
                    ? 'border-[#D8B779] bg-white dark:bg-[#0D2038]'
                    : 'border-[#142E4C]/10 dark:border-white/10 bg-white/60 dark:bg-[#0D2038]/60 hover:border-[#51C9E8]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                      {dest?.name ?? t.destinationSlug} · {t.travelers} travelers
                    </p>
                    <h2 className="font-display text-2xl font-medium mt-1">{t.title}</h2>
                    <p className="text-xs text-[#142E4C]/60 dark:text-white/55 mt-1 font-mono">
                      {t.startDate} → {t.endDate}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTrip(t.id);
                    }}
                    className="p-1.5 text-[#142E4C]/45 dark:text-white/45 hover:text-rose-500"
                    aria-label="Delete trip"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
          {trips.length === 0 && (
            <div className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 text-xs text-center text-[#142E4C]/65 dark:text-white/60">
              No saved trips yet. Click "New Trip Plan" to start drafting.
            </div>
          )}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          {activeTrip ? (
            <>
              <div className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Target Budget</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums mt-1">{formatCurrency(activeTrip.budgetUSD, currency)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Planned Spend</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums mt-1 text-[#0E7C9B] dark:text-[#51C9E8]">
                    {formatCurrency(totalCost, currency)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Remaining</p>
                  <p className={`font-mono text-2xl font-semibold tabular-nums mt-1 ${activeTrip.budgetUSD - totalCost < 0 ? 'text-rose-500' : 'text-[#8E6A26] dark:text-[#D8B779]'}`}>
                    {formatCurrency(activeTrip.budgetUSD - totalCost, currency)}
                  </p>
                </div>
              </div>

              <form onSubmit={handleAddActivity} className="p-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] grid grid-cols-2 sm:grid-cols-12 gap-3 items-end text-xs">
                <div className="sm:col-span-1">
                  <label className="block mb-1">Day</label>
                  <input type="number" min={1} max={30} value={actDay} onChange={(e) => setActDay(Number(e.target.value))} className="w-full h-10 px-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1">Time</label>
                  <input type="time" value={actTime} onChange={(e) => setActTime(e.target.value)} className="w-full h-10 px-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
                </div>
                <div className="col-span-2 sm:col-span-4">
                  <label className="block mb-1">Activity or reservation</label>
                  <input type="text" value={actTitle} onChange={(e) => setActTitle(e.target.value)} placeholder="e.g. Museum visit or dinner" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1">Category</label>
                  <select value={actCat} onChange={(e) => setActCat(e.target.value as TripActivity['category'])} className="w-full h-10 px-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
                    {['Flight', 'Hotel', 'Dining', 'Experience', 'Transit'].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-1">
                  <label className="block mb-1">USD</label>
                  <input type="number" min={0} value={actCost} onChange={(e) => setActCost(Number(e.target.value))} className="w-full h-10 px-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
                </div>
                <button type="submit" className="col-span-2 sm:col-span-2 h-10 rounded-lg bg-[#142E4C] text-white font-medium hover:bg-[#1c3d63]">
                  Add Stop
                </button>
              </form>

              <div className="space-y-6">
                {groupedByDay.map(([day, list]) => (
                  <div key={day} className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6">
                    <h3 className="font-display text-2xl font-medium mb-4">Day {day}</h3>
                    <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
                      {list.map((a) => (
                        <div key={a.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-xs text-[#8E6A26] dark:text-[#D8B779] w-12 shrink-0">{a.time}</span>
                            <div>
                              <p className="font-medium">{a.title}</p>
                              <p className="text-xs text-[#142E4C]/60 dark:text-white/55">{a.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 shrink-0">
                            <span className="font-mono text-xs tabular-nums">{formatCurrency(a.estimatedCostUSD, currency)}</span>
                            <button type="button" onClick={() => handleRemoveActivity(a.id)} className="text-[#142E4C]/40 dark:text-white/40 hover:text-rose-500" aria-label="Remove activity">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="p-16 text-center rounded-xl border border-[#142E4C]/12 dark:border-white/12 text-sm text-[#142E4C]/65 dark:text-white/60">
              Select or create a trip plan to organize your days and budget.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
