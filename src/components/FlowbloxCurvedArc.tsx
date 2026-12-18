'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';

export const FlowbloxCurvedArc: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeCardIndex, setActiveCardIndex] = useState(3); // Center card active

  const cards = [
    {
      id: 0,
      titleTa: 'கழகத் தலைவர் தளபதி விஜய்',
      titleEn: 'Leader Thalapathy Vijay',
      subtitleTa: 'தலைமை இயக்கம்',
      subtitleEn: 'State Leadership',
      imageUrl: '/images/thalapathy-vijay-official.jpg',
      tagTa: 'தலைவர்',
      tagEn: 'Leader',
      rotateY: 22,
      scale: 0.88,
      translateY: 18,
      href: '/about',
    },
    {
      id: 1,
      titleTa: 'மயிலரங்கம் வைத்தியநாதர் திருக்கோயில்',
      titleEn: 'Mayilarangam Temple Heritage',
      subtitleTa: 'ஆன்மீகப் பாரம்பரியம்',
      subtitleEn: 'Sacred Landmark',
      imageUrl: '/images/banner-temple.png',
      tagTa: 'ஆன்மீகம்',
      tagEn: 'Spiritual',
      rotateY: 14,
      scale: 0.94,
      translateY: 8,
      href: '/gallery',
    },
    {
      id: 2,
      titleTa: 'விவசாயம் – நம் மண்ணின் வாழ்வாதாரம்',
      titleEn: 'Agriculture & Farmers Lifeline',
      subtitleTa: 'வேளாண் பெருமிதம்',
      subtitleEn: 'Kangeyam Soil',
      imageUrl: '/images/banner-farming.png',
      tagTa: 'வேளாண்மை',
      tagEn: 'Agri',
      rotateY: 7,
      scale: 0.99,
      translateY: 2,
      href: '/wings',
    },
    {
      id: 3,
      titleTa: 'கிராமியப் பாரம்பரியம் & மக்களின் ஒற்றுமை',
      titleEn: 'Village Culture & Community Unity',
      subtitleTa: 'வேலம்பாளையம் & வேலப்பநாயக்கன்வலசு',
      subtitleEn: 'Our Rural Pride',
      imageUrl: '/images/banner-village-culture.png',
      tagTa: 'கிராமியம்',
      tagEn: 'Village Pride',
      rotateY: 0,
      scale: 1.06,
      translateY: 0,
      href: '/wings',
    },
    {
      id: 4,
      titleTa: 'பாரம்பரிய கைத்தறி & விசைத்தறி நெசவு',
      titleEn: 'Traditional Handloom Weaving',
      subtitleTa: 'கொங்கு நெசவு மரபு',
      subtitleEn: 'Kongu Textile Art',
      imageUrl: '/images/tamilnadu-kaithari-weaving.jpg',
      tagTa: 'நெசவாளர்',
      tagEn: 'Weavers',
      rotateY: -7,
      scale: 0.99,
      translateY: 2,
      href: '/wings',
    },
    {
      id: 5,
      titleTa: 'மகளிர் அணி & தன்னம்பிக்கை சக்தி',
      titleEn: 'Women Empowerment Wing',
      subtitleTa: 'சமத்துவ முன்னேற்றம்',
      subtitleEn: 'Equal Opportunity',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
      tagTa: 'மகளிர்',
      tagEn: 'Women',
      rotateY: -14,
      scale: 0.94,
      translateY: 8,
      href: '/wings',
    },
    {
      id: 6,
      titleTa: 'தொண்டரணி & கள மக்கள் சேவை',
      titleEn: 'Cadre & Youth Volunteers',
      subtitleTa: 'அயராத களப்பணி',
      subtitleEn: 'Civic Volunteers',
      imageUrl: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=800&auto=format&fit=crop&q=80',
      tagTa: 'களப்பணி',
      tagEn: 'Cadre Action',
      rotateY: -22,
      scale: 0.88,
      translateY: 18,
      href: '/activities',
    },
  ];

  return (
    <section className="pt-8 pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#EFE9DF] text-charcoal text-xs font-semibold font-mono border border-[#DDD5C7] shadow-sm">
          <span className="w-2 h-2 rounded-xl bg-tvkRed-600 animate-pulse"></span>
          <span>
            {t(
              'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • காங்கேயம் சட்டமன்றத் தொகுதி',
              'Vellakovil East Union • Kangeyam Constituency'
            )}
          </span>
        </div>

        {/* Centered Grand Headline (Matching Reference Flowblox Typography) */}
        <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-semibold text-charcoal tracking-tight leading-[1.15] max-w-4xl mx-auto ${
          language === 'ta' ? 'font-tamil' : 'font-english'
        }`}>
          <span>{t('மக்களுக்கான நல்லாட்சி,', 'Streamline Our Community,')}</span>
          <br className="hidden sm:inline" />
          <span className="text-tvkRed-800"> {t('நம் மண்ணின் வளர்ச்சி!', 'Empower Grassroots People!')}</span>
        </h1>

        {/* Clean Centered Subtitle */}
        <p className="text-sm sm:text-base text-slateText max-w-2xl mx-auto leading-relaxed font-normal">
          {t(
            'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் மக்கள் நலன், உழவர் வாழ்வாதாரம் மற்றும் 28 அணிகளின் ஒருங்கிணைந்த மக்கள் சேவைத் தளம்.',
            'Official digital union portal uniting civic empowerment, farmers welfare, public grievances, and 28 specialized wings across Vellakovil East.'
          )}
        </p>

        {/* Centered Pill Action CTA (Matching Reference Image "Get started for Free ->") */}
        <div className="pt-2 flex flex-wrap justify-center items-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-xl bg-charcoal hover:bg-tvkRed-800 text-white font-semibold text-xs sm:text-sm shadow-xl transition-[color,background-color,opacity,transform] duration-200 shadow-card group cursor-pointer"
          >
            <span>{t('உறுப்பினர் சேர்க்கை', 'Join TVK Today')}</span>
            <span className="w-5 h-5 rounded-xl bg-tvkYellow-400 text-charcoal flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight size={12} className="stroke-[3]" />
            </span>
          </Link>

          <Link
            href="/complaint"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-softBg text-charcoal font-semibold text-xs sm:text-sm shadow-md transition-[color,background-color,opacity,transform] duration-200 shadow-subtle"
          >
            <span>{t('புகார் பதிவு (Grievances)', 'Raise Grievance')}</span>
          </Link>
        </div>

      </div>

      {/* ================================================================
          3D CONVEX CURVED PANORAMIC ARC OF CARDS (EXACT MATCH TO REFERENCE)
         ================================================================ */}
      <div className="relative mt-10 max-w-7xl mx-auto px-2 sm:px-6">
        <div 
          className="relative w-full overflow-x-auto no-scrollbar py-6"
          style={{ perspective: '1400px', perspectiveOrigin: 'center center' }}
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-5 min-w-max px-6">
            {cards.map((c, idx) => {
              const isCenter = idx === 3;
              return (
                <div
                  key={c.id}
                  onClick={() => setActiveCardIndex(idx)}
                  className="group relative cursor-pointer transition-[color,background-color,opacity,transform] duration-500 ease-out"
                  style={{
                    transform: `perspective(1200px) rotateY(${c.rotateY}deg) translateY(${c.translateY}px) scale(${c.scale})`,
                    transformOrigin: 'center bottom',
                    zIndex: isCenter ? 20 : 10 - Math.abs(idx - 3),
                  }}
                >
                  {/* Card Container */}
                  <div className="w-40 sm:w-52 md:w-60 h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-2xl shadow-card bg-black relative group-hover:shadow-cardHover transition-[color,background-color,opacity,transform] duration-300">
                    <img
                      src={c.imageUrl}
                      alt={language === 'ta' ? c.titleTa : c.titleEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    {/* Top Pill Tag */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-xl bg-black/60 text-tvkYellow-300 text-[10px] font-mono font-semibold backdrop-blur-none shadow-subtle">
                        {language === 'ta' ? c.tagTa : c.tagEn}
                      </span>
                    </div>

                    {/* Bottom Inset Text */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white space-y-0.5 text-left">
                      <p className="text-[10px] text-tvkYellow-400 font-semibold uppercase font-mono tracking-wider">
                        {language === 'ta' ? c.subtitleTa : c.subtitleEn}
                      </p>
                      <h3 className={`font-semibold text-xs sm:text-sm leading-tight text-white line-clamp-2 ${
                        language === 'ta' ? 'font-tamil' : 'font-english'
                      }`}>
                        {language === 'ta' ? c.titleTa : c.titleEn}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 COLUMNS DIRECTLY UNDER THE CURVED ARC (EXACT MATCH TO REFERENCE) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4 text-center">
          
          {/* Column 1 */}
          <div className="space-y-1.5">
            <h3 className={`font-semibold text-base text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('ஆன்மீக & பண்பாட்டுப் பெருமை', 'Spiritual & Heritage Pride')}
            </h3>
            <p className="text-xs text-slateText leading-relaxed">
              {t(
                'மயிலரங்கம் வைத்தியநாதர் & மங்களப்பட்டி பாண்டீஸ்வரன் திருக்கோயில்கள் நம் பகுதியின் ஆன்மீகப் பாரம்பரிய அடையாளம்.',
                'Sacred Mayilarangam and Mangalapatti temples standing as timeless symbols of faith and community pride.'
              )}
            </p>
          </div>

          {/* Column 2 */}
          <div className="space-y-1.5">
            <h3 className={`font-semibold text-base text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('வேளாண் & உழவர் வாழ்வாதாரம்', 'Farmers Welfare & Agriculture')}
            </h3>
            <p className="text-xs text-slateText leading-relaxed">
              {t(
                'வேலம்பாளையம் & வேலப்பநாயக்கன்வலசு உழவர் பெருமக்கள், இயற்கை வளப் பாதுகாப்பு மற்றும் நிலையான வேளாண் வளர்ச்சி.',
                'Sustaining rural livelihood, irrigation access, and agricultural dignity across both panchayats.'
              )}
            </p>
          </div>

          {/* Column 3 */}
          <div className="space-y-1.5">
            <h3 className={`font-semibold text-base text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('28 அணிகளின் கள மக்கள் சேவை', 'Grassroots Civic Redressal')}
            </h3>
            <p className="text-xs text-slateText leading-relaxed">
              {t(
                'மகளிர், இளைஞர், தொண்டரணி மற்றும் விவசாயிகள் அணிகள் வழியே களத்தில் துரித மக்கள் குறைதீர்ப்பு.',
                'Direct civic assistance, public grievance resolution, and community welfare driven by dedicated cadres.'
              )}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
