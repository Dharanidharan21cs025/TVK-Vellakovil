'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Play,
  Users,
  Layers,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

interface FeaturedSlide {
  id: string;
  tagTa: string;
  tagEn: string;
  titleTa: string;
  titleEn: string;
  descTa: string;
  descEn: string;
  image: string;
  heroImage: string;
  objectPosition?: string;
  isTemple?: boolean;
  href?: string;
}

const FEATURED_SLIDES: FeaturedSlide[] = [
  {
    id: 'community',
    tagTa: 'மக்கள் ஒற்றுமை',
    tagEn: 'FEATURED MISSION',
    titleTa: 'அனைவருக்குமான சமநீதி',
    titleEn: 'Unity & People Empowerment',
    descTa: 'உழவர், நெசவாளர், மாணவர், மருத்துவர் மற்றும் இளைஞர்களின் கூட்டு முன்னேற்றம்.',
    descEn: 'Advancing farmers, weavers, students, healthcare, and youth together across Vellakovil East.',
    image: '/images/hero-tamilnadu-people.jpg',
    heroImage: '/images/hero-tamilnadu-people.jpg',
    objectPosition: 'object-[center_20%] lg:object-[72%_20%]',
    href: '/wings',
  },
  {
    id: 'temples',
    tagTa: 'முக்கிய திருத்தலங்கள்',
    tagEn: 'FEATURED HERITAGE',
    titleTa: 'மயிலரங்கம் & மங்களப்பட்டி',
    titleEn: 'Mayilarangam & Mangalapatti',
    descTa: 'கொங்கு மண்ணின் பல நூற்றாண்டுகால ஆன்மீகப் பாரம்பரியமும் கிராமிய ஒற்றுமையும்.',
    descEn: 'Ancient spiritual shrines preserving centuries of Kongu heritage and rural unity.',
    image: '/images/banner-temple.png',
    heroImage: '/images/banner-temple.png',
    objectPosition: 'object-center',
    isTemple: true,
  },
  {
    id: 'village',
    tagTa: 'மாணவர் & கிராமம்',
    tagEn: 'FEATURED OUTREACH',
    titleTa: 'அரசுப் பள்ளி கல்வி உதவி',
    titleEn: 'Rural Student Support',
    descTa: 'வேலம்பாளையம் மற்றும் VK வலசு பள்ளி மாணவர்களுக்கு கல்வி உபகரணங்கள் வழங்குதல்.',
    descEn: 'Providing notebooks, stationery kits, and guidance for rural school students.',
    image: '/images/banner-village-culture.png',
    heroImage: '/images/banner-village-culture.png',
    objectPosition: 'object-center',
    href: '/activities',
  },
  {
    id: 'weavers',
    tagTa: 'நெசவாளர் நலன்',
    tagEn: 'FEATURED WING',
    titleTa: 'விசைத்தறி & கைத்தறி நெசவு',
    titleEn: 'Kongu Textile Weavers',
    descTa: 'வெள்ளக்கோவில் விசைத்தறி தொழிலாளர்களின் வாழ்வாதாரம் மற்றும் மருத்துவ முகாம்கள்.',
    descEn: 'Supporting local powerloom weaving families with welfare advocacy and health camps.',
    image: '/images/tamilnadu-kaithari-weaving.jpg',
    heroImage: '/images/tamilnadu-kaithari-weaving.jpg',
    objectPosition: 'object-center',
    href: '/activities',
  },
];

interface HeroEditorialShowcaseProps {
  registeredCount: number;
  onOpenTempleModal: () => void;
}

export default function HeroEditorialShowcase({
  registeredCount,
  onOpenTempleModal,
}: HeroEditorialShowcaseProps) {
  const { t, language } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = FEATURED_SLIDES[slideIndex];
  const totalSlides = FEATURED_SLIDES.length;

  // Auto-animate smoothly through all hero images every 4.5s (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      className="relative bg-[#F3F0EA] text-[#1D1916] overflow-hidden border-b border-stone-300/70"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated Crossfading Multi-Image Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {FEATURED_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <img
              key={slide.id}
              src={slide.heroImage}
              alt={language === 'ta' ? slide.titleTa : slide.titleEn}
              className={`absolute inset-0 w-full h-full object-cover ${
                slide.objectPosition || 'object-center'
              } transition-all duration-1000 ease-out ${
                isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          );
        })}
        {/* Soft Architectural Warm-Cream Mist strictly on left for typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F3F0EA]/95 via-[#F3F0EA]/70 lg:via-[#F3F0EA]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F3F0EA]/65 via-transparent to-[#1C1815]/30" />
      </div>

      {/* Main Content Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10 relative z-10 flex flex-col justify-between min-h-[82vh] lg:min-h-[86vh] gap-10">
        
        {/* ===============================================================
            TOP EDITORIAL ROW (Left Typography + Right Minimal Pillar List)
           =============================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pt-2">
          
          {/* Left Hero Editorial Copy & CTAs */}
          <div className="max-w-xl space-y-5 text-left">
            {/* Spaced Eyebrow Breadcrumb */}
            <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-stone-600 font-semibold">
              {t(
                'வெள்ளக்கோவில் கிழக்கு  —  காங்கேயம்  —  28 அணிகள்',
                'VELLAKOVIL EAST  —  KANGEYAM  —  28 WINGS'
              )}
            </p>

            {/* Two-Tone Editorial Serif Headline */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-[4.25rem] font-serif font-normal tracking-tight leading-[1.08] text-[#1A1613] ${
                language === 'ta' ? 'font-tamil' : ''
              }`}
            >
              <span>{t('மக்களுக்கான', 'People Politics')}</span>
              <br />
              <span>{t('நல்லரசியல்', 'That ')}</span>
              <span className="text-[#8B1E1E] font-normal italic">
                {t('மண்ணின் விடியல்', 'Inspire')}
              </span>
            </h1>

            {/* Clean Subtitle */}
            <p className="text-xs sm:text-sm text-stone-700 max-w-md leading-relaxed font-normal">
              {t(
                'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் உழவர் நலன், சமூக நீதி மற்றும் 28 அணிகளின் நேரடி மக்கள் சேவை களம்.',
                'Building meaningful grassroots service uniting farmers welfare, civic grievance resolution, and 28 wings across Vellakovil East.'
              )}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#221E1B] hover:bg-[#8B1E1E] text-white font-bold text-xs shadow-md transition-colors duration-200"
              >
                <span>{t('உறுப்பினர் சேர்க்கை', 'Join TVK Union')}</span>
                <ArrowRight size={14} />
              </Link>

              <Link
                href="/activities"
                className="inline-flex items-center gap-2.5 group text-xs font-bold text-[#1D1916] hover:text-[#8B1E1E] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-stone-500/70 bg-white/70 backdrop-blur-sm flex items-center justify-center group-hover:border-[#8B1E1E] group-hover:bg-white transition-colors shadow-xs">
                  <Play size={13} className="fill-current ml-0.5" />
                </span>
                <span>{t('களப்பணிகள் காண்க', 'Explore Activities')}</span>
              </Link>
            </div>
          </div>

          {/* Right Vertical Minimalist Pillars */}
          <div className="hidden lg:block pt-2">
            <div className="border-l border-stone-500/40 pl-4 space-y-1.5 text-left text-[10px] font-mono uppercase tracking-[0.2em] text-stone-700 font-semibold">
              <div>{t('சமத்துவம்', 'EGALITARIAN')}</div>
              <div>{t('வேளாண்மை', 'AGRICULTURE')}</div>
              <div>{t('கல்வி நலன்', 'EDUCATION')}</div>
              <div>{t('மக்கள் சேவை', 'GRASSROOTS')}</div>
            </div>
          </div>
        </div>

        {/* ===============================================================
            BOTTOM 3-CARD BENTO DOCK ROW
           =============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch pt-4">
          
          {/* CARD 1: FEATURED SPOTLIGHT CARD (Clean thumbnail without + avatar stack) */}
          <div className="lg:col-span-5 bg-[#FAF8F4]/95 backdrop-blur-md border border-white/80 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row gap-4 items-stretch justify-between text-left">
            
            {/* Left Clean Thumbnail */}
            <div className="relative w-full sm:w-44 h-40 sm:h-auto min-h-[150px] rounded-2xl overflow-hidden bg-stone-200 shrink-0">
              <img
                src={currentSlide.image}
                alt={language === 'ta' ? currentSlide.titleTa : currentSlide.titleEn}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />

              {/* Top-left Pill Badge */}
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#1D1916] font-mono font-bold text-[9px] uppercase tracking-wider shadow-xs">
                {language === 'ta' ? currentSlide.tagTa : currentSlide.tagEn}
              </span>
            </div>

            {/* Right Text & Carousel Controls */}
            <div className="flex-1 flex flex-col justify-between space-y-3 py-0.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-end text-[10px] font-mono text-stone-500 font-semibold">
                  0{slideIndex + 1} / 0{totalSlides}
                </div>

                <h3
                  className={`text-base font-serif font-bold text-[#1A1613] leading-snug ${
                    language === 'ta' ? 'font-tamil' : ''
                  }`}
                >
                  {language === 'ta' ? currentSlide.titleTa : currentSlide.titleEn}
                </h3>

                <p className="text-[11px] text-stone-600 leading-relaxed line-clamp-2">
                  {language === 'ta' ? currentSlide.descTa : currentSlide.descEn}
                </p>

                {currentSlide.isTemple ? (
                  <button
                    type="button"
                    onClick={onOpenTempleModal}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8B1E1E] hover:text-[#1A1613] transition-colors pt-1 cursor-pointer"
                  >
                    <span>{t('கோயில் விவரம் காண்க', 'View Temple Details')}</span>
                    <ArrowRight size={12} />
                  </button>
                ) : (
                  <Link
                    href={currentSlide.href || '/activities'}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8B1E1E] hover:text-[#1A1613] transition-colors pt-1"
                  >
                    <span>{t('மேலும் அறிய', 'View Details')}</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
              </div>

              {/* Bottom Progress Dashes & Arrows */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1">
                  {FEATURED_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Select ${s.titleEn}`}
                      className={`h-1 rounded-full transition-all cursor-pointer ${
                        idx === slideIndex
                          ? 'w-5 bg-[#221E1B]'
                          : 'w-2 bg-stone-300 hover:bg-stone-400'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Featured Item"
                    className="w-8 h-8 rounded-full border border-stone-300 hover:border-stone-500 text-stone-700 flex items-center justify-center transition-colors cursor-pointer bg-white"
                  >
                    <ArrowLeft size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Featured Item"
                    className="w-8 h-8 rounded-full bg-[#221E1B] hover:bg-[#8B1E1E] text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: FROSTED STATS BAR (3 Columns with Dividers) */}
          <div className="lg:col-span-4 bg-[#EAE6DF]/90 backdrop-blur-md border border-white/60 rounded-3xl px-5 py-6 shadow-xl flex items-center">
            <div className="grid grid-cols-3 divide-x divide-stone-400/40 w-full text-left">
              
              {/* Stat 1 */}
              <div className="pr-3 space-y-1.5">
                <Layers size={16} className="text-stone-700" />
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1613] leading-none">
                  28
                </div>
                <div className="text-[10px] text-stone-600 font-medium leading-tight">
                  {t('சிறப்பு அணிகள்', 'Welfare Wings')}
                </div>
              </div>

              {/* Stat 2 */}
              <div className="px-3 space-y-1.5">
                <Users size={16} className="text-stone-700" />
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1613] leading-none">
                  {registeredCount}
                </div>
                <div className="text-[10px] text-stone-600 font-medium leading-tight">
                  {t('பதிவுசெய்த தோழர்கள்', 'Active Cadres')}
                </div>
              </div>

              {/* Stat 3 */}
              <div className="pl-3 space-y-1.5">
                <MapPin size={16} className="text-stone-700" />
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1613] leading-none">
                  24
                </div>
                <div className="text-[10px] text-stone-600 font-medium leading-tight">
                  {t('வார்டுகள் (2 ஊராட்சி)', 'Wards Covered')}
                </div>
              </div>

            </div>
          </div>

          {/* CARD 3: DARK ESPRESSO / CHARCOAL VISION CARD */}
          <Link
            href="/register"
            className="lg:col-span-3 bg-[#1E1A17]/95 hover:bg-[#14110F] backdrop-blur-md border border-white/15 text-white rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-5 text-left group transition-colors duration-200"
          >
            {/* Top Row: Circular Leader Photo + White Arrow Pill */}
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-tvkYellow-400/90 bg-tvkYellow-400 shrink-0 shadow-md">
                <img
                  src="/images/tvk-vijay-emblem.png"
                  alt="TVK Thalapathy Vijay"
                  className="w-full h-full object-cover scale-[1.08]"
                />
              </div>

              <span className="w-9 h-9 rounded-full bg-white text-[#1E1A17] group-hover:bg-tvkYellow-400 group-hover:text-tvkRed-950 flex items-center justify-center transition-colors shadow-sm shrink-0">
                <ArrowUpRight size={16} />
              </span>
            </div>

            {/* Bottom Title & Tagline */}
            <div className="space-y-1.5">
              <h3
                className={`text-base sm:text-lg font-serif font-bold text-white leading-snug ${
                  language === 'ta' ? 'font-tamil' : ''
                }`}
              >
                {t('தளபதியோடு கைகோர்க்க', 'Bring Change To Life')}
              </h3>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                {t(
                  'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தில் இணைந்து மக்கள் பணியாற்ற வாருங்கள்.',
                  'Join hands across Vellakovil East to serve our villages with integrity.'
                )}
              </p>
              <div className="pt-1 w-10 h-[2px] bg-stone-600 group-hover:bg-tvkYellow-400 transition-colors rounded-full" />
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}
