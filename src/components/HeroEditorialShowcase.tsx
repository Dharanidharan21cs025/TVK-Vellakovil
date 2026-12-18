'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Users,
  Layers,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { SiteLogo } from '@/components/ui/SiteLogo';
import { getSiteMedia } from '@/services/mediaService';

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

const DEFAULT_SLIDES: FeaturedSlide[] = [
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
  const [slides, setSlides] = useState<FeaturedSlide[]>(DEFAULT_SLIDES);

  useEffect(() => {
    const media = getSiteMedia();
    setSlides((prev) =>
      prev.map((slide) => {
        if (slide.id === 'temples' && media.bannerTemple) {
          return { ...slide, image: media.bannerTemple, heroImage: media.bannerTemple };
        }
        if (slide.id === 'village' && media.bannerCulture) {
          return { ...slide, image: media.bannerCulture, heroImage: media.bannerCulture };
        }
        return slide;
      })
    );
  }, []);

  const currentSlide = slides[slideIndex];
  const totalSlides = slides.length;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (isPaused || motion.matches) return;
    const timer = setInterval(() => {
      if (!document.hidden && !motion.matches && document.querySelector('.editorial-hero')!.getBoundingClientRect().bottom > 0) {
        setSlideIndex((prev) => (prev + 1) % totalSlides);
      }
    }, 7000);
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
      className="editorial-hero immersive-hero relative bg-white text-zinc-900 overflow-hidden"
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false); }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Crossfading Multi-Image Background */}
      <div className="hero-art absolute z-0 pointer-events-none">
        {slides.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <img
              key={slide.id}
              decoding="async"
              fetchPriority={idx === 0 ? "high" : "low"}
              src={slide.heroImage}
              alt={language === 'ta' ? slide.titleTa : slide.titleEn}
              className={`absolute inset-0 w-full h-full object-cover ${
                slide.objectPosition || 'object-center'
              } transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}
        {/* Clean White Mist on Left for Crisp Typography Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 lg:via-white/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-tvkRed-950/35" />
      </div>

      {/* Main Content Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12 relative z-10 flex flex-col justify-between min-h-[720px] lg:min-h-[740px] gap-10">
        {/* TOP EDITORIAL ROW */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pt-2">
          <div className="max-w-xl space-y-5 text-left animate-heroBeacon">
            <p className="text-xs sm:text-sm uppercase tracking-[0.04em] text-tvkRed-700 font-medium">
              {t(
                'வெள்ளக்கோவில் கிழக்கு  •  காங்கேயம்  •  28 அணிகள்',
                'VELLAKOVIL EAST  •  KANGEYAM  •  28 WINGS'
              )}
            </p>

            <h1
              className={`font-medium tracking-tight text-zinc-900 ${
                language === 'ta'
                  ? 'font-tamil text-3xl sm:text-4xl lg:text-[2.8rem] leading-[1.5]'
                  : 'font-english text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.2]'
              }`}
            >
              <span>{t('மக்களுக்கான', 'People Politics')}</span>
              <br />
              <span>{t('நல்லரசியல் ', 'That ')}</span>
              <span className={`text-tvkRed-700 font-semibold ${language === 'ta' ? 'block' : ''}`}>
                {t('மண்ணின் விடியல்', 'Inspires')}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed tracking-normal font-normal">
              {t(
                'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் உழவர் நலன், சமூக நீதி மற்றும் 28 அணிகளின் நேரடி மக்கள் சேவை களம்.',
                'Building meaningful grassroots service uniting farmers welfare, civic grievance resolution, and 28 wings across Vellakovil East.'
              )}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow transition-[color,background-color,opacity,transform] duration-200 btn-tvk"
              >
                <span>{t('உறுப்பினர் சேர்க்கை', 'Join TVK Union')}</span>
                <ArrowRight size={16} className="text-tvkYellow-400" />
              </Link>

              <Link
                href="/activities"
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/85 backdrop-blur-none hover:bg-tvkYellow-400 text-sm font-medium text-zinc-900 hover:text-tvkRed-950 shadow-card transition-[color,background-color,opacity,transform] duration-200 btn-tvk"
              >
                <span className="w-7 h-7 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center">
                  <Play size={13} className="fill-current ml-0.5" />
                </span>
                <span>{t('களப்பணிகள் காண்க', 'Explore Activities')}</span>
              </Link>
            </div>
          </div>

          {/* Right Vertical Minimalist Pillars */}
          <div className="hidden lg:block pt-2">
            <div className="glass-panel rounded-xl px-5 py-4 space-y-2 text-left text-xs uppercase tracking-[0.04em] text-tvkRed-800 font-medium">
              <div>{t('சமத்துவம்', 'EGALITARIAN')}</div>
              <div>{t('வேளாண்மை', 'AGRICULTURE')}</div>
              <div>{t('கல்வி நலன்', 'EDUCATION')}</div>
              <div>{t('மக்கள் சேவை', 'GRASSROOTS')}</div>
            </div>
          </div>
        </div>

        {/* BOTTOM 3-CARD GLASSY BENTO DOCK ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch pt-4">
          {/* CARD 1: FEATURED SPOTLIGHT CARD */}
          <div className="lg:col-span-7 glass-panel rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-stretch justify-between text-left">
            <div className="relative w-full sm:w-44 h-40 sm:h-auto min-h-[150px] rounded-xl overflow-hidden bg-zinc-100 shrink-0">
              <img
                src={currentSlide.image}
                alt={language === 'ta' ? currentSlide.titleTa : currentSlide.titleEn}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
              <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-xl bg-tvkYellow-400 text-tvkRed-950 font-medium text-[10px] uppercase tracking-wider shadow-subtle">
                {language === 'ta' ? currentSlide.tagTa : currentSlide.tagEn}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between space-y-3 py-0.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-end text-xs text-zinc-400 font-medium">
                  0{slideIndex + 1} / 0{totalSlides}
                </div>

                <h3
                  className={`text-base sm:text-lg font-semibold text-zinc-900 leading-snug ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}
                >
                  {language === 'ta' ? currentSlide.titleTa : currentSlide.titleEn}
                </h3>

                <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2 font-normal">
                  {language === 'ta' ? currentSlide.descTa : currentSlide.descEn}
                </p>

                {currentSlide.isTemple ? (
                  <button
                    type="button"
                    onClick={onOpenTempleModal}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-tvkRed-700 hover:text-tvkRed-900 transition-colors pt-1 cursor-pointer"
                  >
                    <span>{t('கோயில் விவரம் காண்க', 'View Temple Details')}</span>
                    <ArrowRight size={13} />
                  </button>
                ) : (
                  <Link
                    href={currentSlide.href || '/activities'}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-tvkRed-700 hover:text-tvkRed-900 transition-colors pt-1"
                  >
                    <span>{t('மேலும் அறிய', 'View Details')}</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Select ${s.titleEn}`}
                      className={`h-1.5 rounded-xl transition-[color,background-color,opacity,transform] cursor-pointer ${
                        idx === slideIndex
                          ? 'w-6 bg-tvkRed-700'
                          : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Featured Item"
                    className="w-8 h-8 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Featured Item"
                    className="w-8 h-8 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white flex items-center justify-center transition-colors cursor-pointer shadow-subtle"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: GLASSY STATS BAR */}
          <div className="hero-statistics lg:col-span-5 rounded-xl p-4 sm:p-5 flex items-center">
            <div className="grid grid-cols-3 gap-3 w-full text-left">
              <div className="hero-stat space-y-3">
                <Layers size={18} className="text-tvkRed-700" />
                <div className="text-2xl sm:text-3xl font-semibold text-zinc-900 leading-none">
                  28
                </div>
                <div className="text-xs text-zinc-500 font-medium leading-tight">
                  {t('சிறப்பு அணிகள்', 'Welfare Wings')}
                </div>
              </div>

              <div className="hero-stat space-y-3">
                <Users size={18} className="text-tvkRed-700" />
                <div className="text-2xl sm:text-3xl font-semibold text-zinc-900 leading-none">
                  {registeredCount}
                </div>
                <div className="text-xs text-zinc-500 font-medium leading-tight">
                  {t('பதிவுசெய்த தோழர்கள்', 'Active Cadres')}
                </div>
              </div>

              <div className="hero-stat space-y-3">
                <MapPin size={18} className="text-tvkRed-700" />
                <div className="text-2xl sm:text-3xl font-semibold text-zinc-900 leading-none">
                  24
                </div>
                <div className="text-xs text-zinc-500 font-medium leading-tight">
                  {t('வார்டுகள் (2 ஊராட்சி)', 'Wards Covered')}
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
