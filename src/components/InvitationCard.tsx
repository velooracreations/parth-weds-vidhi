import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Share2,
  X,
  Check,
  BookOpen,
  Image as ImageIcon,
} from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { invitationSourceText } from '../data/invitationContent';

interface InvitationCardProps {
  onCloseEnvelope?: () => void;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ onCloseEnvelope }) => {
  const { invitationPages, details, events, venues, family } = useWeddingData();
  const [viewMode, setViewMode] = useState<'text' | 'pages'>('text');
  const [pageIdx, setPageIdx] = useState(0);
  const [fullScreenOpen, setFullScreenOpen] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  const currentPage = invitationPages[pageIdx] || invitationPages[0];

  const handleNext = () => setPageIdx((prev) => (prev + 1) % invitationPages.length);
  const handlePrev = () =>
    setPageIdx((prev) => (prev - 1 + invitationPages.length) % invitationPages.length);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const { downloadRoyalInvitationPdf } = await import('../utils/invitationPdf');
      await downloadRoyalInvitationPdf({
        pages: invitationPages,
        details,
        events,
        venues,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Parth Weds Vidhi | Royal Wedding Invitation',
      text: details.whatsappShareMessage,
      url: details.projectUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fallback to clipboard / WhatsApp
      }
    }

    try {
      await navigator.clipboard.writeText(details.projectUrl);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    } catch {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(details.whatsappShareMessage)}`,
        '_blank'
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, rotateX: -12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto royal-stationery-card rounded-3xl p-5 sm:p-8 md:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C5A46D]/40">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('text')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              viewMode === 'text'
                ? 'bg-[#641E32] text-[#E5D2A4]'
                : 'bg-[#E8DCC8]/70 text-[#49302D] hover:bg-[#E8DCC8]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Royal Patrika View</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('pages')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              viewMode === 'pages'
                ? 'bg-[#641E32] text-[#E5D2A4]'
                : 'bg-[#E8DCC8]/70 text-[#49302D] hover:bg-[#E8DCC8]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Physical Card ({invitationPages.length} Pages)</span>
          </button>
        </div>

        {onCloseEnvelope && (
          <button
            type="button"
            onClick={onCloseEnvelope}
            className="text-xs font-display uppercase tracking-widest text-[#641E32] hover:underline cursor-pointer"
          >
            Refold Envelope
          </button>
        )}
      </div>

      {/* Mode 1: Illuminated Gujarati Royal Patrika Reading View */}
      {viewMode === 'text' ? (
        <div className="mt-6 p-6 sm:p-10 rounded-2xl bg-[#FFFDF8] border-2 border-[#C5A46D]/55 text-center space-y-6 relative overflow-hidden">
          <div className="flex justify-between items-center text-[#641E32] text-sm font-gu-serif">
            <span className="px-2.5 py-0.5 rounded-full border border-[#C5A46D]/50">ૐ</span>
            <span className="text-xs sm:text-sm font-semibold">
              {invitationSourceText.invocations.ganesh}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-[#C5A46D]/50">ૐ</span>
          </div>

          <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border border-[#C5A46D] shadow-md">
            <img
              src="/assets/illustrations/ganesh_royal.jpg"
              alt="Shree Ganesh"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h3 className="font-gu-serif text-3xl sm:text-5xl font-bold text-[#641E32]">
              {invitationSourceText.frontCard.heading}
            </h3>
            <p className="font-gu-serif text-sm sm:text-base text-[#8F6B35] mt-1">
              {invitationSourceText.frontCard.sang}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-2">
            <span className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
              {invitationSourceText.frontCard.groom}
            </span>
            <span className="w-16 h-16 rounded-full border-2 border-[#C5A46D] flex items-center justify-center font-serif-royal italic text-xl font-bold text-[#641E32] bg-[#FFF9EF] shadow-inner">
              {invitationSourceText.frontCard.monogram}
            </span>
            <span className="font-gu-serif text-2xl sm:text-3xl font-bold text-[#641E32]">
              {invitationSourceText.frontCard.bride}
            </span>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-xl border border-[#C5A46D]/70 bg-[#FFF9EF] font-gu-serif text-[#641E32] text-base sm:text-lg font-bold">
            <span>{invitationSourceText.frontCard.day}</span>
            <span>|</span>
            <span className="text-2xl">{invitationSourceText.frontCard.dateNumber}</span>
            <span>|</span>
            <span>
              {invitationSourceText.frontCard.month} {invitationSourceText.frontCard.year}
            </span>
          </div>

          <div className="pt-4 border-t border-[#C5A46D]/30 space-y-3 text-sm font-gu-sans text-[#49302D] max-w-2xl mx-auto leading-loose">
            <p className="font-semibold text-[#641E32]">
              {invitationSourceText.mainCard.openingBlessing}
            </p>
            <p>{invitationSourceText.mainCard.groomParentLine}</p>
            <p className="font-bold text-[#641E32]">{invitationSourceText.mainCard.brideOrigin}</p>
            <p>{invitationSourceText.mainCard.closingInvitationParagraph}</p>
          </div>

          <div className="pt-4 border-t border-[#C5A46D]/30 text-sm font-gu-sans text-[#641E32]">
            <p className="font-bold">{invitationSourceText.frontCard.nimantrakLabel}</p>
            <p className="font-semibold mt-1">{family.residence.head}</p>
            <p className="text-xs text-[#49302D] mt-0.5">{family.residence.address}</p>
            <p className="text-xs font-semibold mt-1">
              Contact No. {family.residence.phones.join(' / ')}
            </p>
          </div>
        </div>
      ) : (
        /* Mode 2: Physical Printed Invitation Pages cleanly matted inside a frame */
        <div className="mt-6">
          <div className="relative rounded-2xl overflow-hidden bg-[#173B43] border-2 border-[#C5A46D]/70 p-2 sm:p-4 shadow-inner">
            <div className="overflow-hidden rounded-xl bg-[#FFF9EF]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPage.id}
                  src={currentPage.imageUrl}
                  alt={`${currentPage.titleEnglish} — ${currentPage.titleGujarati}`}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-[380px] sm:h-[490px] object-cover object-center mx-auto"
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous invitation page"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#173B43]/90 border border-[#C5A46D]/70 text-[#E5D2A4] hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next invitation page"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#173B43]/90 border border-[#C5A46D]/70 text-[#E5D2A4] hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setFullScreenOpen(true)}
              aria-label="Zoom full screen invitation"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-[#173B43]/90 border border-[#C5A46D]/70 text-[#E5D2A4] hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="font-gu-serif text-base font-bold text-[#641E32]">
                {currentPage.titleGujarati}{' '}
                <span className="font-display text-xs text-[#8F6B35] font-normal ml-1">
                  ({currentPage.titleEnglish})
                </span>
              </p>
              <p className="text-xs text-[#49302D]/85 mt-0.5">{currentPage.caption}</p>
            </div>

            <div className="flex items-center gap-1.5">
              {invitationPages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  aria-label={`Select page ${idx + 1}: ${p.titleEnglish}`}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-display font-bold transition-all cursor-pointer ${
                    idx === pageIdx
                      ? 'bg-[#641E32] text-[#E5D2A4]'
                      : 'bg-[#E8DCC8] text-[#49302D] hover:bg-[#C5A46D]/45'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons: View Full, Download PDF, Share */}
      <div className="mt-7 pt-5 border-t border-[#C5A46D]/40 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setFullScreenOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#641E32] text-[#641E32] hover:bg-[#641E32] hover:text-[#FFF9EF] font-display text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>View Full Invitation</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.16em] uppercase shadow-md hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{downloadingPdf ? 'Preparing PDF...' : 'Download Invitation'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173B43] text-[#E5D2A4] hover:bg-[#102A30] font-display text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
        >
          {sharedCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{sharedCopied ? 'Link Copied!' : 'Share Invitation'}</span>
        </button>
      </div>

      {/* Fullscreen Zoom Modal */}
      {fullScreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Full Invitation View"
        >
          <button
            type="button"
            onClick={() => setFullScreenOpen(false)}
            aria-label="Close full invitation view"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous page"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[88vh] flex flex-col items-center">
            <img
              src={currentPage.imageUrl}
              alt={currentPage.titleEnglish}
              className="max-h-[78vh] w-auto object-contain rounded-lg border border-[#C5A46D]/60 shadow-2xl"
            />
            <p className="mt-3 font-gu-serif text-sm sm:text-base text-[#E5D2A4] text-center">
              {currentPage.titleGujarati} — Page {pageIdx + 1} / {invitationPages.length}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next page"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </motion.div>
  );
};
