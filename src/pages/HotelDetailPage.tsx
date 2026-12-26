import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Star } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { DestinationArt } from '../components/DestinationArt';
import { formatCurrency } from '../data/seedData';

export function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hotels, currentUser, addBooking } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const hotel = hotels.find((h) => h.id === id);
  const [selectedRoomId, setSelectedRoomId] = useState(hotel?.rooms[0]?.id ?? '');
  const [checkIn, setCheckIn] = useState('2026-06-10');
  const [checkOut, setCheckOut] = useState('2026-06-14');
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState(currentUser?.name ?? '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email ?? '');
  const [error, setError] = useState('');
  const [doneRef, setDoneRef] = useState<string | null>(null);

  if (!hotel) {
    return (
      <div className="pt-32 pb-24 max-w-2xl mx-auto px-5 text-center">
        <h1 className="font-display text-4xl mb-4">Hotel not found</h1>
        <Link to="/hotels" className="text-sm text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
          Back to hotels
        </Link>
      </div>
    );
  }

  const room = hotel.rooms.find((r) => r.id === selectedRoomId) ?? hotel.rooms[0];
  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) || 1
  );
  const totalEstimate = (room?.pricePerNightUSD ?? hotel.pricePerNightUSD) * nights;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.includes('@')) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setError('');
    const created = addBooking({
      kind: 'hotel',
      title: hotel.name,
      subtitle: `${hotel.city}, ${hotel.country} · ${nights} night${nights === 1 ? '' : 's'}`,
      destinationSlug: hotel.destinationSlug,
      travelDate: checkIn,
      returnDate: checkOut,
      guests,
      cabinOrRoom: room?.name,
      estimatedPriceUSD: totalEstimate,
      status: 'Demo Request Pending',
      travelerName: guestName.trim(),
      travelerEmail: guestEmail.trim(),
    });
    setDoneRef(created.reference);
  };

  return (
    <div className="pt-28 pb-24 max-w-[1260px] mx-auto px-5 sm:px-8">
      <Link to="/hotels" className="inline-flex items-center gap-1.5 text-xs text-[#142E4C]/70 dark:text-white/65 hover:text-[#D8B779] mb-6">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to hotels
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          <DestinationArt imageUrl={hotel.imageUrl} posterTheme={hotel.posterTheme} alt={hotel.name} className="h-80 sm:h-96 w-full rounded-xl" />

          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#142E4C]/65 dark:text-white/60 mb-2">
              <span>{hotel.city}, {hotel.country} · {hotel.neighborhood}</span>
              <span className="inline-flex items-center gap-1 font-mono text-[#8E6A26] dark:text-[#D8B779]">
                <Star className="w-3.5 h-3.5 fill-current" />
                {hotel.rating.toFixed(1)} ({hotel.reviewCount} reviews)
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium">{hotel.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#142E4C]/80 dark:text-white/75">{hotel.description}</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium mb-4">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-[#142E4C]/80 dark:text-white/75">
              {hotel.amenities.map((a) => (
                <div key={a} className="py-2 border-b border-[#142E4C]/10 dark:border-white/10">
                  {a}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium mb-4">Available room types (sample)</h2>
            <div className="space-y-3">
              {hotel.rooms.map((r) => {
                const active = r.id === room?.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRoomId(r.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      active
                        ? 'border-[#D8B779] bg-[#D8B779]/8'
                        : 'border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]'
                    }`}
                  >
                    <div>
                      <h3 className="font-semibold text-base">{r.name}</h3>
                      <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mt-1">
                        {r.sizeSqm} m² · {r.bedType} · Up to {r.maxGuests} guests
                        {r.breakfastIncluded ? ' · Breakfast included' : ''}
                      </p>
                    </div>
                    <p className="font-mono tabular-nums font-semibold shrink-0">
                      {formatCurrency(r.pricePerNightUSD, currency)} / night
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6">
          {doneRef ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#51C9E8] mx-auto" />
              <h2 className="font-display text-3xl font-medium">Stay request saved</h2>
              <p className="text-xs text-[#142E4C]/70 dark:text-white/70">
                Demo reference <span className="font-mono font-semibold">{doneRef}</span> saved in My Bookings. No payment was processed.
              </p>
              <button
                type="button"
                onClick={() => navigate('/bookings')}
                className="px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold"
              >
                Open My Bookings
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="space-y-4">
              <h2 className="font-display text-2xl font-medium">Request stay (demo)</h2>
              <p className="text-xs text-[#142E4C]/65 dark:text-white/60">
                Check-in {hotel.checkIn} · Check-out {hotel.checkOut} · {room?.name}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Check-in</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Check-out</label>
                  <input
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] font-mono"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div className="text-xs">
                <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Full name</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
                />
              </div>

              <div className="text-xs">
                <label className="block mb-1 text-[#142E4C]/70 dark:text-white/70">Email</label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
                />
              </div>

              {error && <p className="text-xs text-rose-500">{error}</p>}

              <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 space-y-1">
                <div className="flex justify-between text-xs text-[#142E4C]/65 dark:text-white/60">
                  <span>{formatCurrency(room?.pricePerNightUSD ?? hotel.pricePerNightUSD, currency)} × {nights} nights</span>
                  <span>Taxes excluded</span>
                </div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-sm font-medium">Sample total</span>
                  <span className="font-mono text-2xl font-semibold tabular-nums">
                    {formatCurrency(totalEstimate, currency)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
              >
                Save Demo Stay Request
              </button>
              <p className="text-[11px] text-center text-[#142E4C]/55 dark:text-white/50">
                Sample rate only · No live booking or charge occurs
              </p>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
