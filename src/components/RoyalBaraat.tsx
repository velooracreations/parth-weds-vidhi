import React from 'react';
import { motion } from 'framer-motion';

export const RoyalBaraat: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      className="relative w-full h-full min-h-dvh flex flex-col items-center justify-end bg-[#173B43] overflow-hidden"
    >
      {/* Blurred Ambient Backdrop on Widescreen Laptops */}
      <img
        src="/assets/illustrations/royal_baraat.jpg"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center opacity-35 blur-md scale-110 select-none"
      />
      {/* Full-Bleed Royal Elephant Baraat Canvas (framed cleanly on both mobile & laptop) */}
      <motion.img
        src="/assets/illustrations/royal_baraat.jpg"
        alt="Royal Elephant Baraat of Parth and Vidhi"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.2, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover object-[center_36%] lg:object-contain select-none"
      />

      {/* Subtle Golden-Hour Depth Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E2429]/95 via-transparent to-[#0E2429]/45 pointer-events-none" />

      {/* Subtle Shimmering Lantern / Diya Sparks */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { left: '16%', top: '28%', delay: '0s' },
          { left: '82%', top: '25%', delay: '0.8s' },
          { left: '26%', top: '66%', delay: '1.3s' },
          { left: '74%', top: '64%', delay: '0.4s' },
        ].map((spark, idx) => (
          <span
            key={idx}
            style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}
            className="absolute w-3 h-3 rounded-full bg-[#E5D2A4] blur-[1px] animate-diya-glow"
          />
        ))}
      </div>

      {/* Bottom Caption Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.85 }}
        className="relative z-10 text-center pb-20 sm:pb-12 px-4 sm:px-6 max-w-full"
      >
        <p className="font-gu-serif text-lg sm:text-3xl text-[#E5D2A4] drop-shadow-lg leading-snug">
          શાહી જાન પ્રસ્થાન અને મંગલ સ્વાગત
        </p>
        <p className="font-display text-[10px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.34em] text-[#FFF9EF] mt-1.5 drop-shadow">
          The Royal Elephant Procession
        </p>
      </motion.div>
    </motion.div>
  );
};
