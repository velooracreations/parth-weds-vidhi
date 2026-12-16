import React, { useEffect, useState } from 'react';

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

  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    const onScrollShow = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const next = window.scrollY > 100;
          setVisible((prev) => (prev !== next ? next : prev));
        });
      }
    };
    onScrollShow();
    window.addEventListener('scroll', onScrollShow, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = FILM_ACTS.find((a) => a.id === entry.target.id);
            if (found) setCurrentAct(found);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    FILM_ACTS.forEach((actItem) => {
      const el = document.getElementById(actItem.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScrollShow);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [active]);

  if (!active || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-4 left-3 sm:left-4 z-40 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#102A30]/90 border border-[#C5A46D]/60 text-[#FFF9EF] pointer-events-none shadow-[0_12px_28px_rgba(0,0,0,0.4)] transition-opacity duration-300"
    >
      <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-[#E5D2A4]/75 bg-[#641E32]/85 shrink-0">
        <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rotate-45 border border-[#E5D2A4] animate-[spin_9s_linear_infinite]" />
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
  );
};
