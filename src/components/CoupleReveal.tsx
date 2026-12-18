import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, ChevronsRight, KeyRound } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { royalAudio } from '../utils/royalAudio';
import { trackFootprint } from '../utils/footprintTracker';

interface CoupleRevealProps {
  onEnter: () => void;
}

export const CoupleReveal: React.FC<CoupleRevealProps> = ({ onEnter }) => {
  const { details } = useWeddingData();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const maxTravelRef = useRef(0);

  const [dragProgress, setDragProgress] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const triggerGateOpening = () => {
    if (unlocked) return;
    setUnlocked(true);
    setDragProgress(1);
    royalAudio.playDoorOpenSfx();
    trackFootprint('intro_completed');

    void confetti({
      particleCount: 42,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#C5A46D', '#E5D2A4', '#FFF9EF', '#641E32'],
    });

    window.setTimeout(() => {
      onEnter();
    }, 1050);
  };

  const getMaxSlidePx = () => {
    const el = trackRef.current;
    if (!el) return 220;
    return Math.max(120, el.clientWidth - 62);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (unlocked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    maxTravelRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || unlocked) return;
    const dx = Math.max(0, e.clientX - startXRef.current);
    maxTravelRef.current = Math.max(maxTravelRef.current, Math.abs(e.clientX - startXRef.current));
    const maxPx = getMaxSlidePx();
    const next = Math.min(1, dx / maxPx);
    setDragProgress(next);

    if (next >= 0.72) {
      draggingRef.current = false;
      setIsDragging(false);
      triggerGateOpening();
    }
  };

  const handlePointerEnd = () => {
    if (!draggingRef.current || unlocked) return;
    draggingRef.current = false;
    setIsDragging(false);

    // If visitor tapped cleanly rather than dragging, unlock smoothly anyway
    if (maxTravelRef.current < 10) {
      triggerGateOpening();
      return;
    }

    if (dragProgress >= 0.65) {
      triggerGateOpening();
    } else {
      setDragProgress(0);
    }
  };

  const knobLeftPx = 5 + dragProgress * getMaxSlidePx();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center bg-[#173B43] overflow-hidden perspective-stage"
    >
      {/* Full-Bleed Softened Royal Baraat Backdrop */}
      <img
        src="/assets/illustrations/royal_baraat.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30 scale-105"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,59,67,0.58)_0%,rgba(14,36,41,0.95)_80%)]" />

      {/* 3D Interactive Palace Gate Wings — Part Open When Unlocked */}
      {unlocked && (
        <div className="fixed inset-0 z-40 flex items-stretch justify-center pointer-events-none perspective-stage">
          <motion.div
            initial={{ rotateY: 0, opacity: 0.95 }}
            animate={{ rotateY: -108, opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="door-leaf-left relative w-1/2 h-full overflow-hidden border-r-2 border-[#E5D2A4] shadow-[16px_0_50px_rgba(0,0,0,0.7)]"
          >
            <div
              className="w-[200%] h-full bg-no-repeat bg-cover"
              style={{
                backgroundImage: "url('/assets/palace/palace_doors.jpg')",
                backgroundPosition: 'left center',
              }}
            />
          </motion.div>

          <motion.div
            initial={{ rotateY: 0, opacity: 0.95 }}
            animate={{ rotateY: 108, opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="door-leaf-right relative w-1/2 h-full overflow-hidden border-l-2 border-[#E5D2A4] shadow-[-16px_0_50px_rgba(0,0,0,0.7)]"
          >
            <div
              className="w-[200%] h-full bg-no-repeat bg-cover -translate-x-1/2"
              style={{
                backgroundImage: "url('/assets/palace/palace_doors.jpg')",
                backgroundPosition: 'right center',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* Ornate Scalloped Arch Reveal */}
      <motion.div
        animate={unlocked ? { scale: 1.12, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl w-full py-7 sm:py-9 px-6 sm:px-12 rounded-t-[180px] rounded-b-3xl royal-glass-dark"
      >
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
          className="font-display text-4xl sm:text-6xl font-bold tracking-[0.14em] royal-gold-text leading-tight"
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

        {/* Interactive Royal Gate Opener Slider (Drag or Tap to Part Palace Doors) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-8 flex flex-col items-center justify-center"
        >
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerGateOpening();
              }
            }}
            aria-label="Slide or tap to open the royal palace gates"
            className="relative w-full max-w-[330px] sm:max-w-[360px] h-16 rounded-full border-2 border-[#C5A46D]/80 bg-[#102A30]/90 shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_0_18px_rgba(197,164,109,0.2)] overflow-hidden cursor-grab active:cursor-grabbing touch-none select-none flex items-center justify-center"
          >
            {/* Golden Fill Progress Trail */}
            <div
              style={{ width: `${Math.max(18, dragProgress * 100)}%` }}
              className={`absolute inset-y-0 left-0 royal-gold-foil opacity-25 ${
                isDragging ? '' : 'transition-all duration-300'
              }`}
            />

            {/* Instruction Prompt */}
            <div
              style={{ opacity: Math.max(0, 1 - dragProgress * 1.4) }}
              className="pl-12 pr-4 flex items-center gap-2 text-[#E5D2A4] pointer-events-none"
            >
              <span className="font-display text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em]">
                {unlocked ? 'Opening Royal Gates...' : 'Slide or Tap to Open Gates'}
              </span>
              <ChevronsRight className="w-4 h-4 text-[#E5D2A4] animate-pulse shrink-0" />
            </div>

            {/* Draggable Royal Seal Medallion Knob */}
            <div
              style={{
                transform: `translate3d(${knobLeftPx}px, 0, 0)`,
                transition: isDragging ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-[52px] h-[52px] rounded-full royal-gold-foil border-2 border-[#FFF9EF]/80 shadow-[0_0_20px_rgba(229,210,164,0.6)] flex items-center justify-center text-[#2C1814]"
            >
              <KeyRound className="w-5 h-5" />
            </div>
          </div>

          <p className="mt-2.5 font-gu-sans text-[11px] text-[#E5D2A4]/75 tracking-wide">
            શાહી દ્વાર ખોલવા સ્લાઇડ અથવા ટચ કરો
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
