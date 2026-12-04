import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  EXPERIENCE_SPACES_GALLERY,
  GallerySpace,
  SPACE_GALLERY_TABS,
  SpaceGalleryCategory,
  TabId,
} from '../data/veloraData';
import { MagneticButton } from './MagneticButton';
import { Reveal, SplitTextReveal } from './Reveal';
import { SmartImage } from './SmartImage';
import { TiltFrame } from './TiltFrame';

interface SpacesGalleryProps {
  onNavigate: (tab: TabId) => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SpacesGallery({ onNavigate }: SpacesGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<SpaceGalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredSpaces: GallerySpace[] =
    activeCategory === 'all'
      ? EXPERIENCE_SPACES_GALLERY
      : EXPERIENCE_SPACES_GALLERY.filter(
          (space) => space.category === activeCategory,
        );

  const safeIndex =
    selectedIndex < filteredSpaces.length ? selectedIndex : 0;
  const activeSpace = filteredSpaces[safeIndex] ?? EXPERIENCE_SPACES_GALLERY[0];

  const handleCategoryChange = (category: SpaceGalleryCategory) => {
    setActiveCategory(category);
    setSelectedIndex(0);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? filteredSpaces.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev >= filteredSpaces.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === 0 ? filteredSpaces.length - 1 : prev - 1,
        );
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev >= filteredSpaces.length - 1 ? 0 : prev + 1,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, filteredSpaces.length]);

  const formatCounter = (idx: number, total: number) =>
    `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      aria-label="Spaces and Architecture Gallery"
      className="max-w-6xl w-full mx-auto px-5 sm:px-6 py-10 flex flex-col gap-6"
    >
      {/* Header & Filter Controls */}
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#C6A46A]/15 pb-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A46A]">
              The Architecture
            </span>
            <SplitTextReveal
              as="h2"
              className="font-serif text-3xl text-[#F2EDE4]"
              segments={[{ text: 'Terrace & Dining Spaces' }]}
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by space"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {SPACE_GALLERY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C6A46A] text-[#17191B]'
                      : 'bg-[#242629] text-[#A9A29A] border border-[#C6A46A]/20 hover:text-[#F2EDE4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Main Responsive Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-stretch">
        {/* Featured Stage Card */}
        <Reveal delay={0.08} className="lg:col-span-7 flex">
          <TiltFrame maxDeg={1.8} className="w-full flex">
            <div className="w-full rounded-2xl overflow-hidden bg-[#242629] border border-[#C6A46A]/25 flex flex-col shadow-xl">
              <div
                data-cursor="media"
                className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[380px] lg:flex-1 bg-[#101112] overflow-hidden group"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpace.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    className="w-full h-full"
                  >
                    <SmartImage
                      src={activeSpace.image}
                      alt={activeSpace.alt}
                      className="w-full h-full object-cover luxury-img-hover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#101112]/90 via-[#101112]/25 to-black/25 pointer-events-none" />

                {/* Top Controls Overlay */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-md bg-[#101112]/80 backdrop-blur-md border border-[#C6A46A]/25 text-[11px] font-medium text-[#F2EDE4] tabular-nums">
                    {formatCounter(safeIndex, filteredSpaces.length)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Expand ${activeSpace.title} photo`}
                    className="min-w-[40px] min-h-[40px] px-3 py-1.5 rounded-md bg-[#101112]/80 hover:bg-[#17191B] backdrop-blur-md border border-[#C6A46A]/30 text-[#C6A46A] text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">View Fullscreen</span>
                  </button>
                </div>

                {/* Prev / Next Navigation Arrows */}
                {filteredSpaces.length > 1 && (
                  <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous space"
                      className="pointer-events-auto w-11 h-11 rounded-full bg-[#101112]/80 hover:bg-[#17191B] backdrop-blur-md border border-[#C6A46A]/30 text-[#F2EDE4] hover:text-[#C6A46A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next space"
                      className="pointer-events-auto w-11 h-11 rounded-full bg-[#101112]/80 hover:bg-[#17191B] backdrop-blur-md border border-[#C6A46A]/30 text-[#F2EDE4] hover:text-[#C6A46A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1 pointer-events-none">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                    <span>{activeSpace.categoryLabel}</span>
                    <span aria-hidden="true" className="text-[#A9A29A]">
                      ·
                    </span>
                    <span className="text-[#CAC6BD]">{activeSpace.zone}</span>
                    <span aria-hidden="true" className="text-[#A9A29A]">
                      ·
                    </span>
                    <span className="text-[#CAC6BD]">{activeSpace.capacity}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F2EDE4]">
                    {activeSpace.title}
                  </h3>
                </div>
              </div>

              {/* Caption Details & Action Footer */}
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#242629]">
                <p className="text-sm text-[#A9A29A] leading-relaxed max-w-xl">
                  {activeSpace.description}
                </p>
                <MagneticButton className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(activeSpace.targetTab)}
                    className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-[11px] font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span>
                      {activeSpace.targetTab === 'reserve'
                        ? 'Book This Seating'
                        : 'Inquire for Event'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </MagneticButton>
              </div>
            </div>
          </TiltFrame>
        </Reveal>

        {/* Interactive Thumbnail Strip / Bento Selector */}
        <div className="lg:col-span-5 flex lg:grid lg:grid-cols-2 gap-3 overflow-x-auto lg:overflow-visible no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory">
          {filteredSpaces.map((space, index) => {
            const isActive = index === safeIndex;
            return (
              <Reveal
                key={space.id}
                delay={Math.min(index * 0.07, 0.28)}
                className="flex-none w-[66vw] max-w-[240px] sm:w-[220px] lg:w-auto lg:max-w-none snap-center flex"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={isActive}
                  data-cursor="media"
                  className={`group w-full text-left rounded-xl overflow-hidden bg-[#242629] transition-colors duration-300 flex flex-col cursor-pointer ${
                    isActive
                      ? 'border border-[#C6A46A] shadow-[0_8px_24px_-6px_rgba(198,164,106,0.28)]'
                      : 'border border-[#C6A46A]/15 opacity-85 hover:opacity-100 hover:border-[#C6A46A]/40'
                  }`}
                >
                  <div className="relative w-full aspect-[16/10] bg-[#101112] overflow-hidden">
                    <SmartImage
                      src={space.image}
                      alt={space.alt}
                      className="w-full h-full object-cover luxury-img-hover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#242629] via-transparent to-transparent" />
                  </div>
                  <div className="p-3.5 flex flex-col gap-1">
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                      {space.categoryLabel} · {space.zone}
                    </span>
                    <span className="font-serif text-base text-[#F2EDE4] leading-snug line-clamp-1">
                      {space.title}
                    </span>
                    <span className="text-xs text-[#A9A29A] line-clamp-1">
                      {space.capacity}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeSpace.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.32, ease: EASE_LUXURY }}
              className="w-full max-w-5xl rounded-2xl bg-[#17191B] border border-[#C6A46A]/30 overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="px-5 py-3.5 bg-[#101112] border-b border-[#C6A46A]/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-semibold text-[#C6A46A] tabular-nums shrink-0">
                    {formatCounter(safeIndex, filteredSpaces.length)}
                  </span>
                  <span aria-hidden="true" className="text-[#A9A29A]">
                    ·
                  </span>
                  <span className="font-serif text-lg text-[#F2EDE4] truncate">
                    {activeSpace.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen gallery"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#A9A29A] hover:text-[#F2EDE4] hover:bg-[#242629] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[65vh] bg-[#101112] overflow-hidden">
                <SmartImage
                  src={activeSpace.image}
                  alt={activeSpace.alt}
                  className="w-full h-full object-cover"
                />

                {filteredSpaces.length > 1 && (
                  <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="pointer-events-auto w-11 h-11 rounded-full bg-[#101112]/85 hover:bg-[#17191B] border border-[#C6A46A]/35 text-[#F2EDE4] hover:text-[#C6A46A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="pointer-events-auto w-11 h-11 rounded-full bg-[#101112]/85 hover:bg-[#17191B] border border-[#C6A46A]/35 text-[#F2EDE4] hover:text-[#C6A46A] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#17191B]">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A46A]">
                    {activeSpace.categoryLabel} · {activeSpace.zone} ·{' '}
                    {activeSpace.capacity}
                  </span>
                  <p className="text-sm text-[#CAC6BD] max-w-2xl">
                    {activeSpace.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    onNavigate(activeSpace.targetTab);
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#C6A46A] hover:bg-[#d8b87f] text-[#17191B] text-[11px] font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>
                    {activeSpace.targetTab === 'reserve'
                      ? 'Reserve This Space'
                      : 'Request Private Event'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
