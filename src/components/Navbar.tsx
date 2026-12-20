import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage, type WeddingLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand } from '../data/sanskritData';

const NAV_KEYS = [
  { id: 'home', key: 'home' },
  { id: 'our-story', key: 'ourStory' },
  { id: 'events', key: 'events' },
  { id: 'invitation', key: 'invitation' },
  { id: 'venues', key: 'venues' },
  { id: 'gallery', key: 'gallery' },
  { id: 'rsvp', key: 'rsvp' },
] as const;

const LANG_OPTIONS: { code: WeddingLanguage; label: string }[] = [
  { code: 'gu', label: 'ગુજ' },
  { code: 'en', label: 'EN' },
  { code: 'sa', label: 'संस्कृतम्' },
];

export const Navbar: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const t = uiText[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const checkScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkScrolled);
    };
    checkScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    NAV_KEYS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9EF]/95 backdrop-blur-md border-b border-[#C5A46D]/35 shadow-sm py-3'
          : 'bg-gradient-to-b from-[#173B43]/85 via-[#173B43]/45 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Monogram Crest */}
        <button
          onClick={() => navigateTo('home')}
          type="button"
          className="flex items-center gap-3 cursor-pointer group text-left"
        >
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold border transition-transform group-hover:scale-105 ${
              lang === 'sa' ? 'text-[11px] font-sa-serif' : 'text-sm'
            } ${
              scrolled
                ? 'bg-[#641E32] text-[#E5D2A4] border-[#C5A46D]'
                : 'bg-[#173B43]/90 text-[#E5D2A4] border-[#C5A46D]/80'
            }`}
          >
            {lang === 'sa' ? sanskritBrand.monogram : 'P&V'}
          </span>
          <div className="hidden sm:block leading-tight">
            <span
              className={`block font-display text-xs tracking-[0.22em] font-bold uppercase ${
                scrolled ? 'text-[#641E32]' : 'text-[#FFF9EF]'
              }`}
            >
              {lang === 'sa' ? sanskritBrand.coupleTitle : 'Parth Weds Vidhi'}
            </span>
            <span
              className={`block text-[11px] ${lang === 'sa' ? 'font-sa-serif' : 'font-gu-serif'} ${
                scrolled ? 'text-[#49302D]' : 'text-[#E5D2A4]'
              }`}
            >
              {t.dateSubtitle}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_KEYS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`relative py-1 font-display text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                  scrolled
                    ? isActive
                      ? 'text-[#641E32]'
                      : 'text-[#49302D] hover:text-[#641E32]'
                    : isActive
                    ? 'text-[#E5D2A4]'
                    : 'text-[#FFF9EF]/90 hover:text-[#E5D2A4]'
                }`}
              >
                {t[item.key]}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Language Switcher + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center rounded-full p-0.5 border ${
              scrolled
                ? 'bg-[#F7EEDF] border-[#C5A46D]/70'
                : 'bg-[#102A30]/80 border-[#C5A46D]/60'
            }`}
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#641E32] text-[#E5D2A4] shadow-xs'
                    : scrolled
                    ? 'text-[#49302D] hover:text-[#641E32]'
                    : 'text-[#FFF9EF]/85 hover:text-[#E5D2A4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2.5 rounded-full border transition-colors cursor-pointer ${
              scrolled
                ? 'bg-[#FFF9EF] border-[#C5A46D] text-[#641E32]'
                : 'bg-[#173B43]/85 border-[#C5A46D]/70 text-[#E5D2A4]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF9EF]/98 backdrop-blur-xl border-b border-[#C5A46D]/45 shadow-xl px-6 py-5">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_KEYS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`py-3 text-left font-display text-xs tracking-[0.22em] uppercase border-b border-[#E8DCC8] last:border-none flex items-center justify-between cursor-pointer ${
                  activeId === item.id ? 'text-[#641E32] font-bold' : 'text-[#49302D]'
                }`}
              >
                <span>{t[item.key]}</span>
                <span className="text-[#C5A46D] text-xs">✦</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
