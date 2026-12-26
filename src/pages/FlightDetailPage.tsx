import React, { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Luggage, Plane, ShieldAlert } from 'lucide-react';
import { CLASS_MULTIPLIER, FLIGHTS, formatCurrency, formatDuration } from '../data/seedData';
import { useAerova } from '../context/AerovaContext';
import { TravelClass } from '../types';

export function FlightDetailPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser, addBooking } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const flight = FLIGHTS.find((f) => f.id === id);

  const [selectedClass, setSelectedClass] = useState<TravelClass>(
    (params.get('cls') as TravelClass) ?? 'Economy'
  );
  const [passengers, setPassengers] = useState(Number(params.get('pax') ?? 1) || 1);
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>(
    (params.get('tripType') as 'round-trip' | 'one-way') ?? 'round-trip'
  );
  const [travelerName, setTravelerName] = useState(currentUser?.name ?? '');
  const [travelerEmail, setTravelerEmail] = useState(currentUser?.email ?? '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!flight) {
    return (
      <div className="pt-32 pb-24 max-w-2xl mx-auto px-5 text-center">
        <h1 className="font-display text-4xl mb-4">Flight not found</h1>
        <Link to="/flights" className="text-sm text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
          Back to flight search
        </Link>
      </div>
    );
  }

  const perGuest = Math.round(flight.basePriceUSD * (CLASS_MULTIPLIER[selectedClass] ?? 1));
  const totalEstimate = Math.round(perGuest * passengers * (tripType === 'round-trip' ? 1.85 : 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!travelerName.trim() || !travelerEmail.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    const created = addBooking({
      kind: 'flight',
      title: `${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})`,
      subtitle: `${flight.flightNumber} · ${flight.airline} · ${tripType === 'round-trip' ? 'Round Trip' : 'One Way'}`,
      destinationSlug: flight.destinationSlug,
      travelDate: flight.departureDate,
      guests: passengers,
      cabinOrRoom: selectedClass,
      estimatedPriceUSD: totalEstimate,
      status: 'Demo Request Pending',
      travelerName: travelerName.trim(),
      travelerEmail: travelerEmail.trim(),
      notes: notes.trim() || undefined,
    });
    setSubmittedRef(created.reference);
  };

  return (
    <div className="pt-28 pb-24 max-w-[1200px] mx-auto px-5 sm:px-8">
      <Link to="/flights" className="inline-flex items-center gap-1.5 text-xs text-[#142E4C]/70 dark:text-white/65 hover:text-[#D8B779] mb-6">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to flight results
      </Link>

      <div className="mb-8 flex items-start gap-3 p-4 rounded-xl border border-[#D8B779]/40 bg-[#D8B779]/10 text-xs leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-[#8E6A26] dark:text-[#D8B779] shrink-0 mt-0.5" />
        <span>
          <strong>Demo reservation workflow:</strong> Submitting this form saves a local draft request in My Bookings. It does not contact a live airline, reserve real seats, or process payment.
        </span>
      </div>

      {submittedRef ? (
        <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-10 text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-[#51C9E8] mx-auto" />
          <h1 className="font-display text-4xl font-medium">Demo request saved</h1>
          <p className="text-sm text-[#142E4C]/70 dark:text-white/70 max-w-md mx-auto">
            Reference <span className="font-mono font-semibold text-[#071426] dark:text-white">{submittedRef}</span> has been added to your local itinerary history. No payment was processed.
          </p>
          <div className="pt-3 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold"
            >
              View My Bookings
            </button>
            <Link to="/flights" className="px-6 py-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs">
              Browse Flights
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                  {flight.airline} · {flight.flightNumber} · {flight.aircraft}
                </p>
                <h1 className="font-display text-4xl font-medium mt-1">
                  {flight.fromCity} to {flight.toCity}
                </h1>
              </div>

              <div className="flex items-center gap-6 py-6 border-y border-[#142E4C]/10 dark:border-white/10">
                <div>
                  <p className="font-mono text-3xl tabular-nums">{flight.departureTime}</p>
                  <p className="text-xs font-mono text-[#142E4C]/65 dark:text-white/60 mt-1">{flight.fromCode} · {flight.departureDate}</p>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <span className="text-xs font-mono text-[#142E4C]/60 dark:text-white/55 mb-1.5">{formatDuration(flight.durationMinutes)}</span>
                  <div className="w-full h-px bg-[#142E4C]/20 dark:bg-white/20 relative">
                    <Plane className="w-4 h-4 text-[#D8B779] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#0D2038] px-0.5" />
                  </div>
                  <span className="text-xs text-[#142E4C]/60 dark:text-white/55 mt-1.5">
                    {flight.stops === 0 ? 'Non-stop' : `1 stop in ${flight.stopCity}`}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-mono text-3xl tabular-nums">{flight.arrivalTime}</p>
                  <p className="text-xs font-mono text-[#142E4C]/65 dark:text-white/60 mt-1">{flight.toCode} · Arrival</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Luggage className="w-4 h-4 text-[#D8B779] shrink-0" />
                  <div>
                    <p className="font-semibold">Checked baggage</p>
                    <p className="text-[#142E4C]/70 dark:text-white/65">{flight.baggage}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Luggage className="w-4 h-4 text-[#51C9E8] shrink-0" />
                  <div>
                    <p className="font-semibold">Carry-on allowance</p>
                    <p className="text-[#142E4C]/70 dark:text-white/65">{flight.cabinBaggage}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold mb-3">Select cabin class (indicative)</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['Economy', 'Premium Economy', 'Business', 'First'] as TravelClass[]).map((cls) => {
                    const price = Math.round(flight.basePriceUSD * (CLASS_MULTIPLIER[cls] ?? 1));
                    const active = selectedClass === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setSelectedClass(cls)}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          active
                            ? 'border-[#D8B779] bg-[#D8B779]/10'
                            : 'border-[#142E4C]/12 dark:border-white/12 hover:border-[#51C9E8]'
                        }`}
                      >
                        <p className="text-xs font-medium">{cls}</p>
                        <p className="font-mono text-xs tabular-nums text-[#142E4C]/70 dark:text-white/70 mt-1">
                          {formatCurrency(price, currency)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 space-y-4">
            <h2 className="font-display text-2xl font-medium">Save demo itinerary request</h2>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Trip Type</label>
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value as 'round-trip' | 'one-way')}
                  className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
                >
                  <option value="round-trip">Round Trip</option>
                  <option value="one-way">One Way</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Passengers</label>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="text-xs">
              <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Lead traveler name</label>
              <input
                type="text"
                value={travelerName}
                onChange={(e) => setTravelerName(e.target.value)}
                placeholder="Full name"
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
              />
            </div>

            <div className="text-xs">
              <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Contact email</label>
              <input
                type="email"
                value={travelerEmail}
                onChange={(e) => setTravelerEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
              />
            </div>

            <div className="text-xs">
              <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Preferences (optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Seat preference, meal notes, flexible dates..."
                className="w-full p-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
              />
            </div>

            {error && <p className="text-xs text-rose-500">{error}</p>}

            <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-sm">
              <span className="text-[#142E4C]/70 dark:text-white/70">Estimated total (sample)</span>
              <span className="font-mono text-xl font-semibold tabular-nums">
                {formatCurrency(totalEstimate, currency)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
            >
              Save Demo Booking Request
            </button>
            <p className="text-[11px] text-center text-[#142E4C]/55 dark:text-white/50">
              No credit card required · Stored locally in demo mode
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
