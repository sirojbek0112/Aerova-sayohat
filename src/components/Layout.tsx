import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAerova } from '../context/AerovaContext';
import { LANGUAGE_META, Language } from '../i18n/translations';

const LANG_OPTIONS: Language[] = ['uz', 'en', 'de'];

export function LanguageSwitcher({
  overHero = false,
  compact = false,
}: {
  overHero?: boolean;
  compact?: boolean;
}) {
  const { language, setLanguage } = useAerova();

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg p-0.5 border ${
        overHero
          ? 'border-white/20 bg-white/10 text-white'
          : 'border-[#142E4C]/12 dark:border-white/12 bg-[#F0F4F8] dark:bg-[#0D2038] text-[#071426] dark:text-white'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      {LANG_OPTIONS.map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            title={LANGUAGE_META[code].label}
            className={`${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
            } rounded-md font-mono font-medium transition-colors whitespace-nowrap shrink-0 ${
              active
                ? overHero
                  ? 'bg-[#D8B779] text-[#071426]'
                  : 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-[#D8B779]'
                : overHero
                ? 'text-white/75 hover:text-white'
                : 'text-[#142E4C]/65 dark:text-white/60 hover:text-[#071426] dark:hover:text-white'
            }`}
          >
            {LANGUAGE_META[code].code}
          </button>
        );
      })}
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme, currentUser, toasts, dismissToast, t } = useAerova();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';

  const primaryNav = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.flights, to: '/flights' },
    { label: t.nav.destinations, to: '/destinations' },
    { label: t.nav.hotels, to: '/hotels' },
    { label: t.nav.packages, to: '/packages' },
    { label: t.nav.worldMap, to: '/map' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#071426] dark:bg-[#071426] dark:text-white transition-colors duration-300">
      {/* Top Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          overHero
            ? 'bg-gradient-to-b from-[#071426]/80 to-transparent text-white border-b border-transparent'
            : 'bg-white/95 dark:bg-[#071426]/95 backdrop-blur-md text-[#071426] dark:text-white border-b border-[#142E4C]/10 dark:border-white/10'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-[0.26em] whitespace-nowrap shrink-0"
          >
            AEROVA
          </Link>

          {/* Zone 2: Single-line nav links including Bosh sahifa / Home */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium"
            aria-label="Primary navigation"
          >
            {primaryNav.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? overHero
                        ? 'text-[#D8B779]'
                        : 'text-[#8E6A26] dark:text-[#D8B779]'
                      : overHero
                      ? 'text-white/85 hover:text-white'
                      : 'text-[#142E4C]/80 dark:text-white/75 hover:text-[#071426] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-px ${
                        overHero ? 'bg-[#D8B779]' : 'bg-[#8E6A26] dark:bg-[#D8B779]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + Primary action + mobile menu */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden sm:flex">
              <LanguageSwitcher overHero={overHero} compact />
            </div>
            <Link
              to={currentUser ? '/profile' : '/flights'}
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#D8B779] text-[#071426] hover:bg-[#e3c68d] transition-colors whitespace-nowrap shrink-0"
            >
              {currentUser ? t.nav.account : t.nav.bookJourney}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-current/20"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-white dark:bg-[#071426] border-t border-[#142E4C]/10 dark:border-white/10 p-6 lg:hidden"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#142E4C]/55 dark:text-white/50">
                  {t.pages.languageLabel}
                </span>
                <LanguageSwitcher />
              </div>

              <div>
                <p className="text-xs font-medium text-[#142E4C]/55 dark:text-white/50 mb-3">
                  {t.nav.exploreGroup}
                </p>
                <div className="grid grid-cols-1 divide-y divide-[#142E4C]/10 dark:divide-white/10">
                  {[
                    [t.nav.home, '/'],
                    [t.nav.flights, '/flights'],
                    [t.nav.destinations, '/destinations'],
                    [t.nav.hotels, '/hotels'],
                    [t.nav.packages, '/packages'],
                    [t.nav.worldMap, '/map'],
                    [t.nav.planner, '/planner'],
                    [t.nav.visa, '/visa'],
                  ].map(([label, to]) => (
                    <Link key={to} to={to} className="py-3 text-base font-medium">
                      {label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#142E4C]/55 dark:text-white/50 mb-3">
                  {t.nav.accountGroup}
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    [t.nav.bookings, '/bookings'],
                    [t.nav.wishlist, '/wishlist'],
                    [t.nav.profile, '/profile'],
                    [t.nav.admin, '/admin'],
                    [t.nav.login, '/login'],
                    [t.nav.register, '/register'],
                    [t.nav.about, '/about'],
                    [t.nav.contact, '/contact'],
                    [t.nav.faq, '/faq'],
                  ].map(([label, to]) => (
                    <Link
                      key={to}
                      to={to}
                      className="py-2 text-[#142E4C]/80 dark:text-white/80 hover:text-[#D8B779]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-sm font-medium"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-[#D8B779]" /> : <Moon className="w-4 h-4" />}
                {theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer linking all 20 pages + Language & Theme controls */}
      <footer className="border-t border-[#142E4C]/10 dark:border-white/10 bg-white dark:bg-[#050E1B] text-[#071426] dark:text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#142E4C]/10 dark:border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block font-display text-3xl font-semibold tracking-[0.24em]">
                AEROVA
              </Link>
              <p className="text-sm leading-relaxed text-[#142E4C]/70 dark:text-white/65 max-w-sm">
                {t.footer.tagline}
              </p>
              <p className="text-xs leading-relaxed text-[#142E4C]/55 dark:text-white/50 max-w-sm">
                {t.footer.demoNote}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs font-medium hover:border-[#D8B779] transition-colors"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-[#D8B779]" />
                      {t.footer.lightMode}
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-[#142E4C]" />
                      {t.footer.darkMode}
                    </>
                  )}
                </button>
                <LanguageSwitcher />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-[#071426] dark:text-white">{t.footer.discover}</p>
              <ul className="space-y-2.5 text-[#142E4C]/70 dark:text-white/65">
                <li><Link to="/" className="hover:text-[#D8B779] transition-colors">{t.nav.home}</Link></li>
                <li><Link to="/destinations" className="hover:text-[#D8B779] transition-colors">{t.nav.destinations}</Link></li>
                <li><Link to="/map" className="hover:text-[#D8B779] transition-colors">{t.nav.worldMap}</Link></li>
                <li><Link to="/packages" className="hover:text-[#D8B779] transition-colors">{t.nav.packages}</Link></li>
                <li><Link to="/visa" className="hover:text-[#D8B779] transition-colors">{t.nav.visa}</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-[#071426] dark:text-white">{t.footer.bookPlan}</p>
              <ul className="space-y-2.5 text-[#142E4C]/70 dark:text-white/65">
                <li><Link to="/flights" className="hover:text-[#D8B779] transition-colors">{t.nav.flights}</Link></li>
                <li><Link to="/hotels" className="hover:text-[#D8B779] transition-colors">{t.nav.hotels}</Link></li>
                <li><Link to="/planner" className="hover:text-[#D8B779] transition-colors">{t.nav.planner}</Link></li>
                <li><Link to="/bookings" className="hover:text-[#D8B779] transition-colors">{t.nav.bookings}</Link></li>
                <li><Link to="/wishlist" className="hover:text-[#D8B779] transition-colors">{t.nav.wishlist}</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-[#071426] dark:text-white">{t.footer.account}</p>
              <ul className="space-y-2.5 text-[#142E4C]/70 dark:text-white/65">
                <li><Link to="/profile" className="hover:text-[#D8B779] transition-colors">{t.nav.profile}</Link></li>
                <li><Link to="/login" className="hover:text-[#D8B779] transition-colors">{t.nav.login}</Link></li>
                <li><Link to="/register" className="hover:text-[#D8B779] transition-colors">{t.nav.register}</Link></li>
                <li><Link to="/admin" className="hover:text-[#D8B779] transition-colors">{t.nav.admin}</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-[#071426] dark:text-white">{t.footer.company}</p>
              <ul className="space-y-2.5 text-[#142E4C]/70 dark:text-white/65">
                <li><Link to="/about" className="hover:text-[#D8B779] transition-colors">{t.nav.about}</Link></li>
                <li><Link to="/contact" className="hover:text-[#D8B779] transition-colors">{t.nav.contact}</Link></li>
                <li><Link to="/faq" className="hover:text-[#D8B779] transition-colors">{t.nav.faq}</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#142E4C]/55 dark:text-white/50">
            <span>© {new Date().getFullYear()} {t.footer.rights}</span>
            <span>{t.footer.demoBadge}</span>
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-[#0D2038] text-white border border-white/15 shadow-xl text-xs"
            >
              <span>{toast.title}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-white/60 hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
