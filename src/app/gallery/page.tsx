'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Image as ImageIcon, 
  Calendar, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Eye,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { getStoredGallery } from '@/data/storage';
import { GalleryItem } from '@/types';

export default function GalleryPage() {
  const { t, language } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    setItems(getStoredGallery());
  }, []);

  const categories = [
    { id: 'all', labelTa: 'அனைத்துப் படங்கள்', labelEn: 'All Photos' },
    { id: 'தொண்டரணி', labelTa: 'தொண்டரணி', labelEn: 'Cadre Wing' },
    { id: 'மாணவரணி', labelTa: 'மாணவரணி & கல்வி', labelEn: 'Students Wing' },
    { id: 'ஒன்றிய தலைமை', labelTa: 'ஒன்றிய தலைமை', labelEn: 'Union Leadership' },
  ];

  const filtered = items.filter(
    item => selectedCat === 'all' || item.category === selectedCat
  );

  return (
    <div className="space-y-10 pb-16">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-r from-[#180303] via-tvkRed-900 to-[#1A0303] text-white py-8 sm:py-10 border-b-4 border-tvkYellow-400 relative overflow-hidden shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-left">
          
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition">
              {t('முகப்பு', 'Home')}
            </Link>
            <ChevronRight size={13} className="text-tvkYellow-400" />
            <span className="text-tvkYellow-300 font-bold">{t('படத்தொகுப்பு', 'Gallery')}</span>
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-xs uppercase tracking-wider font-mono shadow-xs">
              <ImageIcon size={14} />
              <span>{t('புகைப்பட அரங்கம்', 'VISUAL ARCHIVES')}</span>
            </div>
            
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('ஒன்றிய படத்தொகுப்பு', 'Media & Photo Gallery')}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • களப்பணிகள், தூய்மைப் பணிகள், கல்வி உதவி மற்றும் ஆலோசனைக் கூட்டங்களின் அதிகாரப்பூர்வ புகைப்படத் தொகுப்பு.',
                'Official photographic documentation of community outreach, cleanliness missions, youth meets, and welfare summits in Vellakovil East.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer ${
                selectedCat === cat.id
                  ? 'bg-tvkRed-700 text-white border border-tvkYellow-400'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {language === 'ta' ? cat.labelTa : cat.labelEn}
            </button>
          ))}
        </div>
      </section>

      {/* 3. PHOTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={language === 'ta' ? item.titleTa : item.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/tamilnadu-farming.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-tvkRed-800/90 text-tvkYellow-300 text-[10px] font-bold font-mono tracking-wider border border-tvkYellow-400/40 shadow-sm backdrop-blur-sm">
                  {item.category}
                </span>

                <div className="absolute bottom-3 left-4 right-4 text-white text-left space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] text-tvkYellow-300 font-mono">
                    <Calendar size={12} />
                    <span>{item.date}</span>
                  </div>
                  <h3 className={`font-bold text-base text-white leading-snug line-clamp-1 ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}>
                    {language === 'ta' ? item.titleTa : item.titleEn}
                  </h3>
                </div>
              </div>

              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-xs">
                <p className="text-slate-500 line-clamp-1 text-[11px] text-left">
                  {language === 'ta' ? item.captionTa : item.captionEn}
                </p>
                <span className="text-tvkRed-700 font-bold shrink-0 flex items-center gap-1 ml-2">
                  <Eye size={13} />
                  <span>{t('பார்க்க', 'View')}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setActivePhoto(null)}
        >
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-white/20 animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 sm:h-96 bg-black">
              <img
                src={activePhoto.imageUrl}
                alt={language === 'ta' ? activePhoto.titleTa : activePhoto.titleEn}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-2 text-left bg-white">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="px-2.5 py-0.5 rounded-full bg-tvkRed-50 text-tvkRed-700 font-bold font-mono">
                  {activePhoto.category}
                </span>
                <span>{activePhoto.date}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {language === 'ta' ? activePhoto.titleTa : activePhoto.titleEn}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {language === 'ta' ? activePhoto.captionTa : activePhoto.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
