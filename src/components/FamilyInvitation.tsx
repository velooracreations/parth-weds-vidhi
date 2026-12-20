import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand, sanskritFamily, toDevanagariDigits } from '../data/sanskritData';
import { RoyalDivider } from './RoyalDivider';

export const FamilyInvitation: React.FC = () => {
  const { family } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].family;
  const activeSnehadhin = lang === 'sa' ? sanskritFamily.snehadhin : family.snehadhin;
  const activeSwagatotsuk = lang === 'sa' ? sanskritFamily.swagatotsuk : family.swagatotsuk;
  const activeMosalPaksh = lang === 'sa' ? sanskritFamily.mosalPaksh : family.mosalPaksh;
  const activeMosalKids = lang === 'sa' ? sanskritFamily.mosalKids : family.mosalKids;
  const activeDarshanabhilashi =
    lang === 'sa' ? sanskritFamily.darshanabhilashi : family.darshanabhilashi;
  const activeResidenceHead = lang === 'sa' ? sanskritFamily.residenceHead : family.residence.head;

  return (
    <section
      id="family"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FFF9EF] ivory-paper-surface relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#641E32] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-gu-serif text-3xl sm:text-5xl font-bold text-[#641E32]">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-ivory" label={t.divider} />
        </motion.div>

        {/* Engraved Patrika Ledger (open ivory typography, antique gold hairlines) */}
        <div className="border-y-2 border-[#C5A46D]/70 py-10 px-3 sm:px-10 space-y-11">
          {/* 1. લિ. સ્નેહાધિન */}
          <div>
            <h3 className="font-gu-serif text-xl sm:text-2xl font-bold text-[#641E32] text-center mb-5">
              {t.snehadhin}
            </h3>

            <div className="space-y-2 max-w-3xl mx-auto">
              {activeSnehadhin.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-8 text-center sm:text-left font-gu-sans text-sm sm:text-base text-[#49302D] py-1.5 border-b border-[#C5A46D]/25 last:border-none"
                >
                  <p className="sm:text-right font-medium">{pair.left}</p>
                  <p className="font-medium">{pair.right}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. સ્વાગતોત્સુક */}
          <div className="text-center">
            <h3 className="font-gu-serif text-xl sm:text-2xl font-bold text-[#641E32] mb-4">
              {t.swagatotsuk}
            </h3>
            <div className="space-y-1.5 font-gu-sans text-sm sm:text-base text-[#49302D] font-medium">
              {activeSwagatotsuk.map((person, idx) => (
                <p key={idx}>{person}</p>
              ))}
            </div>
          </div>

          {/* 3. મોસાળ પક્ષ */}
          <div>
            <h3 className="font-gu-serif text-xl sm:text-2xl font-bold text-[#641E32] text-center mb-5">
              {t.mosal}
            </h3>

            <div className="space-y-2 max-w-3xl mx-auto">
              {activeMosalPaksh.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-8 text-center sm:text-left font-gu-sans text-sm sm:text-base text-[#49302D] py-1.5 border-b border-[#C5A46D]/25 last:border-none"
                >
                  <p className="sm:text-right font-medium">{pair.left}</p>
                  <p className="font-medium">{pair.right}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center font-gu-sans text-sm sm:text-base font-bold text-[#641E32]">
              {activeMosalKids}
            </p>
          </div>

          {/* 4. દર્શનાભિલાષી */}
          <div>
            <h3 className="font-gu-serif text-xl sm:text-2xl font-bold text-[#641E32] text-center mb-5">
              {t.darshanabhilashi}
            </h3>

            <div className="space-y-2 max-w-3xl mx-auto">
              {activeDarshanabhilashi.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-8 text-center sm:text-left font-gu-sans text-sm sm:text-base text-[#49302D] py-1.5 border-b border-[#C5A46D]/25 last:border-none"
                >
                  <p className="sm:text-right font-medium">{pair.left}</p>
                  <p className="font-medium">{pair.right}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. નિવાસ સ્થાન & Contact */}
          <div className="pt-7 border-t border-[#C5A46D]/50 text-center space-y-2">
            <p className="font-gu-serif text-lg font-bold text-[#641E32]">{t.niwas}</p>
            <p className="font-gu-sans text-base font-bold text-[#49302D]">
              {activeResidenceHead}
            </p>
            <p className="font-gu-sans text-sm text-[#49302D] flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#641E32] shrink-0" />
              <span>{lang === 'sa' ? sanskritBrand.residenceAddress : family.residence.address}</span>
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              {family.residence.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#641E32] text-[#E5D2A4] text-xs font-semibold hover:brightness-110 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lang === 'sa' ? toDevanagariDigits(phone) : phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
