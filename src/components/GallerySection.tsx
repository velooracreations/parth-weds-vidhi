import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { RoyalDivider } from './RoyalDivider';
import { Tilt3DCard } from './Tilt3DCard';

export const GallerySection: React.FC = () => {
  const { gallery } = useWeddingData();
  const [activeCategory, setActiveCategory] = useState<'all' | 'royal-artwork' | 'original-kankotri'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleGallery =
    activeCategory === 'all'
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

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
            Royal Artworks &amp; Archives
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32]">
            Moments Of Celebration
          </h2>
          <RoyalDivider tone="gold-on-ivory" label="શાહી ચિત્રો અને કંકોતરી સંગ્રહ" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {(
            [
              ['all', 'All Treasures'],
              ['royal-artwork', 'Royal Paintings'],
              ['original-kankotri', 'Original Kankotri'],
            ] as const
          ).map(([catId, label]) => (
            <button
              key={catId}
              type="button"
              onClick={() => {
                setSelectedIndex(null);
                setActiveCategory(catId);
              }}
              className={`px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                activeCategory === catId
                  ? 'bg-[#641E32] text-[#E5D2A4] shadow-md'
                  : 'bg-[#FFF9EF] border border-[#C5A46D]/60 text-[#49302D] hover:border-[#641E32]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Curated Masonry Exhibition */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleGallery.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <Tilt3DCard intensity={6} className="rounded-2xl">
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group relative block w-full rounded-2xl overflow-hidden border-2 border-[#C5A46D]/70 bg-[#173B43] shadow-lg hover:shadow-2xl transition-all duration-300 text-left cursor-pointer"
                >
                  <div className="overflow-hidden bg-[#173B43]">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 bg-[#FFFDF8] border-t border-[#C5A46D]/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-gu-serif text-sm font-bold text-[#641E32]">
                        {item.title_gujarati || item.title}
                      </p>
                      <p className="text-[11px] font-display uppercase tracking-wider text-[#8F6B35]">
                        {item.title}
                      </p>
                    </div>
                    <ZoomIn className="w-4 h-4 text-[#641E32] shrink-0" />
                  </div>
                </button>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Swipeable Lightbox */}
      {selectedIndex !== null && visibleGallery[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[88vh] flex flex-col items-center">
            <img
              src={visibleGallery[selectedIndex].image_url}
              alt={visibleGallery[selectedIndex].title}
              className="max-h-[78vh] w-auto max-w-full object-contain rounded-lg border border-[#C5A46D]/60 shadow-2xl"
            />
            <p className="mt-3 font-gu-serif text-sm sm:text-base text-[#E5D2A4] text-center">
              {visibleGallery[selectedIndex].title_gujarati || visibleGallery[selectedIndex].title}{' '}
              ({selectedIndex + 1}/{visibleGallery.length})
            </p>
          </div>

          <button
            type="button"
            onClick={nextImage}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
