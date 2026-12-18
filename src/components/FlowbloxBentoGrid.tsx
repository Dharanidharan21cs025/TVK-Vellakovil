'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, AlertCircle, Layers, ExternalLink, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const FlowbloxBentoGrid: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header (Matching Flowblox Centered Title) */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className={`text-2xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight ${
            language === 'ta' ? 'font-tamil' : 'font-english'
          }`}>
            {t(
              'அனைத்து மக்களுக்கான ஒருங்கிணைந்த மக்கள் சேவை',
              'Everything Our Community Needs to Progress'
            )}
          </h2>
          <p className="text-xs sm:text-sm text-slateText leading-relaxed">
            {t(
              'குறைதீர்ப்பு, உறுப்பினர் அட்டை, 28 அணிகள் மற்றும் கிராமப்புற மேம்பாட்டுக்கான முழுமையான கட்டமைப்பு.',
              'From grassroots grievance redressal to specialized wings and leadership vision — all connected together.'
            )}
          </p>
        </div>

        {/* 4-Card Bento Grid (Exact Layout from Reference Image) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 max-w-6xl mx-auto">
          
          {/* CARD 1: Top-Left (7 cols wide) - Large Photo Card with Overlay Text */}
          <div className="md:col-span-7 group rounded-xl overflow-hidden relative min-h-[300px] sm:min-h-[340px] shadow-lg shadow-subtle flex flex-col justify-end p-6 sm:p-8 bg-black">
            <img
              src="https://images.unsplash.com/photo-1577495508048-b635879837f1?w=900&auto=format&fit=crop&q=80"
              alt="Community meeting & grievance redressal"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Ambient Dark Gradient for Pristine Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 space-y-2 text-white text-left">
              <span className="px-3 py-1 rounded-xl bg-tvkRed-600 text-white font-mono font-semibold text-[10px] uppercase tracking-wider inline-block shadow-subtle">
                {t('நேரடி மக்கள் சேவை', 'Public Grievance Redressal')}
              </span>
              <h3 className={`text-xl sm:text-2xl font-semibold text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('பொதுமக்கள் குறைதீர்ப்பு & புகார் பதிவு', 'Direct Public Grievances & Resolution')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed font-normal">
                {t(
                  'சாலை, குடிநீர், மின்சாரம் மற்றும் சுகாதாரம் போன்ற உங்கள் பகுதி பிரச்சனைகளை நேரடியாகப் பதிவு செய்து, அதன் நிலையைத் தொடர்ந்து கண்காணிக்கலாம்.',
                  'File civic complaints regarding drinking water, roads, electricity, and local issues with real-time tracking.'
                )}
              </p>
              <div className="pt-2">
                <Link
                  href="/complaint"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tvkRed-600 hover:bg-tvkRed-700 text-white font-semibold text-xs shadow-md transition shadow-subtle"
                >
                  <AlertCircle size={14} className="text-tvkYellow-300" />
                  <span>{t('புகார் பதிவு செய்க', 'File a Complaint Now')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>

          {/* CARD 2: Top-Right (5 cols wide) - Warm Sand Clean Minimal Card */}
          <div className="md:col-span-5 rounded-xl p-6 sm:p-8 bg-[#EAE3D6] border border-[#DBD2C3] shadow-md flex flex-col justify-between text-left group hover:shadow-xl transition-[color,background-color,opacity,transform] duration-300">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-white/80 shadow-subtle flex items-center justify-center text-tvkRed-700 shadow-sm">
                <Layers size={22} />
              </div>
              <h3 className={`text-xl sm:text-2xl font-semibold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('28 மக்கள் நல அணிகள்', '28 Specialized Wings')}
              </h3>
              <p className="text-xs sm:text-sm text-slateText leading-relaxed">
                {t(
                  'மகளிர், இளைஞர், மாணவர், தகவல் தொழில்நுட்பம், வழக்கறிஞர், நெசவாளர் மற்றும் விவசாயிகள் அணிகள் வழியே ஒருங்கிணைந்த மக்கள் முன்னேற்றம்.',
                  'Dedicated grassroots wings providing focused support for youth, women, farmers, legal aid, IT, and weavers.'
                )}
              </p>
            </div>
            
            <div className="pt-6">
              <Link
                href="/wings"
                className="inline-flex items-center gap-2 text-xs font-semibold text-tvkRed-800 hover:text-tvkRed-900 group"
              >
                <span>{t('28 அணிகளையும் காண்க', 'Explore All 28 Wings')}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* CARD 3: Bottom-Left (4 cols wide) - Earthy Terracotta Card */}
          <div className="md:col-span-4 rounded-xl p-6 sm:p-8 bg-[#C78768] text-white shadow-md flex flex-col justify-between text-left group hover:shadow-xl transition-[color,background-color,opacity,transform] duration-300">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-white/20 shadow-subtle flex items-center justify-center text-white shadow-sm">
                <ShieldCheck size={22} />
              </div>
              <h3 className={`text-xl sm:text-2xl font-semibold text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('tvk.family அட்டை', 'TVK Digital Card')}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                {t(
                  'கழகத்தின் அதிகாரப்பூர்வ உறுப்பினர் அட்டையைப் பதிவிறக்கம் செய்து, புதிய உறுப்பினர்களை எளிதாக இணைக்கலாம்.',
                  'Verify official TVK membership cards and download digital identity cards through the official portal.'
                )}
              </p>
            </div>

            <div className="pt-6">
              <a
                href="https://tvk.family"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-tvkYellow-300 group"
              >
                <span>{t('tvk.family செல்க', 'Visit tvk.family')}</span>
                <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* CARD 4: Bottom-Right (8 cols wide) - Deep Green/Maroon Card with Leader Portrait */}
          <div className="md:col-span-8 rounded-xl p-6 sm:p-8 bg-[#2A4333] text-white shadow-lg flex flex-col sm:flex-row items-center gap-6 text-left group overflow-hidden relative">
            
            {/* Left Content */}
            <div className="space-y-3 flex-1 relative z-10">
              <span className="px-3 py-1 rounded-xl bg-white/20 text-tvkYellow-300 font-mono font-semibold text-[10px] uppercase tracking-wider inline-block shadow-subtle">
                {t('கழகத் தலைவர் வழிகாட்டல்', 'Leader Vision & Guidance')}
              </span>
              <h3 className={`text-xl sm:text-2xl font-semibold text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('தலைவர் தளபதி விஜய்', 'Thalapathy Vijay')}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100  leading-relaxed">
                {t(
                  '"பிறப்பொக்கும் எல்லா உயிர்க்கும் — சமத்துவமும், மக்களுக்கான களப்பணியுமே நமது முதன்மையான அடையாளம்!"',
                  '"All beings are born equal — social equality, moral uprightness, and grassroots public service define our journey!"'
                )}
              </p>
              <div className="pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-charcoal font-semibold text-xs shadow-md transition cursor-pointer"
                >
                  <span>{t('தளபதியுடன் இணைய', 'Join with Thalapathy')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Right Leader Portrait Box */}
            <div className="w-36 h-48 sm:w-44 sm:h-56 rounded-xl overflow-hidden shrink-0 shadow-card shadow-2xl bg-black relative">
              <img
                src="/images/thalapathy-vijay-official.jpg"
                alt="Leader Thalapathy Vijay"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
