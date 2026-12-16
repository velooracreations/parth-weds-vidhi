import React from 'react';
import { motion } from 'framer-motion';
import { useWeddingData } from '../context/WeddingDataContext';
import { invitationSourceText } from '../data/invitationContent';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const OurStory: React.FC = () => {
  const { details, family } = useWeddingData();

  return (
    <section
      id="our-story"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FFF9EF] ivory-paper-surface relative overflow-hidden"
    >
      {/* Subtle Watermarked Palace Silhouette behind Manuscript */}
      <img
        src="/assets/palace/palace_entrance.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.045] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#641E32] font-semibold">
            A Beautiful Beginning
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32] tracking-wide">
            {details.groom} &amp; {details.bride}
          </h2>
          <RoyalDivider tone="gold-on-ivory" label="મંગલ રૂડા અવસરો" />
        </motion.div>

        {/* Open Ornamental Manuscript Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="border-y-2 border-[#C5A46D]/60 py-10 sm:py-12 px-2 sm:px-8"
        >
          {/* Three Traditional Deities Invocations from Photo 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center pb-7 border-b border-[#C5A46D]/35">
            <p className="font-gu-serif text-xs sm:text-sm text-[#641E32] font-semibold">
              {invitationSourceText.invocations.kamlai}
            </p>
            <p className="font-gu-serif text-xs sm:text-sm text-[#641E32] font-semibold">
              {invitationSourceText.invocations.ganesh}
            </p>
            <p className="font-gu-serif text-xs sm:text-sm text-[#641E32] font-semibold">
              {invitationSourceText.invocations.khandiya}
            </p>
          </div>

          {/* Prayer Verse */}
          <div className="text-center my-8">
            <p className="font-gu-serif text-base sm:text-lg text-[#641E32] max-w-2xl mx-auto leading-relaxed">
              {invitationSourceText.mainCard.prayerVerse}
            </p>
            <p className="mt-4 text-sm sm:text-base font-serif-royal italic text-[#49302D] max-w-2xl mx-auto">
              {details.storyNote}
            </p>
          </div>

          {/* Engraved Union of Two Families */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-11 gap-6 items-center">
            <div className="md:col-span-5">
              <Tilt3DCard intensity={7} className="rounded-t-[100px] rounded-b-xl">
                <div className="py-7 px-6 rounded-t-[100px] rounded-b-xl border border-[#C5A46D]/65 bg-[#FFFDF8]/85 text-center shadow-sm">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#641E32]/10 text-[#641E32] font-display text-[10px] uppercase tracking-[0.22em] font-bold mb-2">
                    Groom • વરરાજા
                  </span>
                  <h3 className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
                    {family.groomLineage.name}
                  </h3>
                  <p className="font-gu-sans text-xs font-semibold text-[#8F6B35] mt-2">
                    {family.groomLineage.origin}
                  </p>
                  <p className="font-gu-sans text-sm text-[#49302D] mt-2 leading-relaxed">
                    {family.groomLineage.parents}
                  </p>
                </div>
              </Tilt3DCard>
            </div>

            <div className="md:col-span-1 flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full border-2 border-[#C5A46D] bg-[#641E32] text-[#E5D2A4] flex items-center justify-center font-gu-serif text-sm font-bold shadow-lg">
                સંગે
              </div>
            </div>

            <div className="md:col-span-5">
              <Tilt3DCard intensity={7} className="rounded-t-[100px] rounded-b-xl">
                <div className="py-7 px-6 rounded-t-[100px] rounded-b-xl border border-[#C5A46D]/65 bg-[#FFFDF8]/85 text-center shadow-sm">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#641E32]/10 text-[#641E32] font-display text-[10px] uppercase tracking-[0.22em] font-bold mb-2">
                    Bride • કન્યા
                  </span>
                  <h3 className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
                    {family.brideLineage.name}
                  </h3>
                  <p className="font-gu-sans text-xs font-semibold text-[#8F6B35] mt-2">
                    {family.brideLineage.origin}
                  </p>
                  <p className="font-gu-sans text-sm text-[#49302D] mt-2 leading-relaxed">
                    {family.brideLineage.parents}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          </div>

          <p className="mt-9 text-center font-gu-sans text-sm sm:text-base text-[#49302D] max-w-3xl mx-auto leading-loose">
            આ શુભ લગ્ન સંવત ૨૦૮૩ પોષ વદ-૭ ને ગુરૂવાર, તા. ૨૮-૦૧-૨૦૨૭ ના શુભદિને નિર્ધાર્યા છે. તો આ શુભ પ્રસંગે રેશમની ગાંઠે વેદોક્ત મંત્ર સાથે અગ્નિ ની સાક્ષીએ ચોરી નાં ચાર ફેરા ફરી વિધાતાએ ઘડેલી ઘડી નવદંપતિને અંતરના શુભ આશિષ આપવા પધારી શોભામાં અભી વૃધ્ધી કરશોજી
          </p>
        </motion.div>
      </div>
    </section>
  );
};
