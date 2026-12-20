import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { invitationSourceText } from '../data/invitationContent';
import {
  sanskritBrand,
  sanskritFamily,
  sanskritInvocations,
  toDevanagariDigits,
} from '../data/sanskritData';

interface InvitationCardProps {
  onCloseEnvelope?: () => void;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ onCloseEnvelope }) => {
  const { family } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].envelope;
  const st = uiText[lang].story;

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, rotateX: -12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto royal-stationery-card rounded-3xl p-5 sm:p-8 md:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C5A46D]/40">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#641E32] text-[#E5D2A4] text-xs font-display font-semibold tracking-wider uppercase">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t.patrikaBadge}</span>
        </div>

        {onCloseEnvelope && (
          <button
            type="button"
            onClick={onCloseEnvelope}
            className="text-xs font-display uppercase tracking-widest text-[#641E32] hover:underline cursor-pointer"
          >
            {t.refold}
          </button>
        )}
      </div>

      {/* Illuminated Gujarati Royal Patrika Reading View */}
      <div className="mt-6 p-6 sm:p-10 rounded-2xl bg-[#FFFDF8] border-2 border-[#C5A46D]/55 text-center space-y-6 relative overflow-hidden">
        <div className="flex justify-between items-center text-[#641E32] text-sm font-gu-serif">
          <span className="px-2.5 py-0.5 rounded-full border border-[#C5A46D]/50">
            {lang === 'sa' ? 'ॐ' : 'ૐ'}
          </span>
          <span className="text-xs sm:text-sm font-semibold">
            {lang === 'sa' ? sanskritInvocations.ganesh : invitationSourceText.invocations.ganesh}
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-[#C5A46D]/50">
            {lang === 'sa' ? 'ॐ' : 'ૐ'}
          </span>
        </div>

        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border border-[#C5A46D] shadow-md">
          <img
            src="/assets/illustrations/ganesh_royal.jpg"
            alt={lang === 'sa' ? 'श्रीगणेशः' : 'Shree Ganesh'}
            width={200}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h3 className="font-gu-serif text-3xl sm:text-5xl font-bold text-[#641E32]">
            {lang === 'sa'
              ? sanskritBrand.frontCardHeading
              : invitationSourceText.frontCard.heading}
          </h3>
          <p className="font-gu-serif text-sm sm:text-base text-[#8F6B35] mt-1">
            {lang === 'sa' ? sanskritBrand.frontCardSang : invitationSourceText.frontCard.sang}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-2">
          <span className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
            {lang === 'sa' ? sanskritBrand.frontCardGroom : invitationSourceText.frontCard.groom}
          </span>
          <span className="w-16 h-16 rounded-full border-2 border-[#C5A46D] flex items-center justify-center font-serif-royal italic text-xl font-bold text-[#641E32] bg-[#FFF9EF] shadow-inner">
            {lang === 'sa' ? sanskritBrand.monogram : invitationSourceText.frontCard.monogram}
          </span>
          <span className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
            {lang === 'sa' ? sanskritBrand.frontCardBride : invitationSourceText.frontCard.bride}
          </span>
        </div>

        <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-xl border border-[#C5A46D]/70 bg-[#FFF9EF] font-gu-serif text-[#641E32] text-base sm:text-lg font-bold">
          <span>
            {lang === 'sa' ? sanskritBrand.frontCardDay : invitationSourceText.frontCard.day}
          </span>
          <span>|</span>
          <span className="text-2xl">
            {lang === 'sa'
              ? sanskritBrand.frontCardDateNum
              : invitationSourceText.frontCard.dateNumber}
          </span>
          <span>|</span>
          <span>
            {lang === 'sa'
              ? `${sanskritBrand.frontCardMonth} ${sanskritBrand.frontCardYear}`
              : `${invitationSourceText.frontCard.month} ${invitationSourceText.frontCard.year}`}
          </span>
        </div>

        <div className="pt-4 border-t border-[#C5A46D]/30 space-y-3 text-sm font-gu-sans text-[#49302D] max-w-2xl mx-auto leading-loose">
          <p className="font-semibold text-[#641E32]">
            {t.openingBlessing}
          </p>
          <p>{st.groomParents}</p>
          <p className="font-bold text-[#641E32]">{st.brideOrigin}</p>
          <p>{t.closingParagraph}</p>
        </div>

        <div className="pt-4 border-t border-[#C5A46D]/30 text-sm font-gu-sans text-[#641E32]">
          <p className="font-bold">{t.nimantrak}</p>
          <p className="font-semibold mt-1">
            {lang === 'sa' ? sanskritFamily.residenceHead : family.residence.head}
          </p>
          <p className="text-xs text-[#49302D] mt-0.5">
            {lang === 'sa' ? sanskritBrand.residenceAddress : family.residence.address}
          </p>
          <p className="text-xs font-semibold mt-1">
            {lang === 'sa'
              ? `${sanskritBrand.contactLabel}: ${family.residence.phones.map((p) => toDevanagariDigits(p)).join(' / ')}`
              : `Contact No. ${family.residence.phones.join(' / ')}`}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
