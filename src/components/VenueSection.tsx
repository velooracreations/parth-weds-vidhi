import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritVenuesById } from '../data/sanskritData';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const VenueSection: React.FC = () => {
  const { venues } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].venues;

  return (
    <section
      id="venues"
      className="py-20 sm:py-28 px-4 sm:px-6 royal-teal-panel text-[#FFF9EF] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold royal-gold-text">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-dark" label={t.divider} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venues.map((venue, idx) => {
            const artSrc =
              venue.illustration_type === 'temple'
                ? '/assets/illustrations/vaghish_mandir.jpg'
                : '/assets/illustrations/bandhan_party_plot.jpg';
            const saVenue = lang === 'sa' ? sanskritVenuesById[venue.id] : undefined;

            return (
              <div
                key={venue.id}
                className={`flex ${idx % 2 === 0 ? 'cinema-wing-left' : 'cinema-wing-right'}`}
              >
                <Tilt3DCard
                  intensity={8}
                  className="w-full rounded-t-[110px] rounded-b-3xl"
                >
                  <div className="h-full rounded-t-[110px] rounded-b-3xl bg-[#FFF9EF] text-[#49302D] border-2 border-[#C5A46D] p-5 sm:p-7 shadow-[0_26px_65px_rgba(0,0,0,0.45)] flex flex-col justify-between">
                <div>
                  <div className="mb-5 rounded-t-[90px] rounded-b-xl overflow-hidden border border-[#C5A46D]/70 shadow-md bg-[#173B43]">
                    <img
                      src={artSrc}
                      alt={lang === 'sa' ? saVenue?.name ?? venue.name_gujarati : venue.name_english}
                      loading="lazy"
                      width={960}
                      height={600}
                      className="w-full h-52 sm:h-56 object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-[#641E32]">
                    <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span className="font-gu-serif text-sm font-bold tracking-wide">
                      {lang === 'sa' ? saVenue?.label ?? venue.label_gujarati : venue.label_gujarati}
                    </span>
                    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#8F6B35]">
                      • {lang === 'sa' ? saVenue?.sublabel ?? '' : venue.label_english}
                    </span>
                  </div>

                  <h3 className="mt-2 font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
                    {lang === 'sa' ? saVenue?.name ?? venue.name_gujarati : venue.name_gujarati}
                  </h3>
                  {lang !== 'sa' && (
                    <p className="font-display text-xs uppercase tracking-[0.18em] text-[#8F6B35] font-semibold mt-0.5">
                      {venue.name_english}
                    </p>
                  )}

                  <p className="mt-3 font-gu-sans text-sm text-[#49302D] whitespace-pre-line leading-relaxed">
                    {lang === 'sa' ? saVenue?.address ?? venue.address_gujarati : venue.address_gujarati}
                  </p>
                  {lang !== 'sa' && (
                    <p className="mt-1 text-xs text-[#49302D]/75">{venue.address_english}</p>
                  )}
                </div>

                  <div className="mt-6 pt-5 border-t border-[#E8DCC8]">
                    <a
                      href={venue.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-md hover:brightness-105 transition-all"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>{t.directions}</span>
                    </a>
                  </div>
                  </div>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
