'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  HeartHandshake, 
  MapPin, 
  Calendar, 
  Users, 
  Search, 
  Sparkles,
  ArrowRight,
  ChevronRight,
  X,
  Filter,
  CheckCircle2,
  Clock,
  Share2
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { getStoredActivities } from '@/data/storage';
import { ActivityItem } from '@/types';

export default function ActivitiesPage() {
  const { t, language } = useLanguage();
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  useEffect(() => {
    setActivities(getStoredActivities());
  }, []);

  // Categories list
  const categories = [
    { id: 'all', nameTa: 'அனைத்து நற்பணிகள்', nameEn: 'All Activities' },
    { id: 'water', nameTa: 'நீர்வளம் & ஏரி பாதுகாப்பு', nameEn: 'Water & Lake Conservation' },
    { id: 'students', nameTa: 'மாணவர் கல்வி உதவி', nameEn: 'Students & Education' },
    { id: 'farmers', nameTa: 'உழவர் & கால்நடை நலன்', nameEn: 'Farmers & Livestock' },
    { id: 'weavers', nameTa: 'நெசவாளர் பாதுகாப்பு', nameEn: 'Weavers Welfare' },
    { id: 'youth', nameTa: 'இளைஞரணி விளையாட்டு', nameEn: 'Youth & Sports' },
    { id: 'women', nameTa: 'மகளிர் & மருத்துவம்', nameEn: 'Women & Health' },
  ];

  // Filtering logic
  const filtered = activities.filter(act => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      act.titleTa.toLowerCase().includes(q) ||
      act.titleEn.toLowerCase().includes(q) ||
      act.descriptionTa.toLowerCase().includes(q) ||
      act.descriptionEn.toLowerCase().includes(q) ||
      act.locationTa.toLowerCase().includes(q) ||
      act.locationEn.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'water') {
      return act.titleTa.includes('ஏரி') || act.titleTa.includes('நீர்') || act.titleEn.toLowerCase().includes('lake') || act.titleEn.toLowerCase().includes('water');
    }
    if (selectedCategory === 'students') {
      return act.titleTa.includes('பள்ளி') || act.titleTa.includes('கல்வி') || act.titleEn.toLowerCase().includes('student') || act.titleEn.toLowerCase().includes('education');
    }
    if (selectedCategory === 'farmers') {
      return act.titleTa.includes('விவசாயி') || act.titleTa.includes('கால்நடை') || act.titleEn.toLowerCase().includes('farmer') || act.titleEn.toLowerCase().includes('cattle');
    }
    if (selectedCategory === 'weavers') {
      return act.titleTa.includes('நெசவாளர்') || act.titleTa.includes('விசைத்தறி') || act.titleEn.toLowerCase().includes('weaver') || act.titleEn.toLowerCase().includes('textile');
    }
    if (selectedCategory === 'youth') {
      return act.titleTa.includes('இளைஞர்') || act.titleTa.includes('விளையாட்டு') || act.titleEn.toLowerCase().includes('youth') || act.titleEn.toLowerCase().includes('sports');
    }
    if (selectedCategory === 'women') {
      return act.titleTa.includes('மகளிர்') || act.titleTa.includes('மருத்துவ') || act.titleEn.toLowerCase().includes('women') || act.titleEn.toLowerCase().includes('health');
    }
    return true;
  });

  return (
    <div className="space-y-12 pb-24 overflow-x-hidden bg-[#FAF9F6] min-h-screen">
      
      {/* =========================================================================
          FOSTER EDITORIAL HEADER: DEEP LUXURY VELVET BLOCK
         ========================================================================= */}
      <section className="bg-[#180303] text-white pt-10 sm:pt-14 pb-14 sm:pb-20 border-b border-white/10 relative overflow-hidden shadow-2xl">
        
        {/* Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-tvkRed-900/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10 text-left">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition flex items-center gap-1.5">
              <span>{t('முகப்பு', 'Home')}</span>
            </Link>
            <ChevronRight size={13} className="text-tvkYellow-400" />
            <span className="text-tvkYellow-300 font-bold">{t('களப்பணிகள் & நற்பணிகள்', 'Ground Activities')}</span>
          </nav>

          {/* Foster Section Number & Grand Editorial Headline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between border-b border-white/15 pb-8">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono font-bold text-tvkYellow-300">
                <Sparkles size={13} className="text-tvkYellow-400" />
                <span>{t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • 28 அணிகள் நேரடி களப்பணி', 'VELLAKOVIL EAST • 28 WINGS CIVIC ACTION')}</span>
              </div>

              <div className="flex items-baseline gap-3 sm:gap-4 pt-1">
                <span className="font-serif text-xl sm:text-3xl text-tvkYellow-400 font-normal">
                  01.
                </span>
                <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-serif text-white tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
                  {t('களப்பணிகள் & மக்கள் சேவை', 'Ground Activities')}
                </h1>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed font-normal pt-1">
                {t(
                  'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் உழவர் நலன், குடிநீர் ஏரி தூர்வாருதல், அரசுப் பள்ளி மாணவர் கல்வி உதவி, நெசவாளர் நலக் கலந்தாய்வு மற்றும் இளைஞர் விளையாட்டு வழிகாட்டல்.',
                  'Grassroots community actions, lake water desiltation, student educational kits aid, textile weavers advocacy, and rural youth sports tournaments across Kangeyam Constituency.'
                )}
              </p>
            </div>

            {/* Live Stats Badges */}
            <div className="lg:col-span-4 flex items-center lg:justify-end gap-3 sm:gap-4">
              <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-left">
                <span className="block font-serif text-2xl font-bold text-tvkYellow-300">
                  {activities.length}
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  {t('ஆவணப்படுத்தப்பட்ட பணிகள்', 'Documented Actions')}
                </span>
              </div>

              <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-left">
                <span className="block font-serif text-2xl font-bold text-tvkYellow-300">
                  28
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  {t('மக்கள் நல அணிகள்', 'Active Wings')}
                </span>
              </div>

              <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-left">
                <span className="block font-serif text-2xl font-bold text-emerald-400">
                  +850
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  {t('பயனடைந்த பொதுமக்கள்', 'Citizens Benefited')}
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          FILTER PILLS & SEARCH BAR
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-xl space-y-4">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-lg">
              <Search size={16} className="absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('களப்பணி, இடம் அல்லது அணியின் பெயரை தேடுக...', 'Search by activity, location or wing name...')}
                className="w-full pl-11 pr-10 py-3 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 bg-slate-50/70 outline-none focus:border-tvkRed-700 focus:bg-white focus:ring-2 focus:ring-tvkRed-700/10 transition shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Result Counter */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {filtered.length} {t('நற்பணிகள் காட்டப்படுகின்றன', 'activities matching')}
              </span>
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none text-left">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-tvkRed-900 text-tvkYellow-300 shadow-md scale-102'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {language === 'ta' ? cat.nameTa : cat.nameEn}
                </button>
              );
            })}
          </div>

        </div>
      </section>


      {/* =========================================================================
          ACTIVITIES CARDS GRID (CONSISTENT FOSTER EDITORIAL CARDS)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Search size={24} />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-800">
              {t('பொருத்தமான களப்பணிகள் கிடைக்கவில்லை', 'No matching activities found')}
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {t('தேடல் சொல்லை மாற்றியோ அல்லது "அனைத்து நற்பணிகள்" பிரிவைத் தேர்வு செய்தோ மீண்டும் முயற்சிக்கவும்.', 'Try adjusting your search query or selecting "All Activities"')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#180303] text-white font-bold text-xs hover:bg-tvkRed-800 transition shadow-sm"
            >
              {t('அனைத்து நற்பணிகளையும் பார்க்க', 'Reset Filters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {filtered.map((act, index) => (
              <div
                key={act.id}
                onClick={() => setSelectedActivity(act)}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group text-left cursor-pointer"
              >
                {/* Image Container with Badges */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                  <img
                    src={act.imageUrl}
                    alt={act.titleTa}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/tamilnadu-farming.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top-Left Wing Tag */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full bg-tvkRed-800/95 backdrop-blur-md text-tvkYellow-300 text-[10px] font-mono font-bold shadow-md border border-tvkYellow-400/40">
                      {language === 'ta' ? act.wingTagTa : (act.wingTagEn || act.wingTagTa)}
                    </span>
                  </div>

                  {/* Top-Right Number Tag */}
                  <div className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] font-mono font-bold border border-white/20">
                    #0{index + 1}
                  </div>

                  {/* Bottom Location Overlay */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white flex items-center gap-1.5 text-xs drop-shadow-md">
                    <MapPin size={13} className="text-tvkYellow-400 shrink-0" />
                    <span className="truncate font-medium">
                      {language === 'ta' ? act.locationTa : act.locationEn}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between text-left">
                  <div className="space-y-2">
                    {/* Date and Participants Count */}
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                        <Calendar size={12} className="text-tvkRed-700" />
                        <span>{act.date}</span>
                      </span>

                      {act.participantsCount && (
                        <span className="flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
                          <Users size={11} />
                          <span>{act.participantsCount} {t('தோழர்கள்', 'Cadre')}</span>
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className={`font-serif font-bold text-base sm:text-lg text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2 ${
                      language === 'ta' ? 'font-tamil' : ''
                    }`}>
                      {language === 'ta' ? act.titleTa : act.titleEn}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {language === 'ta' ? act.descriptionTa : act.descriptionEn}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px]">
                      {act.category || t('களப்பணி சேவை', 'Civic Action')}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-tvkRed-700 group-hover:text-tvkRed-900 group-hover:translate-x-1 transition duration-200">
                      <span>{t('முழு விவரம்', 'Full Details')}</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </section>


      {/* =========================================================================
          ACTIVITY DETAIL POPUP MODAL
         ========================================================================= */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedActivity(null)}
          />

          {/* Modal Container */}
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto text-left">
            
            {/* Modal Image Header */}
            <div className="relative h-64 sm:h-72 overflow-hidden bg-black">
              <img
                src={selectedActivity.imageUrl}
                alt={selectedActivity.titleTa}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/tamilnadu-farming.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition border border-white/20 cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              {/* Badges on Image */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-tvkRed-800 text-tvkYellow-300 text-xs font-bold border border-tvkYellow-400/50 shadow-md">
                  {language === 'ta' ? selectedActivity.wingTagTa : selectedActivity.wingTagEn}
                </span>
              </div>

              {/* Title on Image */}
              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-tvkYellow-300">
                  <Calendar size={12} />
                  <span>{selectedActivity.date}</span>
                  <span>•</span>
                  <MapPin size={12} />
                  <span>{language === 'ta' ? selectedActivity.locationTa : selectedActivity.locationEn}</span>
                </div>
                <h2 className={`text-lg sm:text-2xl font-serif font-bold text-white leading-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
                  {language === 'ta' ? selectedActivity.titleTa : selectedActivity.titleEn}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Cadre & Verification Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 block">
                      {t('அங்கீகரிக்கப்பட்ட களப்பணி', 'VERIFIED FIELD ACTION')}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
                    </span>
                  </div>
                </div>

                {selectedActivity.participantsCount && (
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-tvkRed-50 text-tvkRed-900 border border-tvkRed-200 text-xs font-bold">
                    <Users size={13} />
                    <span>{selectedActivity.participantsCount} {t('கழகத் தோழர்கள் பங்கேற்பு', 'Cadres Participated')}</span>
                  </div>
                )}
              </div>

              {/* Description Body */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                  {t('முழு அறிக்கை & களப்பணி விவரம்', 'FULL REPORT & SUMMARY')}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed font-normal">
                  {language === 'ta' ? selectedActivity.descriptionTa : selectedActivity.descriptionEn}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-full bg-tvkYellow-400 hover:bg-tvkYellow-500 text-tvkRed-950 font-bold text-xs transition shadow-md flex items-center gap-2"
                >
                  <HeartHandshake size={14} />
                  <span>{t('அடுத்த களப்பணியில் இணைய', 'Join Next Field Work')}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
                >
                  {t('மூடுக', 'Close')}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
