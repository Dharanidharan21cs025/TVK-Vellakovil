'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar, Users, HeartHandshake } from 'lucide-react';
import { ActivityItem } from '@/types';
import { useLanguage } from './LanguageContext';

interface ActivitiesCurvedCarouselProps {
  activities: ActivityItem[];
}

export const ActivitiesCurvedCarousel: React.FC<ActivitiesCurvedCarouselProps> = ({ activities }) => {
  const { t, language } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const displayItems = activities.length > 0 ? activities : [];

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white/50 border-y border-borderGrey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Row: Title on Left, Controls & View All on Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkRed-50 border border-tvkRed-200 text-tvkRed-800 text-xs font-bold font-mono">
              <HeartHandshake size={14} className="text-tvkRed-700" />
              <span>{t('களப்பணிகள் & நற்பணிகள்', 'GRASSROOTS CIVIC ACTION')}</span>
            </div>
            
            <h2 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold text-charcoal tracking-tight ${
              language === 'ta' ? 'font-tamil' : 'font-english'
            }`}>
              {t('வெள்ளக்கோவில் கிழக்கு ஒன்றிய களப்பணிகள்', 'Recent Ground Activities & Relief')}
            </h2>
            
            <p className="text-xs sm:text-sm text-slateText max-w-2xl leading-relaxed">
              {t(
                'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் கழகத்தின் 28 அணிகள் ஆற்றிய நேரடி மக்கள் சேவை மற்றும் நற்பணிகள்.',
                'Direct civic empowerment, lake desiltation, student welfare, and weavers advocacy conducted across our union.'
              )}
            </p>
          </div>

          {/* Navigation Controls and View All Link */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 bg-white border border-borderGrey rounded-2xl p-1 shadow-sm">
              <button
                onClick={() => handleScroll('left')}
                aria-label="Previous activities"
                className="w-9 h-9 rounded-xl bg-softBg hover:bg-tvkRed-700 hover:text-white text-charcoal flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => handleScroll('right')}
                aria-label="Next activities"
                className="w-9 h-9 rounded-xl bg-softBg hover:bg-tvkRed-700 hover:text-white text-charcoal flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Link
              href="/activities"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs shadow-sm transition border border-tvkYellow-400 group"
            >
              <span>{t('அனைத்து களப்பணிகள்', 'All Activities')}</span>
              <ArrowRight size={13} className="text-tvkYellow-300 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Clean, Neat Horizontal Scrolling Track (Upright, Straight, No 3D Distortion) */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {displayItems.map((act) => (
            <div
              key={act.id}
              className="w-[290px] sm:w-[350px] shrink-0 bg-white rounded-3xl border border-borderGrey hover:border-tvkRed-600 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Card Image Area */}
              <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                <img
                  src={act.imageUrl}
                  alt={language === 'ta' ? act.titleTa : act.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    // Fallback to high quality civic activity image if URL fails
                    (e.target as HTMLImageElement).src = '/images/tamilnadu-farming.jpg';
                  }}
                />
                
                {/* Soft natural gradient for badge readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                {/* Top Wing Badge */}
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-tvkRed-800/95 text-tvkYellow-300 text-[11px] font-bold shadow-md border border-tvkYellow-400/40 backdrop-blur-sm">
                  {language === 'ta' ? act.wingTagTa : (act.wingTagEn || act.wingTagTa)}
                </span>

                {/* Bottom Location Inset */}
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white flex items-center gap-1.5 text-xs drop-shadow-md">
                  <MapPin size={13} className="text-tvkYellow-400 shrink-0" />
                  <span className="truncate font-medium">
                    {language === 'ta' ? act.locationTa : act.locationEn}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  {/* Date & Participants Row */}
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-tvkRed-700" />
                      <span>{act.date}</span>
                    </span>
                    {act.participantsCount && (
                      <span className="flex items-center gap-1 text-slate-600 font-sans font-bold text-[11px]">
                        <Users size={12} className="text-tvkRed-700" />
                        <span>{act.participantsCount} {t('பங்கேற்பு', 'members')}</span>
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`font-bold text-base sm:text-lg text-charcoal leading-snug line-clamp-2 group-hover:text-tvkRed-700 transition ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}>
                    {language === 'ta' ? act.titleTa : act.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slateText leading-relaxed line-clamp-2">
                    {language === 'ta' ? act.descriptionTa : act.descriptionEn}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-borderGrey flex items-center justify-between text-xs">
                  <span className="font-bold text-tvkRed-700 text-[11px]">
                    {act.category || t('களப்பணி சேவை', 'Civic Action')}
                  </span>

                  <Link
                    href="/activities"
                    className="inline-flex items-center gap-1 font-bold text-charcoal group-hover:text-tvkRed-700 transition"
                  >
                    <span>{t('விவரம் அறிய', 'Read More')}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-tvkRed-700" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
