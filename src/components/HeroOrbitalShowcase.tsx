'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Users, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

interface HeroSlide {
  id: string;
  image: string;
  imagePos?: string;
  titleTa: string;
  titleEn: string;
  subtitleTa: string;
  subtitleEn: string;
  isTemple?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'farming',
    image: '/images/banner-farming.png',
    imagePos: 'object-center',
    titleTa: 'விவசாயம் & கால்நடை',
    titleEn: 'Kangeyam Agriculture',
    subtitleTa: 'உழவர் வாழ்வாதாரம்',
    subtitleEn: 'Farmers Lifeline',
  },
  {
    id: 'temples',
    image: '/images/banner-temple.png',
    imagePos: 'object-center',
    titleTa: 'மயிலரங்கம் & மங்களப்பட்டி',
    titleEn: 'Mayilarangam & Mangalapatti',
    subtitleTa: 'ஆன்மீகத் திருத்தலங்கள்',
    subtitleEn: 'Sacred Temples',
    isTemple: true,
  },
  {
    id: 'village',
    image: '/images/banner-village-culture.png',
    imagePos: 'object-center',
    titleTa: 'கிராமிய பண்பாடு',
    titleEn: 'Village Heritage',
    subtitleTa: 'வேலம்பாளையம் & VK வலசு',
    subtitleEn: 'Rural Community',
  },
  {
    id: 'weavers',
    image: '/images/tamilnadu-kaithari-weaving.jpg',
    imagePos: 'object-center',
    titleTa: 'விசைத்தறி & நெசவு',
    titleEn: 'Kongu Weavers',
    subtitleTa: 'தொழிலாளர் நலன்',
    subtitleEn: 'Handloom Pride',
  },
  {
    id: 'leader',
    image: '/images/thalapathy-vijay-official.jpg',
    imagePos: 'object-top',
    titleTa: 'தலைவர் தளபதி விஜய்',
    titleEn: 'Thalapathy Vijay',
    subtitleTa: 'மக்களுக்கான நல்லரசியல்',
    subtitleEn: 'People Leadership',
  },
];

// Shortest wrapped offset in [-2, -1, 0, +1, +2]
function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  const half = Math.floor(total / 2);
  return ((index - activeIndex + total + half) % total) - half;
}

// ")" arc matching the reference video: center sits rightmost, outer items curve leftward with zero vertical/label overlap
function getSlotStyle(offset: number) {
  switch (offset) {
    case -2:
      return { x: -72, y: -234, size: 80, opacity: 0.88, zIndex: 10 };
    case -1:
      return { x: -24, y: -134, size: 104, opacity: 0.95, zIndex: 20 };
    case 0:
      return { x: 12, y: 0, size: 148, opacity: 1, zIndex: 30 };
    case 1:
      return { x: -24, y: 134, size: 104, opacity: 0.95, zIndex: 20 };
    case 2:
    default:
      return { x: -72, y: 234, size: 80, opacity: 0.88, zIndex: 10 };
  }
}

interface HeroOrbitalShowcaseProps {
  registeredCount: number;
  isModalOpen: boolean;
  onOpenTempleModal: () => void;
}

export default function HeroOrbitalShowcase({
  registeredCount,
  isModalOpen,
  onOpenTempleModal,
}: HeroOrbitalShowcaseProps) {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prevActiveRef = useRef(0);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    prevActiveRef.current = activeIndex;
  }, [activeIndex]);

  // Auto-advance every 3.8s, pause on hover or modal open
  useEffect(() => {
    if (isPaused || isModalOpen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, isModalOpen, total]);

  const activeSlide = HERO_SLIDES[activeIndex];

  const handleCardClick = (idx: number, slide: HeroSlide) => {
    if (idx === activeIndex) {
      if (slide.isTemple) {
        onOpenTempleModal();
      }
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <section
      className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-center text-white overflow-hidden bg-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-bleed Crossfading Panoramic Background */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={language === 'ta' ? slide.titleTa : slide.titleEn}
              className={`absolute inset-0 w-full h-full object-cover ${
                slide.imagePos || 'object-center'
              } transition-all duration-1000 ease-out ${
                isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          );
        })}
        {/* Editorial vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#100303] via-black/45 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/20" />
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Union Tag Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-white/95">
              <span className="px-2 py-0.5 rounded-full bg-white text-slate-950 font-extrabold text-[10px]">
                {t('புதியது', 'New')}
              </span>
              <span>{t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}</span>
              <span className="text-white/30">•</span>
              <span className="text-tvkYellow-300 font-mono">
                {t('காங்கேயம்', 'Kangeyam')}
              </span>
            </div>

            {/* Grand Editorial Serif Headline */}
            <div className="space-y-2">
              <h1
                className={`text-4xl sm:text-6xl lg:text-[4.25rem] font-serif font-normal text-white tracking-tight leading-[1.12] ${
                  language === 'ta' ? 'font-tamil' : ''
                }`}
              >
                <span>{t('மக்களுக்கான நல்லரசியல்,', 'People-First Politics,')}</span>
                <br />
                <span className="italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-tvkYellow-300 via-amber-200 to-white">
                  {t('மண்ணின் முன்னேற்றம்!', 'Progress of Our Soil!')}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed font-normal">
              {t(
                'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் மக்கள் நல்வாழ்வு, உழவர் வாழ்வாதாரப் பாதுகாப்பு மற்றும் 28 அணிகளின் நேரடி மக்கள் சேவை களம்.',
                'Discover genuine grassroots empowerment uniting farmers welfare, civic grievance redressal, and 28 specialized wings across Vellakovil East.'
              )}
            </p>

            {/* Primary CTA Buttons & Live Cadres Count */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tvkYellow-400 hover:bg-tvkYellow-500 text-tvkRed-950 font-extrabold text-xs shadow-xl transition-colors duration-200 cursor-pointer"
              >
                <Users size={15} />
                <span>{t('உறுப்பினர் சேர்க்கை', 'Join as TVK Member')}</span>
                <ArrowUpRight size={14} />
              </Link>

              <button
                type="button"
                onClick={onOpenTempleModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-white font-bold text-xs transition-colors duration-200 cursor-pointer"
              >
                <Sparkles size={14} className="text-tvkYellow-300" />
                <span>{t('கோயில்கள் வரலாறு', 'Temples Heritage')}</span>
              </button>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="font-mono font-bold text-tvkYellow-300">
                  {registeredCount.toLocaleString()}
                </span>
                <span className="text-slate-300 text-[11px]">
                  {t('பதிவுசெய்த தோழர்கள்', 'Registered Cadres')}
                </span>
              </div>
            </div>

            {/* Active Slide Indicator */}
            <div className="pt-1 flex items-center gap-2 text-[11px] font-mono text-white/80">
              <span className="w-6 h-[1px] bg-tvkYellow-400" />
              <span className="text-tvkYellow-300 font-bold">
                0{activeIndex + 1} / 0{total}
              </span>
              <span>—</span>
              <span className="text-white font-semibold">
                {language === 'ta' ? activeSlide.titleTa : activeSlide.titleEn}
              </span>
              {activeSlide.isTemple && (
                <button
                  type="button"
                  onClick={onOpenTempleModal}
                  className="ml-2 px-2.5 py-0.5 rounded-full bg-tvkYellow-400/20 border border-tvkYellow-400/50 text-tvkYellow-300 hover:bg-tvkYellow-400 hover:text-tvkRed-950 transition text-[10px] font-bold cursor-pointer"
                >
                  {t('விவரம் காண்க →', 'View Details →')}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Desktop Curved Orbital Circular Carousel (Overlap-Free) */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-center relative h-[560px] pr-8">
            <div className="relative w-[400px] h-full">
              {HERO_SLIDES.map((slide, idx) => {
                const offset = getWrappedOffset(idx, activeIndex, total);
                const prevOffset = getWrappedOffset(idx, prevActiveRef.current, total);
                // Suppress transform flight on nodes crossing the center gap
                const isWrapping = Math.abs(offset - prevOffset) > 2;
                const slot = getSlotStyle(offset);
                const isCenter = offset === 0;

                return (
                  <div
                    key={slide.id}
                    onClick={() => handleCardClick(idx, slide)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleCardClick(idx, slide);
                      }
                    }}
                    style={{
                      transform: `translate3d(${slot.x}px, calc(${slot.y}px - 50%), 0)`,
                      opacity: slot.opacity,
                      zIndex: slot.zIndex,
                      transition: isWrapping
                        ? 'opacity 350ms ease-out'
                        : 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease',
                    }}
                    className="absolute right-8 top-1/2 flex items-center justify-end cursor-pointer group select-none"
                    aria-label={language === 'ta' ? slide.titleTa : slide.titleEn}
                  >
                    {/* Label positioned strictly to the LEFT of non-active circles */}
                    <div
                      className={`text-right pr-4 transition-all duration-500 pointer-events-none ${
                        isCenter
                          ? 'opacity-0 -translate-x-2 w-0 overflow-hidden pr-0'
                          : 'opacity-100 translate-x-0 max-w-[185px]'
                      }`}
                    >
                      <p
                        className={`text-xs font-serif font-semibold text-white group-hover:text-tvkYellow-300 transition leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] truncate ${
                          language === 'ta' ? 'font-tamil' : ''
                        }`}
                      >
                        {language === 'ta' ? slide.titleTa : slide.titleEn}
                      </p>
                      <p className="text-[10px] text-white/80 font-mono truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                        {language === 'ta' ? slide.subtitleTa : slide.subtitleEn}
                      </p>
                    </div>

                    {/* Circular Thumbnail */}
                    <div
                      style={{
                        width: `${slot.size}px`,
                        height: `${slot.size}px`,
                        transition: isWrapping
                          ? 'none'
                          : 'width 850ms cubic-bezier(0.22, 1, 0.36, 1), height 850ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease',
                      }}
                      className={`relative rounded-full overflow-hidden shrink-0 ${
                        isCenter
                          ? 'ring-2 ring-white/95 shadow-[0_0_38px_rgba(255,255,255,0.28)]'
                          : 'ring-1 ring-white/45 group-hover:ring-tvkYellow-400 shadow-xl'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={language === 'ta' ? slide.titleTa : slide.titleEn}
                        className={`w-full h-full object-cover ${
                          slide.imagePos || 'object-center'
                        } group-hover:scale-105 transition-transform duration-700`}
                      />
                      {!isCenter && (
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      )}
                      {isCenter && slide.isTemple && (
                        <div className="absolute inset-x-0 bottom-2 flex justify-center">
                          <span className="px-2.5 py-0.5 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-extrabold text-[9px] font-mono shadow-lg flex items-center gap-1">
                            <span>{t('வரலாறு', 'DETAILS')}</span>
                            <ArrowRight size={9} />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Horizontal Circular Selector */}
          <div className="flex lg:hidden col-span-1 flex-col gap-3 pt-2">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleCardClick(idx, slide)}
                    className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-full border transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white/15 border-tvkYellow-400 shadow-lg'
                        : 'bg-black/40 border-white/15 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full overflow-hidden shrink-0 border ${
                        isActive ? 'border-tvkYellow-400' : 'border-white/30'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.titleEn}
                        className={`w-full h-full object-cover ${slide.imagePos || 'object-center'}`}
                      />
                    </div>
                    <div className="text-left pr-1.5">
                      <span className="block text-[11px] font-bold text-white whitespace-nowrap">
                        {language === 'ta' ? slide.titleTa : slide.titleEn}
                      </span>
                      <span className="block text-[9px] text-tvkYellow-300 font-mono whitespace-nowrap">
                        {slide.isTemple && isActive
                          ? t('கிளிக் செய்க →', 'Tap for Info →')
                          : language === 'ta'
                          ? slide.subtitleTa
                          : slide.subtitleEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Far Right Edge Vertical Pagination Dots */}
      <div
        className="hidden sm:flex flex-col items-center gap-2.5 absolute right-4 md:right-7 top-1/2 -translate-y-1/2 z-30"
        aria-label="Hero slide pagination"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${slide.titleEn}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-2.5 h-2.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] scale-110'
                  : 'w-2 h-2 bg-white/40 hover:bg-white/75'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
