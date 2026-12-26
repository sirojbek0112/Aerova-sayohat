import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, X } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { formatCurrency } from '../data/seedData';
import { BookingKind, BookingRecord } from '../types';

export function MyBookingsPage() {
  const { bookings, updateBookingStatus, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';
  const [kindFilter, setKindFilter] = useState<'all' | BookingKind>('all');
  const [summaryBooking, setSummaryBooking] = useState<BookingRecord | null>(null);

  const visible = useMemo(() => {
    return bookings.filter((b) => (kindFilter === 'all' ? true : b.kind === kindFilter));
  }, [bookings, kindFilter]);

  return (
    <div className="pt-28 pb-24 max-w-[1260px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            {t.pages.bookingsKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.bookingsTitle}
          </h1>
        </div>
        <p className="text-xs text-[#142E4C]/65 dark:text-white/60 max-w-sm">
          Showing locally saved demo booking requests. No live reservations or payments are represented here.
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038] w-fit mb-8 text-xs">
        {(['all', 'flight', 'hotel', 'package'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKindFilter(k)}
            className={`px-3.5 py-1.5 rounded-md font-medium capitalize transition-colors ${
              kindFilter === k
                ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                : 'text-[#142E4C]/70 dark:text-white/65'
            }`}
          >
            {k === 'all' ? 'All Requests' : `${k}s`}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="p-16 text-center rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]">
          <p className="font-medium mb-2">No demo booking requests yet.</p>
          <Link to="/flights" className="text-xs text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
            Explore flights to save a request
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((b) => (
            <div
              key={b.id}
              className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#142E4C]/60 dark:text-white/55">
                  <span className="text-[#0E7C9B] dark:text-[#51C9E8]">{b.reference}</span>
                  <span>·</span>
                  <span className="uppercase">{b.kind}</span>
                  <span>·</span>
                  <span>{b.status}</span>
                </div>
                <h2 className="font-display text-2xl font-medium">{b.title}</h2>
                <p className="text-xs text-[#142E4C]/70 dark:text-white/65">
                  {b.subtitle} · Date {b.travelDate}{b.returnDate ? ` → ${b.returnDate}` : ''} · {b.guests} guest{b.guests === 1 ? '' : 's'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <div className="md:text-right">
                  <p className="text-[11px] text-[#142E4C]/55 dark:text-white/50">Sample estimate</p>
                  <p className="font-mono text-xl font-semibold tabular-nums">
                    {formatCurrency(b.estimatedPriceUSD, currency)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSummaryBooking(b)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs hover:border-[#51C9E8]"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Summary
                  </button>
                  {b.status !== 'Cancelled' && (
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                      className="px-3.5 py-2 rounded-lg border border-rose-500/30 text-xs text-rose-500 hover:bg-rose-500/10"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {summaryBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071426]/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-white dark:bg-[#0D2038] border border-[#142E4C]/15 dark:border-white/15 p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">{summaryBooking.reference}</p>
                <h3 className="font-display text-2xl font-medium mt-1">Demo Request Summary</h3>
              </div>
              <button type="button" onClick={() => setSummaryBooking(null)} aria-label="Close summary">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs py-4 border-y border-[#142E4C]/10 dark:border-white/10">
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Itinerary</span><span className="font-medium text-right">{summaryBooking.title}</span></div>
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Traveler</span><span>{summaryBooking.travelerName}</span></div>
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Email</span><span>{summaryBooking.travelerEmail}</span></div>
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Date</span><span className="font-mono">{summaryBooking.travelDate}</span></div>
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Option</span><span>{summaryBooking.cabinOrRoom ?? 'Standard'}</span></div>
              <div className="flex justify-between"><span className="text-[#142E4C]/60 dark:text-white/60">Status</span><span className="font-medium">{summaryBooking.status}</span></div>
              <div className="flex justify-between pt-2 border-t border-[#142E4C]/10 dark:border-white/10 text-sm">
                <span>Indicative Total</span>
                <span className="font-mono font-semibold">{formatCurrency(summaryBooking.estimatedPriceUSD, currency)}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#142E4C]/55 dark:text-white/50">
              This summary represents a local demonstration draft and is not a confirmed airline ticket or hotel voucher.
            </p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs">
                Print
              </button>
              <button type="button" onClick={() => setSummaryBooking(null)} className="px-4 py-2 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
