import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Calendar, Clock, Coins, Languages, MapPin } from 'lucide-react';
import { useAerova } from '../context/AerovaContext';
import { FLIGHTS, VISA_REQUIREMENTS, formatCurrency, formatDuration } from '../data/seedData';
import { DestinationArt } from '../components/DestinationArt';

export function DestinationDetailPage() {
  const { slug } = useParams();
  const { destinations, hotels, packages, isWishlisted, toggleWishlist, currentUser } = useAerova();
  const currency = currentUser?.preferredCurrency ?? 'USD';

  const dest = destinations.find((d) => d.slug === slug);

  if (!dest) {
    return (
      <div className="pt-32 pb-24 max-w-2xl mx-auto px-5 text-center">
        <h1 className="font-display text-4xl mb-4">Destination not found</h1>
        <Link to="/destinations" className="text-sm text-[#0E7C9B] dark:text-[#51C9E8] hover:underline">
          Return to all destinations
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(dest.id);
  const relatedFlights = FLIGHTS.filter((f) => f.destinationSlug === dest.slug);
  const relatedHotels = hotels.filter((h) => h.destinationSlug === dest.slug);
  const relatedPackages = packages.filter((p) => p.destinationSlug === dest.slug);
  const visa = VISA_REQUIREMENTS.find((v) => v.destinationSlug === dest.slug);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[68vh] min-h-[460px] bg-[#071426] text-white flex flex-col justify-end overflow-hidden">
        <DestinationArt
          imageUrl={dest.imageUrl}
          posterTheme={dest.posterTheme}
          alt={`${dest.name}, ${dest.country}`}
          priority
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/45 to-[#071426]/30" />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pb-12 pt-28">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All destinations
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#D8B779] mb-2">
                {dest.country} · {dest.region} · {dest.airportCode}
              </p>
              <h1 className="font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-none font-medium">
                {dest.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl">
                {dest.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/25 bg-white/10 text-xs font-medium hover:bg-white/20 transition-colors"
              >
                {saved ? <BookmarkCheck className="w-4 h-4 text-[#D8B779]" /> : <Bookmark className="w-4 h-4" />}
                {saved ? 'Saved' : 'Save'}
              </button>
              <Link
                to={`/flights?to=${dest.airportCode}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold hover:bg-[#e3c68d] transition-colors"
              >
                Find Flights
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 space-y-20">
        {/* Quick Essential Facts */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-[#142E4C]/10 dark:border-white/10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-[#142E4C]/60 dark:text-white/55">
              <Calendar className="w-3.5 h-3.5 text-[#D8B779]" />
              Best Season
            </div>
            <p className="text-sm font-medium">{dest.bestSeason}</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-[#142E4C]/60 dark:text-white/55">
              <Coins className="w-3.5 h-3.5 text-[#D8B779]" />
              Local Currency
            </div>
            <p className="text-sm font-medium">{dest.currency}</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-[#142E4C]/60 dark:text-white/55">
              <Languages className="w-3.5 h-3.5 text-[#D8B779]" />
              Language
            </div>
            <p className="text-sm font-medium">{dest.language}</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-[#142E4C]/60 dark:text-white/55">
              <Clock className="w-3.5 h-3.5 text-[#D8B779]" />
              Time Zone & Daily Guide
            </div>
            <p className="text-sm font-medium font-mono tabular-nums">
              {dest.timeZone} · ~{formatCurrency(dest.avgDailyBudgetUSD, currency)}/day
            </p>
          </div>
        </section>

        {/* Overview, Attractions & Recommendations */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl font-medium mb-4">Overview</h2>
              <p className="text-base leading-relaxed text-[#142E4C]/80 dark:text-white/75 max-w-2xl">
                {dest.description}
              </p>
              <p className="mt-4 text-sm text-[#142E4C]/65 dark:text-white/60">
                Climate note: {dest.climateSummary}
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-medium mb-5">Popular attractions</h2>
              <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10 border-y border-[#142E4C]/10 dark:border-white/10">
                {dest.attractions.map((attr) => (
                  <div key={attr.name} className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-sm sm:text-base">{attr.name}</p>
                      <p className="text-xs text-[#142E4C]/60 dark:text-white/55 mt-0.5">{attr.category}</p>
                    </div>
                    <span className="text-xs font-mono text-[#142E4C]/70 dark:text-white/65 shrink-0">
                      {attr.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]">
              <h3 className="font-display text-2xl font-medium mb-4">Travel recommendations</h3>
              <ul className="space-y-3 text-sm leading-relaxed text-[#142E4C]/80 dark:text-white/75">
                {dest.recommendations.map((tip, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-xs text-[#8E6A26] dark:text-[#D8B779] pt-0.5">
                      0{i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {visa && (
              <div className="p-6 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-2xl font-medium">Entry snapshot</h3>
                  <span className="text-xs font-mono text-[#0E7C9B] dark:text-[#51C9E8]">
                    {visa.visaPolicy}
                  </span>
                </div>
                <p className="text-xs text-[#142E4C]/70 dark:text-white/65 leading-relaxed mb-4">
                  Max indicative stay {visa.maxStayDays} days. {visa.validityNote}.
                </p>
                <Link
                  to={`/visa?dest=${dest.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E7C9B] dark:text-[#51C9E8] hover:underline"
                >
                  Open full visa checklist
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <Link
              to={`/planner?dest=${dest.slug}`}
              className="flex items-center justify-between p-5 rounded-xl bg-[#142E4C] text-white hover:bg-[#19385c] transition-colors"
            >
              <div>
                <p className="font-medium text-sm">Build a {dest.name} trip plan</p>
                <p className="text-xs text-white/70 mt-0.5">Add days, hotels, and budget notes</p>
              </div>
              <MapPin className="w-5 h-5 text-[#D8B779]" />
            </Link>
          </div>
        </section>

        {/* Related Flights */}
        {relatedFlights.length > 0 && (
          <section>
            <h2 className="font-display text-3xl font-medium mb-6">Sample flights to {dest.name}</h2>
            <div className="space-y-3">
              {relatedFlights.map((flt) => (
                <Link
                  key={flt.id}
                  to={`/flights/${flt.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#142E4C]/60 dark:text-white/55">
                      {flt.airline} · {flt.flightNumber} · {flt.stops === 0 ? 'Non-stop' : `1 stop (${flt.stopCity})`}
                    </p>
                    <p className="text-base font-medium mt-1 font-mono tabular-nums">
                      {flt.fromCode} {flt.departureTime} → {flt.toCode} {flt.arrivalTime} · {formatDuration(flt.durationMinutes)}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono tabular-nums font-semibold">
                      {formatCurrency(flt.basePriceUSD, currency)}
                    </p>
                    <p className="text-xs text-[#0E7C9B] dark:text-[#51C9E8]">Sample Economy fare</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Hotels & Packages */}
        {(relatedHotels.length > 0 || relatedPackages.length > 0) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedHotels.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-medium mb-5">Recommended stays</h2>
                <div className="space-y-4">
                  {relatedHotels.map((h) => (
                    <Link
                      key={h.id}
                      to={`/hotels/${h.id}`}
                      className="flex gap-4 p-4 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors"
                    >
                      <DestinationArt imageUrl={h.imageUrl} posterTheme={h.posterTheme} alt={h.name} className="w-28 h-24 rounded-lg shrink-0" />
                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#142E4C]/60 dark:text-white/55">{h.neighborhood}</p>
                          <h3 className="font-display text-xl font-medium">{h.name}</h3>
                        </div>
                        <p className="text-xs font-mono tabular-nums">
                          {formatCurrency(h.pricePerNightUSD, currency)} / night (sample)
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedPackages.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-medium mb-5">Curated tours</h2>
                <div className="space-y-4">
                  {relatedPackages.map((p) => (
                    <Link
                      key={p.id}
                      to={`/packages?highlight=${p.id}`}
                      className="flex gap-4 p-4 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] hover:border-[#D8B779] transition-colors"
                    >
                      <DestinationArt imageUrl={p.imageUrl} posterTheme={p.posterTheme} alt={p.name} className="w-28 h-24 rounded-lg shrink-0" />
                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#142E4C]/60 dark:text-white/55">{p.durationDays} days · {p.style}</p>
                          <h3 className="font-display text-xl font-medium">{p.name}</h3>
                        </div>
                        <p className="text-xs font-mono tabular-nums">
                          From {formatCurrency(p.priceUSD, currency)} (sample)
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
