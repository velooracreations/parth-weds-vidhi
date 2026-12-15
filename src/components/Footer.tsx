import React from 'react';
import { RotateCcw, Shield } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';

interface FooterProps {
  onReplayIntro: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro, onOpenAdmin }) => {
  const { details } = useWeddingData();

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

        {/* Subtle Falling Rose Petals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['12%', '34%', '56%', '78%'].map((left, i) => (
            <span
              key={left}
              style={{
                left,
                animationDelay: `${i * 1.9}s`,
                animationDuration: '12s',
                width: 11,
                height: 8,
              }}
              className="animate-float-petal absolute -top-4 rounded-full bg-[#F3C5C5]/75"
            />
          ))}
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-10 rounded-3xl border border-[#C5A46D]/60 bg-[#173B43]/75 backdrop-blur-sm shadow-2xl">
          <p className="font-gu-serif text-lg sm:text-xl text-[#E5D2A4] mb-3">
            || શુભ લગ્ન ||
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-bold royal-gold-text tracking-[0.12em]">
            {details.groom} &amp; {details.bride}
          </h2>

          <p className="mt-3 font-serif-royal italic text-lg sm:text-xl text-[#FFF9EF]/95">
            A New Beginning. A Lifetime of Togetherness.
          </p>

          <p className="mt-2 font-display text-sm tracking-[0.3em] text-[#E5D2A4] font-semibold">
            {details.weddingDateShort}
          </p>

          <div className="my-6 h-px w-28 mx-auto bg-[#C5A46D]/60" />

          <p className="text-xs sm:text-sm text-[#FFF9EF]/85 max-w-md mx-auto leading-relaxed">
            &ldquo;Thank you for being a part of our beautiful celebration. Your love, blessings and presence mean everything to us.&rdquo;
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-xl hover:brightness-105 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay The Royal Experience</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Agency & Admin Bar */}
      <div className="bg-[#0D2126] border-t border-[#C5A46D]/30 py-5 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E5D2A4]/80">
            Crafted With Love By {details.brandName}
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-[0.18em] text-[#E5D2A4]/65 hover:text-[#E5D2A4] transition-colors cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
