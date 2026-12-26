import React, { useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { DestinationArt } from '../components/DestinationArt';
import { formatCurrency } from '../data/seedData';
import { TourPackage } from '../types';

const STYLES: Array<'All' | TourPackage['style']> = ['All', 'Cultural', 'Alpine', 'Coastal', 'City & Design', 'Culinary'];

export function PackagesPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { packages, currentUser, isWishlisted, toggleWishlist, addBooking, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const [styleFilter, setStyleFilter] = useState<'All' | TourPackage['style']>('All');
  const [expandedId, setExpandedId] = useState<string | null>(params.get('highlight') ?? packages[0]?.id ?? null);
  const [bookingPkg, setBookingPkg] = useState<TourPackage | null>(null);
  const [travelDate, setTravelDate] = useState('2026-06-15');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState(currentUser?.name ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [err, setErr] = useState('');

  const filtered = useMemo(() => {
    if (styleFilter === 'All') return packages;
    return packages.filter((p) => p.style === styleFilter);
  }, [packages, styleFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPkg) return;
    if (!name.trim() || !email.includes('@')) {
      setErr('Enter your name and a valid email address.');
      return;
    }
    setErr('');
    addBooking({
      kind: 'package',
      title: bookingPkg.name,
      subtitle: `${bookingPkg.city}, ${bookingPkg.country} · ${bookingPkg.durationDays} days`,
      destinationSlug: bookingPkg.destinationSlug,
      travelDate,
      guests,
      cabinOrRoom: bookingPkg.style,
      estimatedPriceUSD: bookingPkg.priceUSD * guests,
      status: 'Demo Request Pending',
      travelerName: name.trim(),
      travelerEmail: email.trim(),
    });
    setBookingPkg(null);
    navigate('/bookings');
  };

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            {t.pages.packagesKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.packagesTitle}
          </h1>
        </div>
        <p className="text-xs text-[#142E4C]/65 dark:text-white/60 max-w-sm">
          {t.pages.packagesDemo}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038] w-fit mb-10">
        {STYLES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStyleFilter(s)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              styleFilter === s
                ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                : 'text-[#142E4C]/70 dark:text-white/65'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filtered.map((pkg) => {
          const isOpen = expandedId === pkg.id;
          const saved = isWishlisted(pkg.id);

          return (
            <div
              key={pkg.id}
              className="rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 h-60 lg:h-auto">
                  <DestinationArt imageUrl={pkg.imageUrl} posterTheme={pkg.posterTheme} alt={pkg.name} className="w-full h-full" />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#142E4C]/60 dark:text-white/55 mb-2">
                      <span>{pkg.city}, {pkg.country} · {pkg.durationDays} days · {pkg.groupSize} · {pkg.season}</span>
                      <button
                        type="button"
                        onClick={() =>
                          toggleWishlist({
                            kind: 'package',
                            refId: pkg.id,
                            title: pkg.name,
                            subtitle: `${pkg.durationDays} days · ${pkg.city}`,
                            route: `/packages?highlight=${pkg.id}`,
                            priceHintUSD: pkg.priceUSD,
                            posterTheme: pkg.posterTheme,
                            imageUrl: pkg.imageUrl,
                          })
                        }
                        className="inline-flex items-center gap-1 hover:text-[#D8B779]"
                      >
                        {saved ? <BookmarkCheck className="w-3.5 h-3.5 text-[#D8B779]" /> : <Bookmark className="w-3.5 h-3.5" />}
                        {saved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                    <h2 className="font-display text-3xl font-medium">{pkg.name}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#142E4C]/75 dark:text-white/70">
                      {pkg.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#142E4C]/10 dark:border-white/10">
                    <div>
                      <span className="text-xs text-[#142E4C]/55 dark:text-white/50 block">Sample per traveler</span>
                      <span className="font-mono text-2xl font-semibold tabular-nums">
                        {formatCurrency(pkg.priceUSD, currency)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : pkg.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs font-medium hover:border-[#51C9E8]"
                      >
                        {isOpen ? t.pages.hideItinerary : t.pages.viewItinerary}
                        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingPkg(pkg)}
                        className="px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
                      >
                        {t.pages.requestPackage}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-[#142E4C]/10 dark:border-white/10 p-6 sm:p-8 bg-[#F6F8FB] dark:bg-[#081629] grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-display text-2xl font-medium">Day-by-day itinerary</h3>
                    <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10">
                      {pkg.itinerary.map((d) => (
                        <div key={d.day} className="py-3.5 flex gap-4">
                          <span className="font-mono text-xs text-[#8E6A26] dark:text-[#D8B779] shrink-0 pt-0.5">
                            Day {String(d.day).padStart(2, '0')}
                          </span>
                          <div>
                            <p className="font-medium text-sm">{d.title}</p>
                            <p className="text-xs text-[#142E4C]/70 dark:text-white/65 mt-1 leading-relaxed">{d.description}</p>
                            <p className="text-[11px] font-mono text-[#142E4C]/55 dark:text-white/50 mt-1">Meals: {d.meals}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6 text-xs">
                    <div>
                      <h4 className="font-semibold text-sm mb-3">Included services</h4>
                      <ul className="space-y-2 text-[#142E4C]/80 dark:text-white/75">
                        {pkg.included.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#51C9E8] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Not included</h4>
                      <ul className="space-y-1.5 text-[#142E4C]/65 dark:text-white/60">
                        {pkg.excluded.map((item) => (
                          <li key={item}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Package Booking Request Modal */}
      {bookingPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071426]/75 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-xl bg-white dark:bg-[#0D2038] border border-[#142E4C]/15 dark:border-white/15 p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#0E7C9B] dark:text-[#51C9E8]">Demo Tour Request</p>
                <h3 className="font-display text-2xl font-medium mt-0.5">{bookingPkg.name}</h3>
              </div>
              <button type="button" onClick={() => setBookingPkg(null)} aria-label="Close modal">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1">Preferred start date</label>
                <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono" />
              </div>
              <div>
                <label className="block mb-1">Travelers</label>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
                  {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
            <div className="text-xs">
              <label className="block mb-1">Full name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
            </div>
            <div className="text-xs">
              <label className="block mb-1">Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
            </div>
            {err && <p className="text-xs text-rose-500">{err}</p>}
            <div className="pt-2 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-sm">
              <span>Sample estimate</span>
              <span className="font-mono font-semibold tabular-nums">{formatCurrency(bookingPkg.priceUSD * guests, currency)}</span>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold">
              Save Demo Package Request
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
