import React from 'react';
import { Calendar, MapPin, UtensilsCrossed } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBhojan } from '../data/sanskritData';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const BhojanSection: React.FC = () => {
  const { bhojan } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].bhojan;
  const activeTahukoKids = lang === 'sa' ? sanskritBhojan.tahukoKids : bhojan.tahukoKids;
  const activeNimantrakList = lang === 'sa' ? sanskritBhojan.nimantrakList : bhojan.nimantrakList;

  return (
    <section
      id="bhojan"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#641E32] text-[#FFF9EF] border-y-2 border-[#C5A46D]/60 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-gu-serif text-3xl sm:text-5xl font-bold royal-gold-text">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-dark" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Traditional Gujarati Thali Artwork Inside Carved Gold Arch */}
          <div className="lg:col-span-5 flex justify-center cinema-wing-left">
            <Tilt3DCard
              intensity={8}
              className="w-full max-w-md rounded-t-[160px] rounded-b-2xl"
            >
              <div className="w-full rounded-t-[160px] rounded-b-2xl p-2 bg-gradient-to-b from-[#C5A46D] via-[#E5D2A4]/80 to-[#C5A46D] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="rounded-t-[152px] rounded-b-xl overflow-hidden bg-[#FFF9EF]">
                  <img
                    src="/assets/illustrations/bhojan_thali.jpg"
                    alt="Traditional Gujarati Wedding Bhojan Thali"
                    loading="lazy"
                    width={768}
                    height={1024}
                    className="w-full h-[410px] sm:h-[460px] object-cover"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Verbatim Reception & Bhojan Content from Photo 6 */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left cinema-wing-right">
            <p className="font-gu-sans text-sm sm:text-base text-[#FFF9EF]/95 leading-relaxed">
              {t.intro}
            </p>

            <div className="p-6 rounded-2xl bg-[#4A1424]/85 border border-[#C5A46D]/60 space-y-3 shadow-lg">
              <div className="inline-flex items-center gap-2 text-[#E5D2A4] font-gu-serif font-bold text-lg">
                <UtensilsCrossed className="w-4 h-4 text-[#C5A46D]" />
                <span>{t.cardHeading}</span>
              </div>

              <p className="font-gu-sans text-sm text-[#FFF9EF]/90">{t.inviteLine}</p>

              <div className="pt-2 space-y-1.5 font-gu-sans text-sm font-semibold text-[#E5D2A4]">
                <p className="flex items-center justify-center lg:justify-start gap-2">
                  <Calendar className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <span>{t.dateTime}</span>
                </p>
                {lang !== 'sa' && (
                  <p className="text-xs font-display uppercase tracking-wider text-[#FFF9EF]/75 lg:pl-6">
                    {bhojan.dateTimeEnglish}
                  </p>
                )}
                <p className="flex items-center justify-center lg:justify-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <span>{t.venue}</span>
                </p>
              </div>
            </div>

            {/* ટહુકો */}
            <div className="p-5 rounded-2xl bg-[#FFF9EF] text-[#49302D] border border-[#C5A46D] text-center shadow-md">
              <h3 className="font-gu-serif text-lg font-bold text-[#641E32]">
                {t.tahukoTitle}
              </h3>
              <p className="mt-2 font-gu-sans text-xs sm:text-sm leading-loose italic">
                &ldquo;{t.tahukoVerse}&rdquo;
              </p>
              <p className="mt-2 font-gu-sans text-sm font-bold text-[#641E32]">
                {activeTahukoKids}
              </p>
            </div>

            {/* નિમંત્રક */}
            <div className="pt-1 text-center lg:text-left">
              <p className="font-gu-serif text-base font-bold text-[#E5D2A4] mb-1.5">
                {t.nimantrak}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-1 font-gu-sans text-xs sm:text-sm text-[#FFF9EF]/90">
                {activeNimantrakList.map((name, idx) => (
                  <span
                    key={idx}
                    className={
                      idx === activeNimantrakList.length - 1
                        ? 'font-bold text-[#E5D2A4]'
                        : ''
                    }
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
