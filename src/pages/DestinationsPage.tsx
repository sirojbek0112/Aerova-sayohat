import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Search } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { DestinationArt } from '../components/DestinationArt';
import { TiltCard } from '../components/MotionPrimitives';
import { Region } from '../types';
import { formatCurrency } from '../data/seedData';

const REGIONS: Array<'All' | Region> = ['All', 'Europe', 'Middle East', 'Asia', 'Indian Ocean', 'Americas'];

export function DestinationsPage() {
  const { destinations, isWishlisted, toggleWishlist, currentUser, t } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';
  const [region, setRegion] = useState<'All' | Region>('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'name'>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      if (region !== 'All' && d.region !== region) return false;
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.country.toLowerCase().includes(q) &&
        !d.tagline.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.startingFlightUSD - b.startingFlightUSD);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [destinations, region, query, sortBy]);

  return (
    <div className="pt-28 pb-24 max-w-[1360px] mx-auto px-5 sm:px-8">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
          {t.pages.destinationsKicker}
        </p>
        <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
          {t.pages.destinationsTitle}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#142E4C]/70 dark:text-white/65">
          {t.pages.destinationsSubtitle}
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#142E4C]/10 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038]">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                region === r
                  ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white'
                  : 'text-[#142E4C]/70 dark:text-white/65 hover:text-[#071426] dark:hover:text-white'
              }`}
            >
              {r === 'All' ? t.pages.allRegions : r}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#142E4C]/45 dark:text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.pages.searchCityPlaceholder}
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] text-sm focus:border-[#51C9E8] focus:outline-none"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'name')}
            aria-label="Sort destinations"
            className="h-10 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] text-xs focus:border-[#51C9E8] focus:outline-none"
          >
            <option value="featured">{t.pages.featuredFirst}</option>
            <option value="price-asc">{t.pages.lowestFlight}</option>
            <option value="name">{t.pages.alphabetical}</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-xl border border-[#142E4C]/10 dark:border-white/10">
          <p className="text-base font-medium mb-2">No destinations match your search.</p>
          <button
            type="button"
            onClick={() => {
              setRegion('All');
              setQuery('');
            }}
            className="text-xs font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dest) => {
            const saved = isWishlisted(dest.id);
            return (
              <TiltCard key={dest.id}>
                <div className="group h-full rounded-xl overflow-hidden border border-[#142E4C]/12 dark:border-white/10 bg-white dark:bg-[#0D2038] flex flex-col">
                  <div className="relative h-60">
                    <DestinationArt
                      imageUrl={dest.imageUrl}
                      posterTheme={dest.posterTheme}
                      alt={`${dest.name}, ${dest.country}`}
                      className="w-full h-full"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        toggleWishlist({
                          kind: 'destination',
                          refId: dest.id,
                          title: dest.name,
                          subtitle: `${dest.region} · ${dest.bestSeason}`,
                          route: `/destinations/${dest.slug}`,
                          priceHintUSD: dest.startingFlightUSD,
                          posterTheme: dest.posterTheme,
                          imageUrl: dest.imageUrl,
                        })
                      }
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#071426]/65 text-white hover:text-[#D8B779] flex items-center justify-center transition-colors"
                      aria-label={saved ? `Remove ${dest.name} from wishlist` : `Save ${dest.name} to wishlist`}
                    >
                      {saved ? <BookmarkCheck className="w-4 h-4 text-[#D8B779]" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <Link to={`/destinations/${dest.slug}`} className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#142E4C]/60 dark:text-white/55 mb-1.5">
                        {dest.country} · {dest.region} · {dest.airportCode}
                      </p>
                      <h2 className="font-display text-3xl font-medium group-hover:text-[#8E6A26] dark:group-hover:text-[#D8B779] transition-colors">
                        {dest.name}
                      </h2>
                      <p className="mt-2 text-sm text-[#142E4C]/70 dark:text-white/65 line-clamp-2">
                        {dest.tagline}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#142E4C]/10 dark:border-white/10 flex items-center justify-between text-xs">
                      <span className="text-[#142E4C]/60 dark:text-white/55">{dest.bestSeason.split(',')[0]}</span>
                      <span className="font-mono tabular-nums font-medium">
                        From {formatCurrency(dest.startingFlightUSD, currency)}
                      </span>
                    </div>
                  </Link>
                </div>
              </TiltCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
