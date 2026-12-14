'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Megaphone, 
  Calendar, 
  Search, 
  Sparkles,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  BellRing,
  ArrowRight,
  Filter,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { getStoredAnnouncements } from '@/data/storage';
import { AnnouncementItem } from '@/types';

export default function AnnouncementsPage() {
  const { t, language } = useLanguage();
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'events' | 'notices'>('all');
  const [rsvpSavedId, setRsvpSavedId] = useState<string | null>(null);

  useEffect(() => {
    setAnnouncements(getStoredAnnouncements());
  }, []);

  const handleRSVP = (id: string) => {
    setRsvpSavedId(id);
    setTimeout(() => setRsvpSavedId(null), 3000);
  };

  const filtered = announcements.filter(item => {
    if (!item.published) return false;
    if (activeTab === 'events' && !item.isUpcomingEvent) return false;
    if (activeTab === 'notices' && item.isUpcomingEvent) return false;

    const query = searchQuery.toLowerCase();
    return (
      item.titleTa.toLowerCase().includes(query) ||
      item.titleEn.toLowerCase().includes(query) ||
      item.contentTa.toLowerCase().includes(query) ||
      (item.eventVenueTa && item.eventVenueTa.toLowerCase().includes(query)) ||
      (item.organizingWingTa && item.organizingWingTa.toLowerCase().includes(query))
    );
  });

  const upcomingEventsCount = announcements.filter(a => a.published && a.isUpcomingEvent).length;
  const regularNoticesCount = announcements.filter(a => a.published && !a.isUpcomingEvent).length;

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
            <span className="text-tvkYellow-300 font-bold">{t('அறிவிப்புகள்', 'Notices')}</span>
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-xs uppercase tracking-wider font-mono shadow-xs">
              <Megaphone size={14} />
              <span>{t('அதிகாரப்பூர்வ தகவல் பலகை', 'OFFICIAL NOTICES & EVENTS')}</span>
            </div>
            
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('அறிவிப்புகள் & நிகழ்வுகள்', 'Notices & Upcoming Events')}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • மருத்துவ முகாம்கள், கருத்தரங்குகள், உறுப்பினர் சேர்க்கை பாசறைகள் மற்றும் அதிகாரப்பூர்வ சுற்றறிக்கைகள்.',
                'Official announcements, upcoming union ground events, medical camps, weavers & farmers advocacy conventions, and party circulars.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* Filter Tabs & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-borderGrey">
          
          {/* Tab Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <span>{t('அனைத்தும்', 'All')}</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full ${activeTab === 'all' ? 'bg-white/20 text-white' : 'bg-softBg'}`}>
                {announcements.filter(a => a.published).length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('events')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <Calendar size={15} className={activeTab === 'events' ? 'text-tvkYellow-300' : 'text-tvkRed-600'} />
              <span>{t('📅 வரவிருக்கும் நிகழ்வுகள்', 'Upcoming Events')}</span>
              <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                activeTab === 'events' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-900'
              }`}>
                {upcomingEventsCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('notices')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'notices'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <Megaphone size={15} />
              <span>{t('சுற்றறிக்கைகள்', 'Circulars & Notices')}</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full ${activeTab === 'notices' ? 'bg-white/20 text-white' : 'bg-softBg'}`}>
                {regularNoticesCount}
              </span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3.5 top-3 text-slateText" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('அறிவிப்பு அல்லது நிகழ்வு தேடுக...', 'Search notices or events...')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs text-charcoal outline-none bg-softBg"
            />
          </div>

        </div>
      </section>

      {/* Content Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {filtered.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl border border-borderGrey text-slateText text-sm">
            {t('தேடலுக்குரிய அறிவிப்புகள் / நிகழ்வுகள் எதுவும் காணப்படவில்லை.', 'No matching notices or events found.')}
          </div>
        ) : (
          filtered.map((item) => {
            const isEvent = item.isUpcomingEvent;

            return (
              <div
                key={item.id}
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-200 card-tvk ${
                  isEvent
                    ? 'bg-gradient-to-br from-amber-50/70 via-white to-amber-50/40 border-2 border-tvkYellow-400 shadow-card hover:border-tvkYellow-500'
                    : item.isFeatured 
                      ? 'bg-tvkYellow-50/60 border-2 border-tvkYellow-400 shadow-card' 
                      : 'bg-white border-borderGrey shadow-subtle hover:border-tvkRed-300'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  
                  {/* Left: Date Badge for Events OR Category Tag for Notices */}
                  <div className="flex items-start gap-5 flex-1">
                    {isEvent && (
                      <div className="shrink-0 w-20 sm:w-24 bg-tvkRed-900 border-2 border-tvkYellow-400 rounded-2xl text-center overflow-hidden shadow-md">
                        <div className="bg-tvkRed-700 text-tvkYellow-300 text-[10px] font-extrabold uppercase py-1 tracking-wider font-mono">
                          {new Date(item.eventDate || item.date).toLocaleString('en-US', { month: 'short' })}
                        </div>
                        <div className="py-2 text-white font-extrabold text-2xl sm:text-3xl font-mono leading-none">
                          {new Date(item.eventDate || item.date).getDate()}
                        </div>
                        <div className="bg-tvkRed-950 text-white/70 text-[9px] py-0.5 font-mono">
                          2026
                        </div>
                      </div>
                    )}

                    <div className="space-y-3 flex-1">
                      
                      {/* Tags & Badges */}
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {isEvent && (
                          <span className="px-3 py-0.5 rounded-full bg-emerald-600 text-white font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            {t('வரவிருக்கும் நிகழ்வு', 'UPCOMING EVENT')}
                          </span>
                        )}

                        {item.isFeatured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-tvkRed-700 text-tvkYellow-300 font-extrabold text-[10px] uppercase tracking-wider border border-tvkYellow-400">
                            {t('முக்கிய அறிவிப்பு', 'Featured')}
                          </span>
                        )}

                        {item.organizingWingTa && (
                          <span className="px-2.5 py-0.5 rounded-md bg-tvkYellow-100 text-tvkYellow-900 font-bold text-[10px] border border-tvkYellow-300 flex items-center gap-1">
                            <Users size={11} className="text-tvkRed-700" />
                            {language === 'ta' ? item.organizingWingTa : (item.organizingWingEn || item.organizingWingTa)}
                          </span>
                        )}

                        <span className="text-xs text-slateText font-medium flex items-center gap-1 font-mono">
                          <Calendar size={13} className="text-tvkRed-600" />
                          {item.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className={`text-xl sm:text-2xl font-bold text-charcoal leading-snug ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                        {language === 'ta' ? item.titleTa : item.titleEn}
                      </h3>

                      {/* Event Details Strip (Venue & Time) */}
                      {isEvent && (
                        <div className="p-3.5 rounded-2xl bg-white border border-borderGrey/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-charcoal shadow-sm">
                          {item.eventVenueTa && (
                            <div className="flex items-center gap-2">
                              <MapPin size={15} className="text-tvkRed-700 shrink-0" />
                              <span className="font-semibold text-slate-800">
                                {language === 'ta' ? item.eventVenueTa : (item.eventVenueEn || item.eventVenueTa)}
                              </span>
                            </div>
                          )}

                          {item.eventTime && (
                            <div className="flex items-center gap-2">
                              <Clock size={15} className="text-tvkRed-700 shrink-0" />
                              <span className="font-semibold text-slate-800 font-mono">
                                {item.eventTime}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Description */}
                      <p className={`text-xs sm:text-sm text-slateText leading-relaxed ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                        {language === 'ta' ? item.contentTa : item.contentEn}
                      </p>
                    </div>
                  </div>

                  {/* Right Action Button for Events */}
                  {isEvent && (
                    <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 pt-2 lg:pt-0">
                      <button
                        onClick={() => handleRSVP(item.id)}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs transition shadow-sm btn-tvk cursor-pointer ${
                          rsvpSavedId === item.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-tvkRed-700 hover:bg-tvkRed-800 text-white border border-tvkYellow-400'
                        }`}
                      >
                        {rsvpSavedId === item.id ? (
                          <>
                            <CheckCircle2 size={16} />
                            <span>{t('பதிவு செய்யப்பட்டது!', 'RSVP Registered!')}</span>
                          </>
                        ) : (
                          <>
                            <BellRing size={16} className="text-tvkYellow-300" />
                            <span>{t('நிகழ்வில் பங்கேற்க பதிவு', 'RSVP for Event')}</span>
                          </>
                        )}
                      </button>

                      <Link
                        href="/register"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white hover:bg-softBg text-charcoal font-bold text-xs border border-borderGrey transition btn-tvk text-center"
                      >
                        <span>{t('உறுப்பினராக இணைய', 'Join as Member')}</span>
                        <ArrowRight size={13} className="text-tvkRed-700" />
                      </Link>
                    </div>
                  )}

                </div>
              </div>
            );
          })
        )}
      </section>

    </div>
  );
}
