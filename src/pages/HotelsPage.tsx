import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Search, Star } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { DestinationArt } from '../components/DestinationArt';
import { formatCurrency } from '../data/seedData';

export function HotelsPage() {
  const [params] = useSearchParams();
  const { hotels, currentUser, isWishlisted, toggleWishlist, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const [query, setQuery] = useState(params.get('city') ?? '');
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1400);
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc'>('rating');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = hotels.filter((h) => {
      if (q && !h.name.toLowerCase().includes(q) && !h.city.toLowerCase().includes(q) && !h.country.toLowerCase().includes(q)) return false;
      if (h.rating < minRating) return false;
      if (h.pricePerNightUSD > maxPrice) return false;
      return true;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.pricePerNightUSD - b.pricePerNightUSD);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.pricePerNightUSD - a.pricePerNightUSD);
    return [...list].sort((a, b) => b.rating - a.rating);
  }, [hotels, query, minRating, maxPrice, sortBy]);

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            {t.pages.hotelsKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.hotelsTitle}
          </h1>
        </div>
        <p className="text-xs text-[#142E4C]/65 dark:text-white/60 max-w-sm">
          {t.pages.hotelsDemo}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] mb-10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#142E4C]/45 dark:text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.pages.hotelsPlaceholder}
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#142E4C]/65 dark:text-white/65">Min rating</span>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="h-9 px-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
            >
              <option value={0}>Any</option>
              <option value={4.5}>4.5+</option>
              <option value={4.8}>4.8+</option>
              <option value={4.9}>4.9+</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#142E4C]/65 dark:text-white/65">Max / night:</span>
            <span className="font-mono tabular-nums">{formatCurrency(maxPrice, currency)}</span>
            <input
              type="range"
              min={300}
              max={1500}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-28 accent-[#D8B779]"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'rating' | 'price-asc' | 'price-desc')}
            className="h-9 px-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]"
          >
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((h) => {
          const saved = isWishlisted(h.id);
          return (
            <div
              key={h.id}
              className="group rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] flex flex-col"
            >
              <div className="relative h-56">
                <DestinationArt imageUrl={h.imageUrl} posterTheme={h.posterTheme} alt={h.name} className="w-full h-full" />
                <button
                  type="button"
                  onClick={() =>
                    toggleWishlist({
                      kind: 'hotel',
                      refId: h.id,
                      title: h.name,
                      subtitle: `${h.city}, ${h.country}`,
                      route: `/hotels/${h.id}`,
                      priceHintUSD: h.pricePerNightUSD,
                      posterTheme: h.posterTheme,
                      imageUrl: h.imageUrl,
                    })
                  }
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#071426]/65 text-white hover:text-[#D8B779] flex items-center justify-center"
                  aria-label={saved ? 'Remove from wishlist' : 'Save hotel'}
                >
                  {saved ? <BookmarkCheck className="w-4 h-4 text-[#D8B779]" /> : <Bookmark className="w-4 h-4" />}
                </button>
              </div>
              <Link to={`/hotels/${h.id}`} className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#142E4C]/60 dark:text-white/55 mb-1.5">
                    <span>{h.city} · {h.neighborhood}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#8E6A26] dark:text-[#D8B779]">
                      <Star className="w-3 h-3 fill-current" />
                      {h.rating.toFixed(1)}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium group-hover:text-[#8E6A26] dark:group-hover:text-[#D8B779] transition-colors">
                    {h.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#142E4C]/70 dark:text-white/65 line-clamp-2">{h.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#142E4C]/60 dark:text-white/55">{h.amenities.slice(0, 2).join(' · ')}</span>
                  <span className="font-mono tabular-nums font-semibold">
                    {formatCurrency(h.pricePerNightUSD, currency)}/nt
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
