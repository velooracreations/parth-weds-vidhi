import React from 'react';
import { motion } from 'framer-motion';

interface PalaceDoorsProps {
  doorsOpen: boolean;
}

export const PalaceDoors: React.FC<PalaceDoorsProps> = ({ doorsOpen }) => {
  return (
    <div className="relative w-screen h-screen flex items-center justify-center overflow-hidden bg-[#173B43] perspective-stage">
      {/* Radiant Royal Courtyard Revealed Behind Opening Doors */}
      <motion.img
        src="/assets/illustrations/royal_baraat.jpg"
        alt=""
        aria-hidden="true"
        initial={{ scale: 1.08, opacity: 0.2 }}
        animate={{
          scale: doorsOpen ? 1 : 1.08,
          opacity: doorsOpen ? 1 : 0.2,
        }}
        transition={{ duration: 2.1, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      {/* Golden Light Spill Emerging from Center Seam */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: doorsOpen ? [0.2, 0.95, 0.35] : 0.1,
          scale: doorsOpen ? 1.45 : 0.7,
        }}
        transition={{ duration: 2.0, ease: 'easeOut' }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,247,224,0.92)_0%,rgba(229,210,164,0.55)_32%,transparent_70%)] pointer-events-none z-10"
      />

      {/* Full-Viewport Left & Right Carved Palace Doors */}
      <div className="relative z-20 w-full h-full flex items-stretch justify-center perspective-stage">
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: doorsOpen ? -108 : 0 }}
          transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
          className="door-leaf-left relative w-1/2 h-full overflow-hidden border-r border-[#C5A46D]/80 shadow-[18px_0_55px_rgba(0,0,0,0.65)]"
        >
          <div
            className="w-[200%] h-full bg-no-repeat bg-cover"
            style={{
              backgroundImage: "url('/assets/palace/palace_doors.jpg')",
              backgroundPosition: 'left center',
            }}
          />
          <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/50 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: doorsOpen ? 108 : 0 }}
          transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
          className="door-leaf-right relative w-1/2 h-full overflow-hidden border-l border-[#C5A46D]/80 shadow-[-18px_0_55px_rgba(0,0,0,0.65)]"
        >
          <div
            className="w-[200%] h-full -translate-x-1/2 bg-no-repeat bg-cover"
            style={{
              backgroundImage: "url('/assets/palace/palace_doors.jpg')",
              backgroundPosition: 'right center',
            }}
          />
          <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/50 to-transparent" />
        </motion.div>
      </div>

      {/* Caption */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="absolute bottom-8 inset-x-0 text-center z-30 px-4"
      >
        <span className="inline-block px-6 py-2 rounded-full bg-[#173B43]/85 border border-[#C5A46D]/70 backdrop-blur-sm font-display text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E5D2A4] shadow-lg">
          {doorsOpen ? 'Welcome Inside The Royal Courtyard' : 'The Palace Gates Unveil'}
        </span>
      </motion.div>
    </div>
  );
};
