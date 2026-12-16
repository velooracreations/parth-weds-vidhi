import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'our-story', label: 'OUR STORY' },
  { id: 'events', label: 'WEDDING EVENTS' },
  { id: 'invitation', label: 'INVITATION' },
  { id: 'venues', label: 'VENUES' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'rsvp', label: 'RSVP' },
];

export const Navbar: React.FC = () => {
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

    NAV_ITEMS.forEach((item) => {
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
            className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm border transition-transform group-hover:scale-105 ${
              scrolled
                ? 'bg-[#641E32] text-[#E5D2A4] border-[#C5A46D]'
                : 'bg-[#173B43]/90 text-[#E5D2A4] border-[#C5A46D]/80'
            }`}
          >
            P&amp;V
          </span>
          <div className="hidden sm:block leading-tight">
            <span
              className={`block font-display text-xs tracking-[0.22em] font-bold uppercase ${
                scrolled ? 'text-[#641E32]' : 'text-[#FFF9EF]'
              }`}
            >
              Parth Weds Vidhi
            </span>
            <span
              className={`block font-gu-serif text-[11px] ${
                scrolled ? 'text-[#49302D]' : 'text-[#E5D2A4]'
              }`}
            >
              ૨૮ જાન્યુઆરી ૨૦૨૭
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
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
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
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

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF9EF]/98 backdrop-blur-xl border-b border-[#C5A46D]/45 shadow-xl px-6 py-5">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`py-3 text-left font-display text-xs tracking-[0.22em] uppercase border-b border-[#E8DCC8] last:border-none flex items-center justify-between cursor-pointer ${
                  activeId === item.id ? 'text-[#641E32] font-bold' : 'text-[#49302D]'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[#C5A46D] text-xs">✦</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
