import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { REVENUE_CHART_DATA, formatCurrency } from '../data/seedData';
import { Region } from '../types';

type AdminTab = 'overview' | 'bookings' | 'users' | 'catalog' | 'content' | 'settings';

export function AdminDashboardPage() {
  const {
    currentUser,
    loginDemo,
    users,
    bookings,
    destinations,
    hotels,
    packages,
    announcements,
    updateBookingStatus,
    updateUserRole,
    addDestination,
    deleteDestination,
    toggleAnnouncement,
    addAnnouncement,
    resetDemoData,
    pushToast,
    t,
  } = useAerova();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [newDestName, setNewDestName] = useState('');
  const [newDestCountry, setNewDestCountry] = useState('');
  const [newDestCode, setNewDestCode] = useState('ATH');
  const [newDestRegion, setNewDestRegion] = useState<Region>('Europe');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  if (currentUser?.role !== 'admin') {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-5 text-center space-y-5">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779]">
          Role-Based Access Control (Demo)
        </p>
        <h1 className="font-display text-4xl font-medium">Admin access required</h1>
        <p className="text-sm text-[#142E4C]/70 dark:text-white/65">
          In production, this dashboard is protected by server-side RBAC authentication. For previewing, switch into the local Demo Admin session.
        </p>
        <button
          type="button"
          onClick={() => loginDemo('admin@aerova.travel', 'admin')}
          className="px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d]"
        >
          Preview as Demo Admin
        </button>
      </div>
    );
  }

  const totalPipelineUSD = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.estimatedPriceUSD, 0);

  const exportBookingsCsv = () => {
    const header = ['Reference', 'Kind', 'Title', 'Traveler', 'Date', 'Guests', 'EstimatedUSD', 'Status'];
    const rows = bookings.map((b) => [
      b.reference,
      b.kind,
      `"${b.title.replace(/"/g, '""')}"`,
      `"${b.travelerName.replace(/"/g, '""')}"`,
      b.travelDate,
      b.guests,
      b.estimatedPriceUSD,
      `"${b.status}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aerova-demo-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported demo bookings CSV', 'success');
  };

  const handleAddDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDestName.trim() || !newDestCountry.trim()) return;
    const slug = newDestName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    addDestination({
      id: `dest-${Date.now()}`,
      slug,
      name: newDestName.trim(),
      country: newDestCountry.trim(),
      region: newDestRegion,
      airportCode: newDestCode.toUpperCase().slice(0, 3) || 'XXX',
      coordinates: { lat: 37.98, lng: 23.72 },
      tagline: `Newly curated demo destination in ${newDestCountry.trim()}.`,
      description: `Added via the AEROVA Admin catalog manager for demonstration.`,
      posterTheme: 'rome',
      bestSeason: 'May – October',
      currency: 'EUR',
      language: 'Local / English',
      timeZone: 'UTC+2',
      avgDailyBudgetUSD: 240,
      startingFlightUSD: 520,
      attractions: [{ name: 'Historic City Center', category: 'Culture', duration: '3 hrs' }],
      recommendations: ['Confirm seasonal entry requirements ahead of departure.'],
      climateSummary: 'Mild shoulder seasons recommended.',
      featured: false,
    });
    setNewDestName('');
    setNewDestCountry('');
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    addAnnouncement(annTitle.trim(), annBody.trim());
    setAnnTitle('');
    setAnnBody('');
  };

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-1.5">
            {t.pages.adminKicker}
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-tight font-medium">
            {t.pages.adminTitle}
          </h1>
        </div>
        <button
          type="button"
          onClick={exportBookingsCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs font-medium hover:border-[#D8B779] self-start md:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          Export Bookings CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038] w-fit mb-10 text-xs">
        {(
          [
            ['overview', 'Overview'],
            ['bookings', `Bookings (${bookings.length})`],
            ['users', `Users (${users.length})`],
            ['catalog', 'Destinations & Catalog'],
            ['content', 'Announcements'],
            ['settings', 'Settings'],
          ] as Array<[AdminTab, string]>
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-3.5 py-1.5 rounded-md font-medium whitespace-nowrap ${
              tab === k ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white' : 'text-[#142E4C]/70 dark:text-white/65'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['Demo Request Value', formatCurrency(totalPipelineUSD, 'USD')],
              ['Active Demo Requests', String(bookings.filter((b) => b.status !== 'Cancelled').length)],
              ['Registered Users', String(users.length)],
              ['Catalog Entries', `${destinations.length} dest · ${hotels.length} hotels · ${packages.length} tours`],
            ].map(([label, value]) => (
              <div key={label} className="p-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]">
                <p className="text-xs text-[#142E4C]/60 dark:text-white/55">{label}</p>
                <p className="font-mono text-xl sm:text-2xl font-semibold tabular-nums mt-2">{value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="font-display text-2xl font-medium">Illustrative monthly volume by category</h2>
                <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Sample figures in USD — not live transaction revenue.</p>
              </div>
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REVENUE_CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0D2038',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="flights" name="Flights" fill="#51C9E8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="hotels" name="Hotels" fill="#D8B779" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="packages" name="Packages" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'bookings' && (
        <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[760px]">
            <thead className="border-b border-[#142E4C]/10 dark:border-white/10 text-[#142E4C]/60 dark:text-white/55">
              <tr>
                <th className="py-3.5 px-4">Reference</th>
                <th className="py-3.5 px-4">Itinerary</th>
                <th className="py-3.5 px-4">Traveler</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Estimate</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3.5 px-4 font-mono text-[#0E7C9B] dark:text-[#51C9E8]">{b.reference}</td>
                  <td className="py-3.5 px-4 font-medium">{b.title}</td>
                  <td className="py-3.5 px-4">{b.travelerName}</td>
                  <td className="py-3.5 px-4 font-mono">{b.travelDate}</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">{formatCurrency(b.estimatedPriceUSD, 'USD')}</td>
                  <td className="py-3.5 px-4">{b.status}</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button type="button" onClick={() => updateBookingStatus(b.id, 'Reviewed (Demo)')} className="text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
                      Mark Reviewed
                    </button>
                    <button type="button" onClick={() => updateBookingStatus(b.id, 'Cancelled')} className="text-rose-500 hover:underline">
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'users' && (
        <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[620px]">
            <thead className="border-b border-[#142E4C]/10 dark:border-white/10 text-[#142E4C]/60 dark:text-white/55">
              <tr>
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Hub</th>
                <th className="py-3.5 px-4">Joined</th>
                <th className="py-3.5 px-4">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3.5 px-4 font-medium">{u.name}</td>
                  <td className="py-3.5 px-4 font-mono">{u.email}</td>
                  <td className="py-3.5 px-4 font-mono">{u.homeAirport}</td>
                  <td className="py-3.5 px-4 font-mono">{u.joinedDate}</td>
                  <td className="py-3.5 px-4">
                    <select
                      value={u.role}
                      onChange={(e) => updateUserRole(u.id, e.target.value as 'traveler' | 'admin')}
                      className="h-8 px-2 rounded border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
                    >
                      <option value="traveler">traveler</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'catalog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] divide-y divide-[#142E4C]/10 dark:divide-white/10">
            {destinations.map((d) => (
              <div key={d.id} className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-medium text-sm">{d.name}, {d.country}</p>
                  <p className="font-mono text-[#142E4C]/60 dark:text-white/55">{d.airportCode} · {d.region}</p>
                </div>
                <button type="button" onClick={() => deleteDestination(d.id)} className="text-[#142E4C]/40 dark:text-white/40 hover:text-rose-500" aria-label={`Delete ${d.name}`}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddDestination} className="lg:col-span-4 p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] space-y-3 text-xs">
            <h2 className="font-display text-2xl font-medium">Add destination</h2>
            <input value={newDestName} onChange={(e) => setNewDestName(e.target.value)} placeholder="City name (e.g. Athens)" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <input value={newDestCountry} onChange={(e) => setNewDestCountry(e.target.value)} placeholder="Country (e.g. Greece)" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <div className="grid grid-cols-2 gap-2">
              <input value={newDestCode} onChange={(e) => setNewDestCode(e.target.value)} maxLength={3} placeholder="IATA" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono uppercase" />
              <select value={newDestRegion} onChange={(e) => setNewDestRegion(e.target.value as Region)} className="w-full h-10 px-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
                {['Europe', 'Middle East', 'Asia', 'Indian Ocean', 'Americas'].map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] font-semibold">
              <Plus className="w-3.5 h-3.5" />
              Add to Catalog
            </button>
          </form>
        </div>
      )}

      {tab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="p-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-xs text-[#142E4C]/70 dark:text-white/65 mt-1">{a.body}</p>
                  <p className="text-[11px] font-mono text-[#142E4C]/50 dark:text-white/45 mt-1.5">Updated {a.updatedAt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAnnouncement(a.id)}
                  className={`px-3 py-1 rounded-md text-xs border shrink-0 ${
                    a.active ? 'border-[#51C9E8] text-[#0E7C9B] dark:text-[#51C9E8]' : 'border-[#142E4C]/15 dark:border-white/15 opacity-60'
                  }`}
                >
                  {a.active ? 'Active' : 'Paused'}
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddAnnouncement} className="lg:col-span-5 p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] space-y-3 text-xs">
            <h2 className="font-display text-2xl font-medium">New homepage notice</h2>
            <input value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="Notice title" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <textarea rows={3} value={annBody} onChange={(e) => setAnnBody(e.target.value)} placeholder="Short editorial notice..." className="w-full p-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#D8B779] text-[#071426] font-semibold">Publish Notice</button>
          </form>
        </div>
      )}

      {tab === 'settings' && (
        <div className="max-w-xl p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] space-y-5 text-sm">
          <h2 className="font-display text-2xl font-medium">Demo environment controls</h2>
          <p className="text-xs leading-relaxed text-[#142E4C]/70 dark:text-white/65">
            Restore all destinations, bookings, wishlist items, users, trips, and announcements back to their original seed dataset.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-rose-500/35 text-xs font-medium text-rose-500 hover:bg-rose-500/10"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Dataset
          </button>
        </div>
      )}
    </div>
  );
}
