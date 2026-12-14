'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Award, 
  Target, 
  Users, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Layers,
  Sparkles,
  ChevronRight,
  Building2,
  HeartHandshake
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { TVK_WINGS_LIST } from '@/data/wings';

export default function AboutPage() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-r from-[#180303] via-tvkRed-900 to-[#1A0303] text-white py-8 sm:py-10 border-b-4 border-tvkYellow-400 relative overflow-hidden shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-left">
          
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition">
              {t('முகப்பு', 'Home')}
            </Link>
            <ChevronRight size={13} className="text-tvkYellow-400" />
            <span className="text-tvkYellow-300 font-bold">{t('ஒன்றியம் பற்றி', 'About')}</span>
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-xs uppercase tracking-wider font-mono shadow-xs">
              <Award size={14} />
              <span>{t('ஒன்றிய வரலாறு & கொள்கை நோக்கம்', 'VISION & PUBLIC WELFARE MISSION')}</span>
            </div>
            
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('ஒன்றியம் பற்றி', 'About Vellakovil East Union')}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • காங்கேயம் சட்டமன்றத் தொகுதி • சமூக நீதி, சமத்துவம், கிராம வளர்ச்சி மற்றும் 28 அணிகள் மக்கள் சேவைக்கான அதிகாரப்பூர்வ தளம்.',
                'Official organizational forum for grassroots social justice, civic service, and youth leadership across Vellakovil East Union, Kangeyam Constituency.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* 2. MISSION & VISION SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center font-bold border border-tvkRed-200 shadow-xs">
                <Target size={24} />
              </div>
              <h2 className={`text-2xl font-bold text-slate-900 ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('எமது லட்சியமும் சேவையும்', 'Our Core Ideological Mission')}
              </h2>
              <p className={`text-xs sm:text-sm text-slate-600 leading-relaxed ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t(
                  'கிராமப்புற அடித்தள மக்களின் அடிப்படைத் தேவைகளான கல்வி, சுகாதாரம், நீர்நிலை பாதுகாப்பு, விசைத்தறி தொழிலாளர்கள் & நெசவாளர்களின் வாழ்வாதாரம் மற்றும் விவசாயிகளின் உரிமை காப்பதே எமது தலையாய பணியாகும்.',
                  'To champion grassroots community welfare through direct public service, education study kits for rural students, healthcare camps, water conservation, and safeguarding weaver and farmer livelihoods.'
                )}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                <span>{t('சாதி, மத பேதமற்ற மனிதநேய களப்பணி', 'Secular, humanitarian community outreach')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                <span>{t('மக்கள் குறைகளை நேரில் கேட்டறிந்து துரித தீர்வு', 'Hands-on grievance representation and relief')}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold border border-amber-200 shadow-xs">
                <Layers size={24} />
              </div>
              <h2 className={`text-2xl font-bold text-slate-900 ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('28 அணிகள் கட்டமைப்பு', '28 Functional Wings Structure')}
              </h2>
              <p className={`text-xs sm:text-sm text-slate-600 leading-relaxed ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t(
                  'மகளிர், இளைஞர், தொண்டரணி, தகவல் தொழில்நுட்பம், வழக்கறிஞர், நெசவாளர், தொழிலாளர் மற்றும் விவசாயிகள் உட்பட 28 அணிகள் வாயிலாக ஒவ்வொரு சமூகப் பிரிவுக்கும் நேரடி பிரதிநிதித்துவம் வழங்கப்படுகிறது.',
                  'Comprehensive 28 wings system empowering women, youth, farmers, students, weavers, and professionals with active grassroots leadership.'
                )}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Link
                href="/wings"
                className="inline-flex items-center gap-2 text-tvkRed-700 font-bold text-xs hover:underline"
              >
                <span>{t('அனைத்து 28 அணிகளையும் பார்க்க', 'Explore all 28 wings')}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 3. LEADER BANNER PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-tvkRed-900 via-tvkRed-800 to-tvkRed-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center gap-8 border-2 border-tvkYellow-400">
          <div className="w-36 h-48 sm:w-44 sm:h-56 rounded-2xl overflow-hidden shrink-0 border-2 border-tvkYellow-400 shadow-2xl bg-black">
            <img
              src="/images/thalapathy-vijay-official.jpg"
              alt="Leader Thalapathy Vijay"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="space-y-3 text-left">
            <span className="px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-[10px] uppercase tracking-wider inline-block">
              {t('கழகத் தலைவர் வழிகாட்டல்', 'PARTY PRESIDENT GUIDANCE')}
            </span>
            <h3 className={`text-2xl sm:text-3xl font-black ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('தளபதி விஜய் அவர்களின் மக்கள் பார்வை', 'Leader Thalapathy Vijay’s Vision')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed max-w-2xl">
              "{t(
                'மக்களுக்கான அரசியல், மக்களின் சேவையே நமது முதன்மையான கடமை. அதிகாரத்தை நோக்கி அல்ல, மக்களின் அன்பையும் உரிமையையும் மீட்டெடுக்கவே தமிழக வெற்றிக் கழகம்.',
                'Politics for the people and service to our community is our foremost duty. Not merely for authority, but to restore our citizens dignity, livelihood, and rightful progress.'
              )}"
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-500 text-slate-950 font-bold text-xs shadow-md transition"
              >
                <span>{t('தளபதியோடு கைகோர்க்க', 'Join the Movement')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
