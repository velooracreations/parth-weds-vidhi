import React, { useState, useEffect } from 'react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand, toDevanagariDigits } from '../data/sanskritData';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getKolkataNowEpoch(): number {
  const now = new Date();
  const kolkataString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  return new Date(kolkataString).getTime();
}

function getTargetKolkataEpoch(isoTarget: string): number {
  const d = new Date(isoTarget);
  const kolkataString = d.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  return new Date(kolkataString).getTime();
}

export const Countdown: React.FC = () => {
  const { details } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].countdown;

  const computeTime = (): TimeParts => {
    const nowMs = getKolkataNowEpoch();
    const targetMs = getTargetKolkataEpoch(details.weddingIsoTarget || '2027-01-28T12:35:00+05:30');
    const diff = targetMs - nowMs;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, arrived: false };
  };

  const [time, setTime] = useState<TimeParts>(computeTime);

  useEffect(() => {
    setTime(computeTime());
    const timer = window.setInterval(() => {
      setTime(computeTime());
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [details.weddingIsoTarget]);

  const boxes = [
    { label: lang === 'sa' ? t.days : 'DAYS', gu: t.days, value: time.days },
    { label: lang === 'sa' ? t.hours : 'HOURS', gu: t.hours, value: time.hours },
    { label: lang === 'sa' ? t.minutes : 'MINUTES', gu: t.minutes, value: time.minutes },
    { label: lang === 'sa' ? t.seconds : 'SECONDS', gu: t.seconds, value: time.seconds },
  ];

  return (
    <section
      id="countdown"
      className="py-16 sm:py-20 px-4 bg-[#641E32] text-[#FFF9EF] border-y-2 border-[#C5A46D]/60 relative overflow-hidden"
    >
      {/* Pre-Wedding Sunset Background Image: upper showcase on mobile, left full-fit on desktop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 inset-x-0 h-[250px] sm:h-[290px] lg:inset-y-4 lg:left-6 lg:right-auto lg:h-auto lg:w-[42%] flex items-center justify-center"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse at center, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
            maskImage:
              'radial-gradient(ellipse at center, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
          }}
        >
          <img
            src="/assets/photos/parth-vidhi-prewedding.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-[38%_24%] lg:object-contain lg:object-center opacity-80 lg:opacity-85"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#641E32]/40 via-[#641E32]/20 to-[#4A1424]/90 lg:bg-gradient-to-r lg:from-transparent lg:via-[#641E32]/35 lg:to-[#641E32]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(229,210,164,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 flex justify-center lg:justify-end mt-40 sm:mt-48 lg:mt-0">
        <div className="w-full lg:w-[62%] text-center rounded-3xl border border-[#E5D2A4]/30 bg-[#4A1424]/40 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.35)] px-5 py-8 sm:px-8 sm:py-10">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            {t.title}
          </p>
          <p className="font-gu-serif text-sm sm:text-base text-[#FFF9EF]/90 mt-1">
            {t.sub}
          </p>

          <RoyalDivider tone="gold-on-dark" />

          {time.arrived ? (
            <div className="mt-6 py-8 px-6 rounded-2xl border border-[#C5A46D] bg-[#4A1424]/60 backdrop-blur-md max-w-2xl mx-auto">
              <h2 className="font-display text-2xl sm:text-4xl font-bold royal-gold-text tracking-wider">
                {t.arrivedTitle}
              </h2>
              <p className="font-gu-serif text-base text-[#E5D2A4] mt-2">
                {lang === 'sa'
                  ? sanskritBrand.countdownArrivedBanner
                  : '|| શુભ વિવાહ || ચિ. પાર્થ સંગ ચિ. વિધિ'}
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-3xl mx-auto">
              {boxes.map((box) => (
                <div key={box.label} className="cinema-flip-tile">
                  <Tilt3DCard
                    intensity={12}
                    className="rounded-t-full rounded-b-2xl"
                  >
                    <div className="relative py-6 px-4 rounded-t-full rounded-b-2xl border border-[#E5D2A4]/40 bg-[#FFF9EF]/10 backdrop-blur-lg shadow-[0_14px_34px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center">
                      <span className="font-display text-4xl sm:text-5xl font-bold royal-gold-text tabular-nums">
                        {lang === 'sa'
                          ? toDevanagariDigits(String(box.value).padStart(2, '0'))
                          : String(box.value).padStart(2, '0')}
                      </span>
                      <span className="mt-2 font-display text-[11px] font-bold tracking-[0.24em] text-[#E5D2A4]">
                        {box.label}
                      </span>
                    </div>
                  </Tilt3DCard>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
