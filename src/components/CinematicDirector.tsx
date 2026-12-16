import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ActInfo {
  id: string;
  act: string;
  sceneNum: string;
  title: string;
  gu: string;
}

const FILM_ACTS: ActInfo[] = [
  { id: 'home', act: 'ACT I', sceneNum: '01', title: 'Royal Overture', gu: 'શાહી આગમન' },
  { id: 'countdown', act: 'ACT II', sceneNum: '02', title: 'The Muhurat', gu: 'શુભ મુહૂર્ત' },
  { id: 'our-story', act: 'ACT III', sceneNum: '03', title: 'The Promise', gu: 'મંગલ અવસરો' },
  { id: 'invitation', act: 'ACT IV', sceneNum: '04', title: 'Royal Patrika', gu: 'શાહી કંકોતરી' },
  { id: 'events', act: 'ACT V', sceneNum: '05', title: 'Sacred Rituals', gu: 'માંગલિક પ્રસંગો' },
  { id: 'venues', act: 'ACT VI', sceneNum: '06', title: 'The Palaces', gu: 'શુભ સ્થળ' },
  { id: 'family', act: 'ACT VII', sceneNum: '07', title: 'Elder Blessings', gu: 'આશિષ ના અવસર' },
  { id: 'bhojan', act: 'ACT VIII', sceneNum: '08', title: 'Royal Feast', gu: 'ભોજન સમારંભ' },
  { id: 'gallery', act: 'ACT IX', sceneNum: '09', title: 'Chronicles', gu: 'સ્મૃતિ ઝલક' },
  { id: 'rsvp', act: 'ACT X', sceneNum: '10', title: 'Your Presence', gu: 'સ્નેહ આમંત્રણ' },
];

export const CinematicDirector: React.FC<{ active: boolean }> = ({ active }) => {
  const [currentAct, setCurrentAct] = useState<ActInfo>(FILM_ACTS[0]);
  const [visible, setVisible] = useState(false);
  const [flareKey, setFlareKey] = useState(0);

  useEffect(() => {
    if (!active) return;

    const triggers: ScrollTrigger[] = [];

    const onScrollShow = () => {
      setVisible(window.scrollY > 80);
    };
    window.addEventListener('scroll', onScrollShow, { passive: true });
    onScrollShow();

    FILM_ACTS.forEach((actItem) => {
      const el = document.getElementById(actItem.id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => {
          setCurrentAct(actItem);
          setFlareKey((k) => k + 1);
        },
        onEnterBack: () => {
          setCurrentAct(actItem);
          setFlareKey((k) => k + 1);
        },
      });
      triggers.push(st);
    });

    return () => {
      window.removeEventListener('scroll', onScrollShow);
      triggers.forEach((t) => t.kill());
    };
  }, [active]);

  if (!active || !visible) return null;

  return (
    <>
      {/* Subtle Hollywood Anamorphic Lens Flare Sweep when crossing between Acts */}
      {flareKey > 0 && (
        <div
          key={`flare-${flareKey}`}
          aria-hidden="true"
          className="fixed inset-x-0 top-14 sm:top-16 h-[2px] z-40 pointer-events-none animate-cinema-flare bg-gradient-to-r from-transparent via-[#E5D2A4] to-transparent shadow-[0_0_24px_4px_rgba(229,210,164,0.55)]"
        />
      )}

      {/* Compact Film Act / Scene HUD visible on both Mobile and Desktop */}
      <div
        aria-hidden="true"
        className="fixed bottom-4 left-3 sm:left-4 z-40 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full royal-glass-dark text-[#FFF9EF] pointer-events-none shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-all duration-300"
      >
        {/* Spinning 3D Golden Camera Aperture Emblem */}
        <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-[#E5D2A4]/75 bg-[#641E32]/85 shrink-0">
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rotate-45 border border-[#E5D2A4] animate-[spin_7s_linear_infinite]" />
          <span className="absolute h-1 w-1 rounded-full bg-[#E5D2A4]" />
        </span>

        <div className="leading-tight pr-0.5">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-display text-[8px] sm:text-[9px] font-bold tracking-[0.22em] text-[#E5D2A4]">
              {currentAct.act}
            </span>
            <span className="h-2 w-px bg-[#C5A46D]/45" />
            <span className="font-display text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#FFF9EF]/95">
              {currentAct.title}
            </span>
          </div>
          <p className="hidden sm:block font-gu-serif text-[10px] text-[#E5D2A4]/85 mt-0.5">
            Scene {currentAct.sceneNum} • {currentAct.gu}
          </p>
        </div>
      </div>
    </>
  );
};
