import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';

interface CoupleRevealProps {
  onEnter: () => void;
}

export const CoupleReveal: React.FC<CoupleRevealProps> = ({ onEnter }) => {
  const { details } = useWeddingData();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative w-screen h-screen flex flex-col items-center justify-center px-6 text-center bg-[#173B43] overflow-hidden"
    >
      {/* Full-Bleed Softened Royal Baraat Backdrop */}
      <img
        src="/assets/illustrations/royal_baraat.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30 scale-105"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,59,67,0.58)_0%,rgba(14,36,41,0.95)_80%)]" />

      {/* Ornate Scalloped Arch Reveal */}
      <div className="relative z-10 max-w-2xl w-full py-10 px-6 sm:px-12 rounded-t-[200px] rounded-b-3xl border border-[#C5A46D]/75 bg-[#173B43]/75 backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-center gap-3 text-[#C5A46D] mb-4">
          <span className="h-px w-12 bg-[#C5A46D]/60" />
          <Sparkles className="w-4 h-4" />
          <span className="h-px w-12 bg-[#C5A46D]/60" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="font-gu-serif text-lg sm:text-xl text-[#E5D2A4] mb-3"
        >
          {details.groomGujarati} &nbsp;સંગ&nbsp; {details.brideGujarati}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.85 }}
          className="font-display text-5xl sm:text-7xl font-bold tracking-[0.14em] royal-gold-text leading-tight"
        >
          {details.groom}
          <span className="block text-2xl sm:text-3xl my-2 font-serif-royal italic font-normal text-[#E5D2A4]">
            &amp;
          </span>
          {details.bride}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-5 font-display text-xs sm:text-sm uppercase tracking-[0.34em] text-[#E5D2A4]"
        >
          A Royal Celebration of Love
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="inline-block mt-4 px-6 py-1.5 rounded-full border border-[#C5A46D]/70 bg-[#641E32]/85 text-[#FFF9EF] font-display text-xs sm:text-sm tracking-[0.24em]"
        >
          {details.weddingDate}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-8 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={onEnter}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase shadow-[0_14px_38px_rgba(197,164,109,0.4)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Enter The Celebration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
