import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { InvitationCard } from './InvitationCard';
import { royalAudio } from '../utils/royalAudio';
import { trackFootprint } from '../utils/footprintTracker';
import { RoyalDivider } from './RoyalDivider';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';

type EnvelopeStage = 'closed' | 'opening' | 'opened';

export const InvitationEnvelope: React.FC = () => {
  const { lang } = useLanguage();
  const t = uiText[lang].envelope;
  const [stage, setStage] = useState<EnvelopeStage>('closed');

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    royalAudio.playWaxSealSfx();
    trackFootprint('envelope_opened');
    setStage('opening');

    // Royal golden-and-maroon celebratory burst
    void confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A46D', '#E5D2A4', '#641E32', '#FFF9EF'],
    });

    window.setTimeout(() => {
      royalAudio.playPaperUnfoldSfx();
    }, 550);

    window.setTimeout(() => {
      setStage('opened');
    }, 1250);
  };

  return (
    <section
      id="invitation"
      className="py-20 sm:py-28 px-4 sm:px-6 royal-teal-panel text-[#FFF9EF] relative overflow-hidden"
    >
      {/* Subtle Golden Hour Temple Ambient Backdrop */}
      <img
        src="/assets/photos/golden-hour-temple-romance.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.16] pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#173B43]/88 via-[#173B43]/72 to-[#102A30]/92 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold royal-gold-text">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-dark" label={t.divider} />
        </div>

        {stage !== 'opened' ? (
          <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Couple Royal Temple Portrait */}
            <div className="lg:col-span-5 mb-8 lg:mb-0 flex justify-center cinema-3d-rise">
              <div className="relative w-full max-w-[240px] sm:max-w-[270px] lg:max-w-[330px] aspect-[3/4] rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#C5A46D]/85 bg-[#102A30] shadow-[0_28px_65px_rgba(0,0,0,0.55)]">
                <img
                  src="/assets/photos/golden-hour-temple-romance.jpg"
                  alt="Parth and Vidhi — Golden Hour Temple Portrait"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A30]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 inset-x-0 text-center pointer-events-none">
                  <p className="font-gu-serif text-sm sm:text-base text-[#E5D2A4] tracking-wide drop-shadow">
                    ચિ. પાર્થ ❤️ ચિ. વિધિ
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 perspective-stage flex flex-col items-center justify-center py-4 cinema-3d-rise">
            {/* Ivory & Antique Gold Physical Envelope Seated on Royal Velvet */}
            <motion.div
              onClick={handleOpenEnvelope}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenEnvelope();
                }
              }}
              aria-label="Click to break wax seal and open Parth and Vidhi wedding invitation"
              whileHover={stage === 'closed' ? { y: -5, scale: 1.015 } : undefined}
              className="relative w-full max-w-lg h-[330px] sm:h-[370px] rounded-2xl bg-[#FFF9EF] border-2 border-[#C5A46D] shadow-[0_34px_80px_rgba(0,0,0,0.65)] cursor-pointer overflow-visible select-none"
            >
              {/* Inner Card Peeking Out During Opening */}
              <motion.div
                initial={{ y: 0, opacity: 0.4 }}
                animate={{
                  y: stage === 'opening' ? -100 : 0,
                  opacity: stage === 'opening' ? 1 : 0.4,
                }}
                transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
                className="absolute inset-x-6 top-6 bottom-6 rounded-xl bg-[#FFFDF8] border border-[#C5A46D] flex flex-col items-center justify-center p-4 shadow-md z-10"
              >
                <p className="font-gu-serif text-sm text-[#641E32] font-semibold">
                  || શ્રી ગણેશાય નમોસ્તુભ્યમ્ ||
                </p>
                <p className="font-gu-serif text-2xl font-bold text-[#641E32] mt-1">
                  શુભ વિવાહ
                </p>
                <p className="font-display text-xs tracking-[0.22em] text-[#8F6B35] mt-1">
                  ચિ. પાર્થ સંગ ચિ. વિધિ
                </p>
              </motion.div>

              {/* Envelope Pocket Base */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FFF9EF] to-[#EFE1C6] border border-[#C5A46D]/60 z-20 flex flex-col items-center justify-between p-6">
                <div className="w-full flex items-center justify-between text-[#641E32] font-gu-serif text-sm">
                  <span className="px-2.5 py-0.5 border border-[#C5A46D]/60 rounded-full">ૐ</span>
                  <span className="font-display text-[10px] tracking-[0.28em] uppercase text-[#8F6B35]">
                    Royal Kankotri
                  </span>
                  <span className="px-2.5 py-0.5 border border-[#C5A46D]/60 rounded-full">ૐ</span>
                </div>

                <div className="text-center mt-24 sm:mt-28">
                  <p className="font-gu-serif text-xl sm:text-2xl font-bold text-[#641E32]">
                    ચિ. પાર્થ &nbsp;સંગ&nbsp; ચિ. વિધિ
                  </p>
                  <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[#8F6B35] mt-1">
                    28 January 2027 • Rajyaguru Parivar
                  </p>
                </div>

                <div className="text-center">
                  <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full royal-gold-foil text-[#2C1814] text-[11px] sm:text-xs font-display font-bold tracking-[0.18em] uppercase shadow-[0_8px_24px_rgba(197,164,109,0.45)] ring-2 ring-[#E5D2A4]/70">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
                    <span>
                      {stage === 'closed' ? t.tapPrompt : t.unfolding}
                    </span>
                  </span>
                </div>
              </div>

              {/* Animated Envelope Flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: stage === 'opening' ? -175 : 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="envelope-flap absolute top-0 left-0 right-0 h-[52%] z-30 origin-top"
              >
                <div
                  className="w-full h-full bg-gradient-to-b from-[#E8DCC8] to-[#FFF9EF] border-b-2 border-[#C5A46D]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />
              </motion.div>

              {/* Antique Gold & Maroon Wax Seal with Pulsing Golden Attention Halo */}
              <motion.div
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  stage === 'opening'
                    ? { scale: 1.4, opacity: 0, rotate: 28 }
                    : { scale: [1, 1.06, 1], opacity: 1, rotate: 0 }
                }
                transition={
                  stage === 'opening'
                    ? { duration: 0.45 }
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-40 w-20 h-20 rounded-full bg-gradient-to-br from-[#872943] via-[#641E32] to-[#42111F] border-2 border-[#E5D2A4] shadow-[0_0_28px_rgba(229,210,164,0.7),0_12px_28px_rgba(100,30,50,0.55)] flex flex-col items-center justify-center"
              >
                {stage === 'closed' && (
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full border-2 border-[#E5D2A4]/75 animate-ping pointer-events-none"
                  />
                )}
                <span className="font-display text-base font-bold text-[#E5D2A4] tracking-wider">
                  P&amp;V
                </span>
                <span className="font-gu-serif text-[10px] text-[#E5D2A4]/90">શુભ વિવાહ</span>
                {stage === 'closed' && (
                  <span className="absolute -bottom-2.5 px-2 py-0.5 rounded-full bg-[#E5D2A4] text-[#641E32] font-display text-[8px] font-extrabold tracking-[0.2em] uppercase shadow-sm">
                    TAP
                  </span>
                )}
              </motion.div>
            </motion.div>
            </div>
          </div>
        ) : (
          <InvitationCard onCloseEnvelope={() => setStage('closed')} />
        )}
      </div>
    </section>
  );
};
