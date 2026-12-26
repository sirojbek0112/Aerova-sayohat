import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { DestinationArt } from '../components/DestinationArt';
import { formatCurrency } from '../data/seedData';

export function WishlistPage() {
  const { wishlist, toggleWishlist, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  return (
    <div className="pt-28 pb-24 max-w-[1260px] mx-auto px-5 sm:px-8">
      <div className="mb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
          {t.pages.wishlistKicker}
        </p>
        <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
          {t.pages.wishlistTitle}
        </h1>
        <p className="mt-3 text-sm text-[#142E4C]/70 dark:text-white/65">
          Keep destinations, hotels, flights, and tour ideas together while planning your next departure.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="p-16 text-center rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] space-y-3">
          <p className="text-base font-medium">Your wishlist is empty.</p>
          <p className="text-xs text-[#142E4C]/60 dark:text-white/55">
            Save any destination, hotel, flight, or tour package to revisit it here.
          </p>
          <Link to="/destinations" className="inline-block mt-2 px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold">
            Explore Destinations
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] flex flex-col"
            >
              <DestinationArt imageUrl={item.imageUrl} posterTheme={item.posterTheme} alt={item.title} className="h-48 w-full" />
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono uppercase text-[#0E7C9B] dark:text-[#51C9E8] mb-1">
                    {item.kind} · Saved {item.savedAt}
                  </p>
                  <h2 className="font-display text-2xl font-medium">{item.title}</h2>
                  <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mt-1">{item.subtitle}</p>
                </div>
                <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-xs">
                  <Link to={item.route} className="inline-flex items-center gap-1 font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
                    Open {item.priceHintUSD ? `· ${formatCurrency(item.priceHintUSD, currency)}` : ''}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="text-[#142E4C]/45 dark:text-white/45 hover:text-rose-500"
                    aria-label={`Remove ${item.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
