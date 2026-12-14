'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Layers, 
  Search, 
  ArrowRight,
  Sparkles,
  Users,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { TVK_WINGS_LIST } from '@/data/wings';

export default function WingsExplorerPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'youth_women' | 'professional' | 'community' | 'grassroot'>('all');

  const filtered = TVK_WINGS_LIST.filter(w => {
    const matchesCat = activeCategory === 'all' || w.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return (
      matchesCat &&
      (w.nameTa.toLowerCase().includes(q) ||
        w.nameEn.toLowerCase().includes(q) ||
        w.number.toString().includes(q))
    );
  });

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
            <span className="text-tvkYellow-300 font-bold">{t('28 அணிகள்', '28 Wings')}</span>
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-xs uppercase tracking-wider font-mono shadow-xs">
              <Layers size={14} />
              <span>{t('28 மக்கள் நல அணிகள்', '28 SPECIALIZED WINGS')}</span>
            </div>
            
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('28 மக்கள் நல அணிகள்', '28 Specialized Wings Directory')}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • காங்கேயம் சட்டமன்றத் தொகுதி • திருப்பூர் மாவட்டம். மகளிர், இளைஞர், மாணவர், நெசவாளர் & விவசாயிகள் அணிகள் உட்பட 28 அணிகளின் முழு விவரங்கள்.',
                'Grassroots specialized civic wings serving Vellakovil East Union across Kangeyam Constituency, empowering citizens through direct democratic participation.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* 2. FILTER TABS & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl font-bold transition shadow-xs cursor-pointer ${
                activeCategory === 'all' 
                  ? 'bg-tvkRed-700 text-white border border-tvkYellow-400' 
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {t('அனைத்து அணிகள் (28)', 'All 28 Wings')}
            </button>
            <button
              onClick={() => setActiveCategory('youth_women')}
              className={`px-4 py-2 rounded-xl font-bold transition shadow-xs cursor-pointer ${
                activeCategory === 'youth_women' 
                  ? 'bg-tvkRed-700 text-white border border-tvkYellow-400' 
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {t('மகளிர் & இளைஞர்', 'Women & Youth')}
            </button>
            <button
              onClick={() => setActiveCategory('grassroot')}
              className={`px-4 py-2 rounded-xl font-bold transition shadow-xs cursor-pointer ${
                activeCategory === 'grassroot' 
                  ? 'bg-tvkRed-700 text-white border border-tvkYellow-400' 
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {t('நெசவாளர் & உழவர்', 'Weavers & Farmers')}
            </button>
            <button
              onClick={() => setActiveCategory('professional')}
              className={`px-4 py-2 rounded-xl font-bold transition shadow-xs cursor-pointer ${
                activeCategory === 'professional' 
                  ? 'bg-tvkRed-700 text-white border border-tvkYellow-400' 
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {t('வழக்கறிஞர் & மருத்துவம்', 'Advocates & Medical')}
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search size={15} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('அணியைத் தேட...', 'Search wing by name or number...')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white outline-none focus:border-tvkRed-700 focus:ring-2 focus:ring-tvkRed-500/10 shadow-xs"
            />
          </div>

        </div>
      </section>

      {/* 3. WINGS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((w) => (
            <div
              key={w.id}
              className={`bg-white rounded-3xl border p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group ${
                w.isMain 
                  ? 'border-tvkRed-600/80 ring-1 ring-tvkYellow-400/80' 
                  : 'border-slate-200/90'
              }`}
            >
              <div className="space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-tvkRed-700 bg-tvkRed-50 px-2 py-0.5 rounded-lg border border-tvkRed-200">
                    #{w.number}
                  </span>
                  {w.isMain && (
                    <span className="text-[10px] font-extrabold text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                      {t('முதன்மை அணி', 'CORE')}
                    </span>
                  )}
                </div>

                <h3 className={`font-bold text-base text-slate-900 group-hover:text-tvkRed-700 transition leading-snug ${
                  language === 'ta' ? 'font-tamil' : 'font-english'
                }`}>
                  {language === 'ta' ? w.nameTa : w.nameEn}
                </h3>
                
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {language === 'ta' ? w.descriptionTa : w.descriptionEn}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4">
                <Link
                  href={`/register?wing=${w.id}`}
                  className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-tvkRed-700 text-slate-800 hover:text-white font-bold text-xs transition flex items-center justify-center gap-1.5 border border-slate-200 hover:border-tvkRed-700"
                >
                  <span>{t('இவ்வணியில் இணைய', 'Enroll in Wing')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
