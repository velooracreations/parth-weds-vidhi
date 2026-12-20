import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { CalendarPlus, ChevronDown, ScrollText } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand } from '../data/sanskritData';
import { downloadIcsFile } from '../utils/calendar';
import { RoyalAtmosphere } from './RoyalAtmosphere';
import { Tilt3DCard } from './Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const { details } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].hero;
  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const archLayerRef = useRef<HTMLDivElement>(null);
  const titleLayerRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!heroRef.current) return;

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 10,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (archLayerRef.current) {
        gsap.to(archLayerRef.current, {
          y: -26,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (titleLayerRef.current) {
        gsap.to(titleLayerRef.current, {
          y: -36,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (flareRef.current) {
        gsap.fromTo(
          flareRef.current,
          { scaleX: 0.85, opacity: 0.4 },
          {
            scaleX: 1.25,
            opacity: 0.75,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const handleSaveDate = () => {
    downloadIcsFile({
      title: 'Parth Weds Vidhi — Royal Gujarati Wedding (Hast Melap)',
      description:
        'Celebrate the royal wedding of Parth and Vidhi. Ceremonies on 27 Jan 2027 at Bandhan Party Plot, Sihor; Hast Melap on 28 Jan 2027 (12:35 PM) at Varahi Mandir, Talaja; Bhojan Samarambh on 29 Jan 2027 at Sihor.',
      location: 'Varahi Mandir, Talaja & Bandhan Party Plot, Sihor, Bhavnagar',
      startDate: '20270128T070500Z',
      endDate: '20270128T093500Z',
    });
  };

  const scrollToInvitation = () => {
    const el = document.getElementById('invitation');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between items-center pt-20 pb-8 px-4 sm:px-6 overflow-hidden bg-[#173B43] cinema-stage"
    >
      {/* Background: Royal Palace with Scrubbed Hollywood Dolly-Zoom Parallax */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <img
          src="/assets/palace/palace_entrance.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-38"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#102A30]/85 via-[#173B43]/60 to-[#102A30]" />
      </div>

      {/* Hollywood Anamorphic Golden Lens Flare */}
      <div
        ref={flareRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-40 anamorphic-flare will-change-transform"
      />

      {/* Living Royal Petals & Golden Dust Embers */}
      <RoyalAtmosphere variant="gold-petals" />

      <div className="h-2" aria-hidden="true" />

      {/* Main Hero Grid sized cleanly for above-the-fold desktop & mobile */}
      <div
        ref={archLayerRef}
        className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Carved Jharokha Arch Framing the Decorated Elephant Procession */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="lg:col-span-6 order-2 lg:order-1 flex justify-center"
        >
          <Tilt3DCard
            intensity={9}
            className="max-w-[330px] sm:max-w-[360px] xl:max-w-[390px] w-full rounded-t-[165px] rounded-b-2xl"
          >
            <div className="relative w-full rounded-t-[165px] rounded-b-2xl p-2 bg-gradient-to-b from-[#C5A46D] via-[#E5D2A4]/85 to-[#C5A46D] shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
              <div className="rounded-t-[158px] rounded-b-xl overflow-hidden bg-[#173B43] border border-[#641E32]/40">
                <img
                  src="/assets/illustrations/royal_baraat.jpg"
                  alt="Parth and Vidhi Royal Elephant Baraat Procession"
                  width={780}
                  height={1040}
                  className="w-full max-h-[420px] xl:max-h-[470px] object-cover"
                />
              </div>
              <div className="mt-2 py-2 px-4 rounded-lg bg-[#641E32] border border-[#C5A46D]/70 text-center cinema-3d-badge shadow-lg">
                <p className="font-gu-serif text-sm sm:text-base text-[#E5D2A4]">
                  {t.coupleBanner}
                </p>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* Royal Typography & Actions */}
        <div ref={titleLayerRef} className="lg:col-span-6 order-1 lg:order-2 will-change-transform">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.9, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
          <p className="font-gu-serif text-base sm:text-lg text-[#E5D2A4] mb-2">
            {t.ganesh}
          </p>

          <span className="inline-block px-4 py-1 rounded-full border border-[#C5A46D]/60 bg-[#641E32]/80 text-[#E5D2A4] font-display text-[10px] sm:text-[11px] uppercase tracking-[0.28em] mb-4">
            {t.badge}
          </span>

          <h1
            className={`font-display font-bold ${
              lang === 'sa'
                ? 'text-3xl sm:text-5xl xl:text-[54px] leading-[1.4]'
                : 'text-4xl sm:text-6xl xl:text-[68px] tracking-[0.08em] leading-[1.06] royal-gold-text'
            }`}
          >
            {lang === 'sa' ? (
              <>
                <span className="inline-block whitespace-nowrap royal-gold-text px-2 py-2">
                  {sanskritBrand.frontCardGroom}
                </span>{' '}
                <span className="inline-block font-sa-serif font-normal text-[#E5D2A4] text-2xl sm:text-4xl px-1 py-2">
                  {sanskritBrand.wedVerb}
                </span>{' '}
                <span className="inline-block whitespace-nowrap royal-gold-text px-2 py-2">
                  {sanskritBrand.frontCardBride}
                </span>
              </>
            ) : (
              <>
                {details.groom}{' '}
                <span className="block sm:inline font-serif-royal italic font-normal text-[#E5D2A4] text-3xl sm:text-5xl">
                  WEDS
                </span>{' '}
                {details.bride}
              </>
            )}
          </h1>

          <p
            className={`mt-4 text-xl sm:text-2xl text-[#FFF9EF]/95 max-w-xl mx-auto lg:mx-0 ${
              lang === 'gu'
                ? 'font-gu-serif leading-relaxed'
                : lang === 'sa'
                ? 'font-sa-serif leading-relaxed'
                : 'font-serif-royal italic'
            }`}
          >
            &ldquo;{t.tagline}&rdquo;
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="px-5 py-2.5 rounded-xl bg-[#FFF9EF]/10 border border-[#C5A46D]/60 backdrop-blur-xs">
              <span className="block font-display text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E5D2A4]">
                {t.date}
              </span>
              <span className="block font-gu-sans text-xs text-[#FFF9EF]/85 mt-0.5">
                {t.dateSub}
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
            <button
              type="button"
              onClick={scrollToInvitation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-[0_12px_30px_rgba(197,164,109,0.35)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ScrollText className="w-4 h-4" />
              <span>{t.exploreBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveDate}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#C5A46D] bg-[#173B43]/75 text-[#E5D2A4] font-display text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>{t.saveBtn}</span>
            </button>
          </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => {
          const el = document.getElementById('countdown');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        className="relative z-10 mt-6 flex flex-col items-center gap-1 text-[#E5D2A4]/85 hover:text-[#E5D2A4] transition-colors cursor-pointer"
        aria-label="Scroll to countdown"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.3em]">{t.scrollDown}</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
};
