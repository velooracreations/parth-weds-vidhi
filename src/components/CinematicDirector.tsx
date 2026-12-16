import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ActInfo {
  id: string;
  act: string;
  title: string;
  gu: string;
}

const FILM_ACTS: ActInfo[] = [
  { id: 'home', act: 'ACT I', title: 'Royal Overture', gu: 'શાહી આગમન' },
  { id: 'countdown', act: 'ACT II', title: 'The Muhurat', gu: 'શુભ મુહૂર્ત' },
  { id: 'our-story', act: 'ACT III', title: 'The Promise', gu: 'મંગલ અવસરો' },
  { id: 'invitation', act: 'ACT IV', title: 'Royal Patrika', gu: 'શાહી કંકોતરી' },
  { id: 'events', act: 'ACT V', title: 'Sacred Rituals', gu: 'માંગલિક પ્રસંગો' },
  { id: 'venues', act: 'ACT VI', title: 'The Palaces', gu: 'શુભ સ્થળ' },
  { id: 'family', act: 'ACT VII', title: 'Elder Blessings', gu: 'આશિષ ના અવસર' },
  { id: 'bhojan', act: 'ACT VIII', title: 'Royal Feast', gu: 'ભોજન સમારંભ' },
  { id: 'gallery', act: 'ACT IX', title: 'Chronicles', gu: 'સ્મૃતિ ઝલક' },
  { id: 'rsvp', act: 'ACT X', title: 'Your Presence', gu: 'સ્નેહ આમંત્રણ' },
];

export const CinematicDirector: React.FC<{ active: boolean }> = ({ active }) => {
  const [currentAct, setCurrentAct] = useState<ActInfo>(FILM_ACTS[0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;

    const triggers: ScrollTrigger[] = [];

    const onScrollShow = () => {
      setVisible(window.scrollY > 120);
    };
    window.addEventListener('scroll', onScrollShow, { passive: true });
    onScrollShow();

    FILM_ACTS.forEach((actItem) => {
      const el = document.getElementById(actItem.id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setCurrentAct(actItem),
        onEnterBack: () => setCurrentAct(actItem),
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
    <div
      aria-hidden="true"
      className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full royal-glass-dark text-[#FFF9EF] pointer-events-none shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-all duration-500"
    >
      {/* Spinning 3D Golden Camera Aperture Emblem */}
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[#E5D2A4]/75 bg-[#641E32]/85">
        <span className="h-2.5 w-2.5 rotate-45 border border-[#E5D2A4] animate-[spin_9s_linear_infinite]" />
        <span className="absolute h-1 w-1 rounded-full bg-[#E5D2A4]" />
      </span>

      <div className="leading-tight pr-1">
        <div className="flex items-center gap-2">
          <span className="font-display text-[9px] font-bold tracking-[0.26em] text-[#E5D2A4]">
            {currentAct.act}
          </span>
          <span className="h-2.5 w-px bg-[#C5A46D]/45" />
          <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#FFF9EF]/95">
            {currentAct.title}
          </span>
        </div>
        <p className="font-gu-serif text-[10px] text-[#E5D2A4]/85 mt-0.5">{currentAct.gu}</p>
      </div>
    </div>
  );
};
