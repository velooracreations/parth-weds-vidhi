import React from 'react';
import { Phone, RotateCcw } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand, toDevanagariDigits } from '../data/sanskritData';
import { RoyalAtmosphere } from './RoyalAtmosphere';
import { Tilt3DCard } from './Tilt3DCard';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { details } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].footer;

  return (
    <footer className="relative overflow-hidden bg-[#173B43] text-[#FFF9EF]">
      {/* Grand Sunset Palace Finale */}
      <div className="relative min-h-[540px] flex items-center justify-center px-4 py-20 text-center">
        <img
          src="/assets/palace/royal_sunset_finale.jpg"
          alt="Majestic Rajasthani palace at golden sunset with distant royal procession"
          loading="lazy"
          width={1408}
          height={768}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2126] via-[#173B43]/65 to-[#173B43]/85" />

        {/* Royal Rose Petals Shower */}
        <RoyalAtmosphere variant="gold-petals" />

        <div className="relative z-10 max-w-2xl w-full mx-auto cinema-3d-rise">
          <Tilt3DCard intensity={5} className="rounded-3xl">
            <div className="px-6 py-10 rounded-3xl royal-glass-dark">
          <p className="font-gu-serif text-lg sm:text-xl text-[#E5D2A4] mb-3">
            {lang === 'sa' ? '॥ शुभलग्नम् ॥' : '|| શુભ લગ્ન ||'}
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-bold royal-gold-text tracking-[0.12em]">
            {lang === 'sa' ? sanskritBrand.coupleTitle : `${details.groom} & ${details.bride}`}
          </h2>

          <p className="mt-3 font-serif-royal italic text-lg sm:text-xl text-[#FFF9EF]/95">
            {t.sub}
          </p>

          <p className="mt-2 font-display text-sm tracking-[0.3em] text-[#E5D2A4] font-semibold">
            {lang === 'sa' ? sanskritBrand.dateShort : details.weddingDateShort}
          </p>

          <div className="my-6 h-px w-28 mx-auto bg-[#C5A46D]/60" />

          <p className="text-xs sm:text-sm text-[#FFF9EF]/85 max-w-md mx-auto leading-relaxed">
            &ldquo;{t.quote}&rdquo;
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-xl hover:brightness-105 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.replay}</span>
            </button>
          </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* Subtle Agency Bar (extra bottom clearance on mobile so floating music button never overlaps) */}
      <div className="bg-[#0D2126] border-t border-[#C5A46D]/30 pt-5 pb-20 sm:py-5 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E5D2A4]/85">
            {lang === 'sa'
              ? sanskritBrand.agencyCredit
              : `Crafted With Love By ${details.brandName}`}
          </p>
          <span className="hidden sm:inline text-[#C5A46D]/45" aria-hidden="true">
            •
          </span>
          <a
            href="tel:+919274225702"
            className="inline-flex items-center gap-1.5 font-display text-[10px] sm:text-[11px] tracking-[0.16em] text-[#E5D2A4]/90 hover:text-[#FFF9EF] transition-colors"
            aria-label="Contact Veloora Creations"
          >
            <Phone className="w-3 h-3 text-[#C5A46D]" />
            <span>{lang === 'sa' ? toDevanagariDigits('+91 92742 25702') : '+91 92742 25702'}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
