import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { FAQ_ITEMS, HERO_IMAGE } from '../data/seedData';
import { FAQItem } from '../types';
import { useAerova } from '../context/AerovaContext';

export function AboutPage() {
  const { t } = useAerova();
  return (
    <div className="pt-28 pb-24 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779]">
            {t.pages.aboutKicker}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,4.8vw,4rem)] leading-tight font-medium">
            {t.pages.aboutTitle}
          </h1>
          <p className="text-base leading-relaxed text-[#142E4C]/75 dark:text-white/75">
            AEROVA was designed to unify global discovery, flight comparison, curated stays, and itinerary planning inside a calm, editorial digital environment. Rather than crowding travelers with blinking banners or dark patterns, we prioritize visual clarity, spatial storytelling, and transparent pricing context.
          </p>
          <div className="flex gap-3 pt-2">
            <Link to="/destinations" className="px-6 py-2.5 rounded-lg bg-[#D8B779] text-[#071426] text-xs font-semibold">
              Explore Destinations
            </Link>
            <Link to="/contact" className="px-6 py-2.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs font-medium">
              Contact Desk
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-xl overflow-hidden h-80 sm:h-96 border border-[#142E4C]/12 dark:border-white/12">
          <img src={HERO_IMAGE} alt="AEROVA horizon philosophy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#142E4C]/10 dark:border-white/10">
        {[
          ['01. Transparent Architecture', 'Demo schedules, sample rates, and local workflows are always explicitly labeled so travelers know what is live and what is illustrative.'],
          ['02. Production Extensibility', 'Modular React, TypeScript, and Express-ready service boundaries allow seamless integration with GDS/NDC flight feeds, hospitality APIs, and live payments.'],
          ['03. Crafted for Motion & Calm', 'Three.js spatial exploration, smooth scroll rhythm, and dual dark/light theming respect reduced-motion preferences across desktop and mobile.'],
        ].map(([title, body]) => (
          <div key={title} className="space-y-2.5">
            <h2 className="font-display text-2xl font-medium">{title}</h2>
            <p className="text-sm leading-relaxed text-[#142E4C]/70 dark:text-white/65">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export function ContactPage() {
  const { t } = useAerova();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Itinerary Planning');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please include your name, a valid email address, and a brief message (10+ characters).');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-28 pb-24 max-w-[1160px] mx-auto px-5 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779]">
            {t.pages.contactKicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
            {t.pages.contactTitle}
          </h1>
          <p className="text-sm leading-relaxed text-[#142E4C]/75 dark:text-white/70">
            Questions about sample itineraries, API integration architecture, or multi-city trip planning? Send a note below to preview our validated concierge inquiry flow.
          </p>
          <div className="space-y-4 pt-4 border-t border-[#142E4C]/10 dark:border-white/10 text-sm">
            <div>
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50">Regional Desks (Illustrative)</p>
              <p className="mt-1">Zurich · Istanbul · Dubai · Tokyo · New York</p>
            </div>
            <div>
              <p className="text-xs text-[#142E4C]/55 dark:text-white/50">Inquiry Email</p>
              <p className="mt-1 font-mono text-xs">concierge@aerova.travel</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#51C9E8] mx-auto" />
              <h2 className="font-display text-3xl font-medium">Message recorded (demo)</h2>
              <p className="text-sm text-[#142E4C]/70 dark:text-white/65 max-w-md mx-auto">
                Thank you, {name}. This demonstration form validated your message locally without sending an external email.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-5 py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 text-xs"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-[#142E4C]/75 dark:text-white/75">Full name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
                </div>
                <div>
                  <label className="block mb-1.5 text-[#142E4C]/75 dark:text-white/75">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
                </div>
              </div>
              <div>
                <label className="block mb-1.5 text-[#142E4C]/75 dark:text-white/75">Topic</label>
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm">
                  {['Itinerary Planning', 'Flights & Cabins', 'Hotels & Villas', 'Visa Orientation', 'Platform & API Setup'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 text-[#142E4C]/75 dark:text-white/75">Message</label>
                <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your journey or question..." className="w-full p-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
              </div>
              {error && <p className="text-rose-500">{error}</p>}
              <button type="submit" className="w-full py-3 rounded-lg bg-[#D8B779] text-[#071426] font-semibold hover:bg-[#e3c68d] transition-colors">
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const { t } = useAerova();
  const [category, setCategory] = useState<'All' | FAQItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const categories: Array<'All' | FAQItem['category']> = ['All', 'Bookings', 'Flights', 'Hotels & Tours', 'Visas', 'Account & Demo Mode'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q && !item.question.toLowerCase().includes(q) && !item.answer.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, query]);

  return (
    <div className="pt-28 pb-24 max-w-[960px] mx-auto px-5 sm:px-8">
      <div className="mb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
          {t.pages.faqKicker}
        </p>
        <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-tight font-medium">
          {t.pages.faqTitle}
        </h1>
      </div>

      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search className="w-4 h-4 text-[#142E4C]/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-white dark:bg-[#0D2038] text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EAEFF5] dark:bg-[#0D2038] w-fit text-xs">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap ${
                category === c ? 'bg-white dark:bg-[#142E4C] text-[#071426] dark:text-white' : 'text-[#142E4C]/70 dark:text-white/65'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#142E4C]/10 dark:divide-white/10 border-y border-[#142E4C]/10 dark:border-white/10">
        {filtered.map((item) => {
          const open = openId === item.id;
          return (
            <div key={item.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                className="w-full flex items-start justify-between gap-4 text-left"
              >
                <div>
                  <p className="text-[11px] font-mono text-[#0E7C9B] dark:text-[#51C9E8] mb-1">{item.category}</p>
                  <p className="font-medium text-base">{item.question}</p>
                </div>
                {open ? <ChevronUp className="w-4 h-4 shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 shrink-0 mt-1" />}
              </button>
              {open && (
                <p className="mt-3 text-sm leading-relaxed text-[#142E4C]/75 dark:text-white/70 pr-6">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
