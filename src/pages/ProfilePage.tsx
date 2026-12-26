import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Plus, Sun, Trash2 } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { AIRPORTS } from '../data/seedData';
import { TravelClass, TravelDocument } from '../types';
import { LanguageSwitcher } from '../components/Layout';

export function ProfilePage() {
  const {
    currentUser,
    loginDemo,
    logout,
    updateProfile,
    bookings,
    wishlist,
    trips,
    documents,
    addDocument,
    deleteDocument,
    notifications,
    markAllNotificationsRead,
    theme,
    toggleTheme,
  } = useAerova();

  const [tab, setTab] = useState<'overview' | 'documents' | 'notifications' | 'settings'>('overview');
  const [docType, setDocType] = useState<TravelDocument['type']>('Passport');
  const [docLabel, setDocLabel] = useState('');
  const [docNumber, setDocNumber] = useState('');
  const [docExpiry, setDocExpiry] = useState('2030-06-30');
  const [docCountry, setDocCountry] = useState('');

  if (!currentUser) {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-5 text-center space-y-5">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779]">Personal Dashboard</p>
        <h1 className="font-display text-4xl font-medium">Sign in to view your travel profile</h1>
        <p className="text-sm text-[#142E4C]/70 dark:text-white/65">
          Manage saved trips, demo booking requests, travel document references, notifications, and theme preferences.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => loginDemo('demo@aerova.travel', 'traveler')}
            className="px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold"
          >
            Continue as Demo Traveler
          </button>
          <Link to="/login" className="px-6 py-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs">
            Open Login Page
          </Link>
        </div>
      </div>
    );
  }

  const handleAddDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docLabel.trim() || !docNumber.trim()) return;
    addDocument({
      type: docType,
      label: docLabel.trim(),
      holderName: currentUser.name,
      documentNumberMasked: docNumber.trim(),
      expiryDate: docExpiry,
      issuingCountry: docCountry.trim() || 'Unspecified',
    });
    setDocLabel('');
    setDocNumber('');
    setDocCountry('');
  };

  return (
    <div className="pt-28 pb-24 max-w-[1260px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-8 border-b border-[#142E4C]/10 dark:border-white/10">
        <div>
          <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8] mb-1">
            {currentUser.role.toUpperCase()} · Member since {currentUser.joinedDate}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium">{currentUser.name}</h1>
          <p className="text-sm text-[#142E4C]/65 dark:text-white/60 mt-1">
            {currentUser.email} · Home hub {currentUser.homeAirport}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {currentUser.role === 'admin' && (
            <Link to="/admin" className="px-4 py-2 rounded-lg bg-[#142E4C] text-white text-xs font-medium">
              Admin Dashboard
            </Link>
          )}
          <button type="button" onClick={logout} className="px-4 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs hover:border-rose-500/50">
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038] w-fit mb-10 text-xs">
        {[
          ['overview', 'Overview'],
          ['documents', `Documents (${documents.length})`],
          ['notifications', `Notifications (${notifications.filter((n) => !n.read).length})`],
          ['settings', 'Preferences'],
        ].map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k as typeof tab)}
            className={`px-4 py-1.5 rounded-md font-medium transition-colors ${
              tab === k ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white' : 'text-[#142E4C]/70 dark:text-white/65'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link to="/bookings" className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors">
              <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Demo Requests & History</p>
              <p className="font-mono text-3xl font-semibold tabular-nums mt-2">{bookings.length}</p>
            </Link>
            <Link to="/wishlist" className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors">
              <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Saved Wishlist Items</p>
              <p className="font-mono text-3xl font-semibold tabular-nums mt-2">{wishlist.length}</p>
            </Link>
            <Link to="/planner" className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors">
              <p className="text-xs text-[#142E4C]/60 dark:text-white/55">Planned Itineraries</p>
              <p className="font-mono text-3xl font-semibold tabular-nums mt-2">{trips.length}</p>
            </Link>
          </div>

          <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-2xl font-medium">Recent demo requests</h2>
              <Link to="/bookings" className="text-xs text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10 text-sm">
              {bookings.slice(0, 3).map((b) => (
                <div key={b.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">{b.title}</p>
                    <p className="text-xs text-[#142E4C]/60 dark:text-white/55 font-mono">{b.reference} · {b.travelDate}</p>
                  </div>
                  <span className="text-xs text-[#8E6A26] dark:text-[#D8B779]">{b.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="p-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">{doc.type} · {doc.issuingCountry}</p>
                  <p className="font-medium mt-0.5">{doc.label}</p>
                  <p className="text-xs font-mono text-[#142E4C]/60 dark:text-white/55 mt-1">
                    Ref {doc.documentNumberMasked} · Expires {doc.expiryDate}
                  </p>
                </div>
                <button type="button" onClick={() => deleteDocument(doc.id)} className="text-[#142E4C]/40 dark:text-white/40 hover:text-rose-500" aria-label="Delete document">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddDoc} className="lg:col-span-5 p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] space-y-3.5 text-xs">
            <h2 className="font-display text-2xl font-medium">Add reference reminder</h2>
            <p className="text-[#142E4C]/60 dark:text-white/55">Store masked reference numbers locally only — avoid entering sensitive full passport numbers in demo mode.</p>
            <select value={docType} onChange={(e) => setDocType(e.target.value as TravelDocument['type'])} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
              {['Passport', 'Visa', 'Insurance', 'Vaccination', 'Other'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <input value={docLabel} onChange={(e) => setDocLabel(e.target.value)} placeholder="Label (e.g. Primary Passport)" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <input value={docNumber} onChange={(e) => setDocNumber(e.target.value)} placeholder="Masked reference (•••• 1234)" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
            <div className="grid grid-cols-2 gap-2">
              <input value={docCountry} onChange={(e) => setDocCountry(e.target.value)} placeholder="Country" className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]" />
              <input type="date" value={docExpiry} onChange={(e) => setDocExpiry(e.target.value)} className="w-full h-10 px-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
            </div>
            <button type="submit" className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] font-semibold">
              <Plus className="w-3.5 h-3.5" />
              Save Reminder
            </button>
          </form>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium">Notifications</h2>
            <button type="button" onClick={markAllNotificationsRead} className="text-xs text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
              Mark all read
            </button>
          </div>
          <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
            {notifications.map((n) => (
              <div key={n.id} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm ${n.read ? 'text-[#142E4C]/70 dark:text-white/65' : 'font-semibold'}`}>{n.title}</p>
                  <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mt-1">{n.message}</p>
                </div>
                <span className="text-[11px] font-mono text-[#142E4C]/50 dark:text-white/45 shrink-0">{n.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="max-w-xl rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 space-y-5 text-xs">
          <h2 className="font-display text-2xl font-medium">Account & theme settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Display name</label>
              <input
                defaultValue={currentUser.name}
                onBlur={(e) => e.target.value.trim() && updateProfile({ name: e.target.value.trim() })}
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
              />
            </div>
            <div>
              <label className="block mb-1">Home airport</label>
              <select
                value={currentUser.homeAirport}
                onChange={(e) => updateProfile({ homeAirport: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
              >
                {AIRPORTS.map((a) => <option key={a.code} value={a.code}>{a.code} — {a.city}</option>)}
              </select>
            </div>
            <div>
              <label className="block mb-1">Preferred currency</label>
              <select
                value={currentUser.preferredCurrency}
                onChange={(e) => updateProfile({ preferredCurrency: e.target.value as typeof currentUser.preferredCurrency })}
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
              >
                {['USD', 'EUR', 'GBP', 'AED'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block mb-1">Preferred cabin</label>
              <select
                value={currentUser.preferredClass}
                onChange={(e) => updateProfile({ preferredClass: e.target.value as TravelClass })}
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
              >
                {['Economy', 'Premium Economy', 'Business', 'First'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Appearance</p>
              <p className="text-[#142E4C]/60 dark:text-white/55">Toggle between cinematic Dark and editorial Light mode.</p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 hover:border-[#D8B779]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#D8B779]" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Dark' : 'Light'}
            </button>
          </div>

          <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Language / Til / Sprache</p>
              <p className="text-[#142E4C]/60 dark:text-white/55">UZ · EN · DE</p>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </div>
  );
}
