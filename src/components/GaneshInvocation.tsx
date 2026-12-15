import React from 'react';
import { motion } from 'framer-motion';
import { invitationSourceText } from '../data/invitationContent';

export const GaneshInvocation: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="relative w-full h-full flex flex-col items-center justify-center px-6 text-center bg-[#FFF9EF] ivory-paper-surface"
    >
      {/* Subtle Golden Ambient Halo */}
      <div className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full bg-[radial-gradient(circle,rgba(229,210,164,0.45)_0%,rgba(197,164,109,0.12)_48%,transparent_72%)] pointer-events-none animate-diya-glow" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-gu-serif text-xl sm:text-2xl md:text-3xl font-semibold text-[#641E32] tracking-wide mb-5 relative z-10"
      >
        {invitationSourceText.invocations.ganeshShort}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-[#C5A46D] shadow-[0_20px_50px_rgba(100,30,50,0.18)] bg-[#FFF9EF]"
      >
        <img
          src="/assets/illustrations/ganesh_royal.jpg"
          alt="Shree Ganesh Invocation"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.8 }}
        className="mt-6 font-gu-serif text-sm sm:text-base text-[#49302D] max-w-md relative z-10"
      >
        {invitationSourceText.invocations.ganesh}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="mt-2 font-display text-[11px] uppercase tracking-[0.28em] text-[#8F6B35] relative z-10"
      >
        Invoking Divine Blessings
      </motion.p>
    </motion.div>
  );
};
