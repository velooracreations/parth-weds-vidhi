import React, { useState } from 'react';
import { MessageCircle, Copy, Check } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritBrand } from '../data/sanskritData';
import { trackFootprint } from '../utils/footprintTracker';
import { Tilt3DCard } from './Tilt3DCard';

export const WhatsAppShare: React.FC = () => {
  const { details } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].share;
  const [copied, setCopied] = useState(false);

  const shareMessage =
    lang === 'sa' ? sanskritBrand.whatsappShareMessage : details.whatsappShareMessage;

  const handleWhatsAppShare = () => {
    trackFootprint('whatsapp_shared');
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      handleWhatsAppShare();
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#FFF9EF] ivory-paper-surface">
      <div className="max-w-3xl mx-auto">
        <Tilt3DCard intensity={5} className="rounded-3xl">
          <div className="royal-stationery-card rounded-3xl p-8 sm:p-10 text-center">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-[#641E32] font-semibold">
          {t.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#641E32]">
          {t.heading}
        </h3>
        <p className="mt-2 font-gu-sans text-sm text-[#49302D] max-w-lg mx-auto">
          {t.sub}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#173B43] text-[#E5D2A4] border border-[#C5A46D] font-display text-xs font-bold tracking-[0.18em] uppercase shadow-lg hover:bg-[#641E32] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.waBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#C5A46D] text-[#641E32] font-display text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#E8DCC8]/50 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t.copied : t.copyBtn}</span>
          </button>
        </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};
