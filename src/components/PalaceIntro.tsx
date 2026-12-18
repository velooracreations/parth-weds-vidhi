import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GaneshInvocation } from './GaneshInvocation';
import { PalaceDoors } from './PalaceDoors';
import { RoyalBaraat } from './RoyalBaraat';
import { CoupleReveal } from './CoupleReveal';
import { RoyalAtmosphere } from './RoyalAtmosphere';
import { royalAudio } from '../utils/royalAudio';
import { trackFootprint } from '../utils/footprintTracker';
import { useWeddingData } from '../context/WeddingDataContext';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

interface PalaceIntroProps {
  onComplete: () => void;
}

type SceneStep = 1 | 2 | 3 | 4 | 5;

export const PalaceIntro: React.FC<PalaceIntroProps> = ({ onComplete }) => {
  const { musicAssets } = useWeddingData();
  const [scene, setScene] = useState<SceneStep>(1);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(() => !royalAudio.isUserMuted());

  useEffect(() => {
    const preloadUrls = [
      '/assets/palace/palace_entrance.jpg',
      '/assets/illustrations/ganesh_royal.jpg',
      '/assets/palace/palace_doors.jpg',
      '/assets/illustrations/royal_baraat.jpg',
    ];
    preloadUrls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.decode?.().catch(() => {});
    });

    // Warm up gallery & pre-wedding images right after slide assets start
    const warmTimer = window.setTimeout(() => {
      [
        '/assets/illustrations/raas_garba.jpg',
        '/assets/illustrations/bandhan_party_plot.jpg',
        '/assets/illustrations/vaghish_mandir.jpg',
        '/assets/illustrations/bhojan_thali.jpg',
        '/assets/photos/parth-vidhi-prewedding.jpg',
      ].forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    }, 600);

    const trackUrl = musicAssets[0]?.audio_url || '/assets/music/Wedding.mp3';
    royalAudio.setCustomAudioUrl(trackUrl);
    if (!royalAudio.isUserMuted() && !document.hidden) {
      royalAudio.play();
    }
    const id = window.setInterval(() => {
      setMusicEnabled(!royalAudio.isUserMuted());
    }, 300);
    return () => {
      clearTimeout(warmTimer);
      clearInterval(id);
    };
  }, [musicAssets]);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem('pv_royal_intro_done', '1');
    } catch {
      // ignore sessionStorage error
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (scene === 1) {
      const t = window.setTimeout(() => setScene(2), 2500);
      return () => clearTimeout(t);
    }
    if (scene === 2) {
      const t = window.setTimeout(() => setScene(3), 2400);
      return () => clearTimeout(t);
    }
    if (scene === 3) {
      const openTimer = window.setTimeout(() => {
        setDoorsOpen(true);
        royalAudio.playDoorOpenSfx();
      }, 400);
      const nextTimer = window.setTimeout(() => setScene(4), 2600);
      return () => {
        clearTimeout(openTimer);
        clearTimeout(nextTimer);
      };
    }
    if (scene === 4) {
      const t = window.setTimeout(() => setScene(5), 2900);
      return () => clearTimeout(t);
    }
  }, [scene]);

  const handleEnableSoundAndAdvance = () => {
    if (!musicEnabled) {
      royalAudio.play();
      setMusicEnabled(true);
    }
    if (scene === 1) setScene(2);
    else if (scene === 2) setScene(3);
    else if (scene === 3) {
      setDoorsOpen(true);
      royalAudio.playDoorOpenSfx();
    } else if (scene === 4) {
      setScene(5);
    }
  };

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (royalAudio.isPlaying() || !royalAudio.isUserMuted()) {
      royalAudio.pause(true);
      setMusicEnabled(false);
    } else {
      royalAudio.play(true);
      setMusicEnabled(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#173B43] overflow-hidden select-none"
      role="region"
      aria-label="Royal Wedding Palace Introduction"
    >
      {/* Top Controls Bar */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2.5">
        <button
          onClick={toggleMusic}
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#173B43]/85 border border-[#C5A46D]/60 text-[#E5D2A4] text-xs font-medium backdrop-blur-md hover:bg-[#641E32] transition-colors cursor-pointer"
          aria-label={musicEnabled ? 'Mute Music' : 'Enable Royal Music'}
        >
          {musicEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{musicEnabled ? 'Sound On' : 'Play Music'}</span>
        </button>

        <button
          onClick={() => {
            trackFootprint('intro_skipped');
            finishIntro();
          }}
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF9EF]/95 border border-[#C5A46D] text-[#641E32] text-xs font-display font-bold tracking-wider uppercase shadow-md hover:bg-white transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Scene Progress Dots */}
      <div className="absolute top-5 left-5 z-50 flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => {
              setDoorsOpen(step === 3);
              setScene(step as SceneStep);
            }}
            aria-label={`Go to intro scene ${step}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              scene === step ? 'w-7 bg-[#E5D2A4]' : 'w-2 bg-[#E5D2A4]/35 hover:bg-[#E5D2A4]/60'
            }`}
          />
        ))}
      </div>

      {/* Atmospheric Living Petals & Gold Dust */}
      <RoyalAtmosphere variant="gold-petals" className="z-40" />

      {/* Scene Views */}
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.div
            key="scene-1"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onClick={handleEnableSoundAndAdvance}
            className="relative w-full h-full flex items-center justify-center cursor-pointer overflow-hidden"
          >
            <motion.img
              src="/assets/palace/palace_entrance.jpg"
              alt="Royal Rajasthani Palace Entrance"
              fetchPriority="high"
              decoding="sync"
              initial={{ scale: 1.02 }}
              animate={{ scale: 1.1 }}
              transition={{ duration: 4.5, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102A30]/90 via-[#173B43]/35 to-[#102A30]/60" />

            <div className="relative z-10 text-center px-6 max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-gu-serif text-2xl sm:text-4xl text-[#E5D2A4] mb-3 drop-shadow"
              >
                શુભ પ્રસંગે પધારો...
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8 }}
                className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.14em] text-[#FFF9EF] drop-shadow-lg"
              >
                THE ROYAL PALACE OF CELEBRATION
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.7 }}
                className="mt-5 inline-block px-5 py-2 rounded-full bg-[#102A30]/75 border border-[#C5A46D]/55 backdrop-blur-xs"
              >
                <p className="font-display text-xs uppercase tracking-[0.28em] text-[#E5D2A4]">
                  Tap anywhere for Royal Shehnai &amp; Approach the Gates
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {scene === 2 && <GaneshInvocation key="scene-2" />}
        {scene === 3 && <PalaceDoors key="scene-3" doorsOpen={doorsOpen} />}
        {scene === 4 && <RoyalBaraat key="scene-4" />}
        {scene === 5 && (
          <CoupleReveal
            key="scene-5"
            onEnter={() => {
              if (!musicEnabled) {
                royalAudio.play();
              }
              finishIntro();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
