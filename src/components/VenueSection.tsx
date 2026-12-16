import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const VenueSection: React.FC = () => {
  const { venues } = useWeddingData();

  return (
    <section
      id="venues"
      className="py-20 sm:py-28 px-4 sm:px-6 royal-teal-panel text-[#FFF9EF] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#E5D2A4] font-semibold">
            Royal Venues
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold royal-gold-text">
            Celebrate With Us
          </h2>
          <RoyalDivider tone="gold-on-dark" label="શુભ સ્થળ અને લગ્ન સ્થળ" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venues.map((venue, idx) => {
            const artSrc =
              venue.illustration_type === 'temple'
                ? '/assets/illustrations/vaghish_mandir.jpg'
                : '/assets/illustrations/bandhan_party_plot.jpg';

            return (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="flex"
              >
                <Tilt3DCard
                  intensity={7}
                  className="w-full rounded-t-[110px] rounded-b-3xl"
                >
                  <div className="h-full rounded-t-[110px] rounded-b-3xl bg-[#FFF9EF] text-[#49302D] border-2 border-[#C5A46D] p-5 sm:p-7 shadow-[0_26px_65px_rgba(0,0,0,0.45)] flex flex-col justify-between">
                <div>
                  <div className="mb-5 rounded-t-[90px] rounded-b-xl overflow-hidden border border-[#C5A46D]/70 shadow-md bg-[#173B43]">
                    <img
                      src={artSrc}
                      alt={venue.name_english}
                      loading="lazy"
                      width={960}
                      height={600}
                      className="w-full h-52 sm:h-56 object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-[#641E32]">
                    <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span className="font-gu-serif text-sm font-bold tracking-wide">
                      {venue.label_gujarati}
                    </span>
                    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#8F6B35]">
                      • {venue.label_english}
                    </span>
                  </div>

                  <h3 className="mt-2 font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
                    {venue.name_gujarati}
                  </h3>
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-[#8F6B35] font-semibold mt-0.5">
                    {venue.name_english}
                  </p>

                  <p className="mt-3 font-gu-sans text-sm text-[#49302D] whitespace-pre-line leading-relaxed">
                    {venue.address_gujarati}
                  </p>
                  <p className="mt-1 text-xs text-[#49302D]/75">{venue.address_english}</p>
                </div>

                  <div className="mt-6 pt-5 border-t border-[#E8DCC8]">
                    <a
                      href={venue.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-md hover:brightness-105 transition-all"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
