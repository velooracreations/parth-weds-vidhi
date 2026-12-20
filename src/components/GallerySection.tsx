import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import {
  sanskritBrand,
  sanskritGalleryTitlesById,
  toDevanagariDigits,
} from '../data/sanskritData';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const GallerySection: React.FC = () => {
  const { gallery } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleGallery = gallery;

  useEffect(() => {
    visibleGallery.forEach((item) => {
      if (!item.image_url) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = item.image_url;
      img.decode?.().catch(() => {});
    });
  }, [visibleGallery]);

  const openLightbox = (idx: number) => setSelectedIndex(idx);
  const closeLightbox = () => setSelectedIndex(null);

  const nextImage = () => {
    if (selectedIndex === null || visibleGallery.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % visibleGallery.length);
  };

  const prevImage = () => {
    if (selectedIndex === null || visibleGallery.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + visibleGallery.length) % visibleGallery.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, visibleGallery.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prevImage();
    else if (diff < -50) nextImage();
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F7EEDF] text-[#49302D]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#641E32] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32]">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-ivory" label={t.divider} />
        </div>

        {/* Category Filter Header */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          <span className="px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-[0.16em] bg-[#641E32] text-[#E5D2A4] shadow-md">
            {t.badge} ({lang === 'sa' ? toDevanagariDigits(visibleGallery.length) : visibleGallery.length})
          </span>
        </div>

        {/* Balanced Editorial Bento / Uniform Exhibition Grid */}
        <div
          className={
            visibleGallery.length === 5
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {visibleGallery.map((item, idx) => {
            const isFiveBento = visibleGallery.length === 5;
            const spanClass = isFiveBento
              ? idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                ? 'sm:col-span-2 lg:col-span-2'
                : 'lg:col-span-2'
              : '';
            const aspectClass =
              isFiveBento && idx < 2 ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[4/3]';

            const saItem = lang === 'sa' ? sanskritGalleryTitlesById[item.id] : undefined;
            const displayTitle =
              lang === 'sa'
                ? saItem?.title ?? item.title_gujarati ?? item.title
                : item.title_gujarati || item.title;
            const displaySub =
              lang === 'sa' ? saItem?.subtitle ?? '' : item.title;

            return (
              <div key={item.id} className={`${spanClass} cinema-3d-rise`}>
                <Tilt3DCard intensity={6} className="h-full rounded-2xl">
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    className="group relative flex flex-col w-full h-full rounded-2xl overflow-hidden border-2 border-[#C5A46D]/70 bg-[#173B43] shadow-lg hover:shadow-2xl transition-all duration-300 text-left cursor-pointer"
                  >
                    <div className={`w-full ${aspectClass} overflow-hidden bg-[#173B43]`}>
                      <img
                        src={item.image_url}
                        alt={displayTitle}
                        loading="eager"
                        decoding="async"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-auto p-4 bg-[#FFFDF8] border-t border-[#C5A46D]/40">
                      <p className="font-gu-serif text-sm font-bold text-[#641E32]">
                        {displayTitle}
                      </p>
                      {displaySub && (
                        <p className="text-[11px] font-display uppercase tracking-wider text-[#8F6B35]">
                          {displaySub}
                        </p>
                      )}
                    </div>
                  </button>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Swipeable Lightbox rendered in document.body to escape 3D perspective */}
      {selectedIndex !== null &&
        visibleGallery[selectedIndex] &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Lightbox"
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close gallery"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#641E32] border border-[#E5D2A4]/80 text-[#FFF9EF] hover:bg-[#4A1424] shadow-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span className="font-display text-[11px] font-bold uppercase tracking-wider">
                {lang === 'sa' ? sanskritBrand.lightboxClose : 'Close'}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 border border-[#C5A46D]/60 text-white hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[86vh] flex flex-col items-center px-8 sm:px-14"
            >
              <img
                src={visibleGallery[selectedIndex].image_url}
                alt={visibleGallery[selectedIndex].title}
                className="max-h-[74vh] w-auto max-w-full object-contain rounded-lg border border-[#C5A46D]/60 shadow-2xl"
              />
              <p className="mt-3 font-gu-serif text-sm sm:text-base text-[#E5D2A4] text-center">
                {lang === 'sa'
                  ? sanskritGalleryTitlesById[visibleGallery[selectedIndex].id]?.title ??
                    visibleGallery[selectedIndex].title_gujarati ??
                    visibleGallery[selectedIndex].title
                  : visibleGallery[selectedIndex].title_gujarati ||
                    visibleGallery[selectedIndex].title}{' '}
                (
                {lang === 'sa'
                  ? `${toDevanagariDigits(selectedIndex + 1)}/${toDevanagariDigits(visibleGallery.length)}`
                  : `${selectedIndex + 1}/${visibleGallery.length}`}
                )
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 border border-[#C5A46D]/60 text-white hover:bg-[#641E32] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>,
          document.body
        )}
    </section>
  );
};
