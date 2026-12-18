import React, { useState, useEffect } from 'react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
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
    { label: 'DAYS', gu: t.days, value: time.days },
    { label: 'HOURS', gu: t.hours, value: time.hours },
    { label: 'MINUTES', gu: t.minutes, value: time.minutes },
    { label: 'SECONDS', gu: t.seconds, value: time.seconds },
  ];

  return (
    <section
      id="countdown"
      className="py-16 sm:py-20 px-4 bg-[#641E32] text-[#FFF9EF] border-y-2 border-[#C5A46D]/60 relative overflow-hidden"
    >
      {/* Subtle Pre-Wedding Sunset Backdrop (Mobile / Tablet only) */}
      <img
        src="/assets/photos/parth-vidhi-prewedding.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="lg:hidden absolute inset-0 w-full h-full object-cover object-[36%_26%] sm:object-[center_25%] opacity-32 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#641E32]/80 via-[#641E32]/55 to-[#4A1424]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(229,210,164,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Desktop Left-Side Couple Portrait (keeps faces clear of the counter) */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="relative mx-auto max-w-[300px] aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#C5A46D]/75 bg-[#4A1424] shadow-[0_24px_55px_rgba(0,0,0,0.42)]">
            <img
              src="/assets/photos/parth-vidhi-prewedding.jpg"
              alt="Parth and Vidhi Pre-Wedding"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-[38%_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A1424]/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3.5 inset-x-0 text-center pointer-events-none">
              <p className="font-gu-serif text-sm text-[#E5D2A4] tracking-wide drop-shadow">
                ચિ. પાર્થ ❤️ ચિ. વિધિ
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 text-center">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            {t.title}
          </p>
          <p className="font-gu-serif text-sm sm:text-base text-[#FFF9EF]/90 mt-1">
            {t.sub}
          </p>

          <RoyalDivider tone="gold-on-dark" />

          {time.arrived ? (
            <div className="mt-6 py-8 px-6 rounded-2xl border border-[#C5A46D] bg-[#4A1424]/80 max-w-2xl mx-auto">
              <h2 className="font-display text-2xl sm:text-4xl font-bold royal-gold-text tracking-wider">
                {t.arrivedTitle}
              </h2>
              <p className="font-gu-serif text-base text-[#E5D2A4] mt-2">
                || શુભ વિવાહ || ચિ. પાર્થ સંગ ચિ. વિધિ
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
                    <div className="relative py-6 px-4 rounded-t-full rounded-b-2xl border border-[#C5A46D]/70 bg-[#4A1424]/60 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center">
                      <span className="font-display text-4xl sm:text-5xl font-bold royal-gold-text tabular-nums">
                        {String(box.value).padStart(2, '0')}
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
