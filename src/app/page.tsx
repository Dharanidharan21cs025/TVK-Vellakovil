'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Users, 
  ArrowRight, 
  MapPin, 
  Layers, 
  ArrowUpRight, 
  ShieldCheck, 
  Building2, 
  HeartHandshake, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Calendar, 
  Clock, 
  AlertCircle, 
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  Play,
  Quote,
  Flame
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { 
  getStoredActivities, 
  getRegisteredMembersCount,
  getStoredAnnouncements
} from '@/data/storage';
import { TVK_WINGS_LIST } from '@/data/wings';
import { ActivityItem, AnnouncementItem } from '@/types';
import TempleModal from '@/components/TempleModal';
import HeroOrbitalShowcase from '@/components/HeroOrbitalShowcase';

export default function HomePage() {
  const { t, language } = useLanguage();
  const [registeredCount, setRegisteredCount] = useState<number>(0);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isTempleModalOpen, setIsTempleModalOpen] = useState(false);
  const [templeModalTab, setTempleModalTab] = useState<'vaidyanathar' | 'pandeeswaran'>('vaidyanathar');

  useEffect(() => {
    setRegisteredCount(getRegisteredMembersCount());
    setActivities(getStoredActivities());
  }, []);

  // Foster Editorial Testimonials Data
  const testimonials = [
    {
      id: 1,
      nameTa: 'சு. கதிர்வேல்',
      nameEn: 'S. Kathirvel',
      roleTa: 'விவசாயி, வேலம்பாளையம்',
      roleEn: 'Farmer, Velampalayam',
      avatar: '/images/tamilnadu-farming.jpg',
      date: 'நவம்பர் 2026',
      contentTa: 'எங்கள் பகுதியில் வாய்க்கால் தூர்வாரப்படாமல் பாசன நீர் கிடைப்பதில் சிரமம் இருந்தது. தவெக கிழக்கு ஒன்றியத்தில் புகார் பதிவு செய்த 48 மணி நேரத்தில் கழகத் தோழர்கள் சம்பவ இடத்தை ஆய்வு செய்து பொதுப்பணித் துறைக்கு மனு அளித்து தீர்வு கண்டனர்.',
      contentEn: 'We were struggling with irrigation canal clogging in Velampalayam. Within 48 hours of reporting on the TVK portal, union cadres inspected the site and represented our cause for swift clearance.'
    },
    {
      id: 2,
      nameTa: 'மு. லதா மகேஸ்வரி',
      nameEn: 'M. Latha Maheswari',
      roleTa: 'மகளிர் சுய உதவி குழு, VK வலசு',
      roleEn: 'Women SHG Member, VK Valasu',
      avatar: '/images/tamilnadu-village-culture.png',
      date: 'அக்டோபர் 2026',
      contentTa: 'மகளிர் அணி வழியே குடும்பப் பெண்களுக்கு கைத்தொழில் வழிகாட்டலும், பள்ளி குழந்தைகளுக்கு இலவச நோட்டு புத்தகங்களும் வழங்கினார்கள். தலைவர் விஜய் அவர்களின் மக்கள் சேவை எண்ணம் அடித்தட்டு மக்களிடம் சென்று சேர்கிறது.',
      contentEn: 'Through the women wing, vocational training was arranged and educational stationery was given to village students. Leader Thalapathy Vijay vision is truly reaching grassroots families.'
    },
    {
      id: 3,
      nameTa: 'ரா. பிரவீன் குமார்',
      nameEn: 'R. Praveen Kumar',
      roleTa: 'இளைஞர் அணி உறுப்பினர், வார்டு 4',
      roleEn: 'Youth Wing Volunteer, Ward 4',
      avatar: '/images/thalapathy-vijay-official.jpg',
      date: 'நவம்பர் 2026',
      contentTa: '28 அணிகளில் இளைஞர் அணியில் மிக எளிதாக இணைய முடிந்தது. அதிகாரப்பூர்வ உறுப்பினர் சான்றிதழ் உடனே கிடைத்தது. இளைஞர்கள் அனைவரும் அரசியலில் நேர்மையுடன் மக்கள் பணியாற்ற இதுவே சிறந்த களம்.',
      contentEn: 'Enrolling in the youth wing was completely seamless. Got the official digital membership immediately. It provides honest youth a meaningful platform to serve our community.'
    }
  ];

  return (
    <div className="space-y-0 pb-0 overflow-x-hidden">
      
      {/* =========================================================================
          SECTION 1: ORBITAL CURVED HERO CAROUSEL
         ========================================================================= */}
      <HeroOrbitalShowcase
        registeredCount={registeredCount}
        isModalOpen={isTempleModalOpen}
        onOpenTempleModal={() => {
          setTempleModalTab('vaidyanathar');
          setIsTempleModalOpen(true);
        }}
      />


      {/* =========================================================================
          FOSTER SECTION 2: DEEP CONTRAST BLOCK ("01. About us")
         ========================================================================= */}
      <section className="bg-[#190404] text-white py-16 sm:py-24 border-y border-white/10 relative overflow-hidden">
        
        {/* Subtle Ambient Light */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-tvkRed-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Section Number & Heading */}
          <div className="flex items-baseline gap-4 border-b border-white/10 pb-6">
            <span className="font-serif text-lg sm:text-xl text-tvkYellow-400 font-normal">
              01.
            </span>
            <h2 className={`text-3xl sm:text-5xl font-serif text-white tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
              {t('எங்களை பற்றி', 'About us')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Col: Stat Circles and Mission text */}
            <div className="lg:col-span-5 space-y-8 text-left">
              
              {/* Circular Stat Badges */}
              <div className="flex items-center gap-6">
                
                {/* Circle 1 */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-white/25 bg-white/5 backdrop-blur-md flex flex-col items-center justify-center text-center p-3 shadow-lg hover:border-tvkYellow-400 transition">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-tvkYellow-300">
                    +2.4K
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-slate-300 font-mono mt-0.5">
                    {t('உறுப்பினர்கள்', 'Total Cadres')}
                  </span>
                </div>

                {/* Circle 2 */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-white/25 bg-white/5 backdrop-blur-md flex flex-col items-center justify-center text-center p-3 shadow-lg hover:border-tvkYellow-400 transition">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-tvkYellow-300">
                    28
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-slate-300 font-mono mt-0.5">
                    {t('மக்கள் அணிகள்', 'Welfare Wings')}
                  </span>
                </div>

              </div>

              {/* Statement */}
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {t(
                    'பிறப்பொக்கும் எல்லா உயிர்க்கும் — சமத்துவமும் மக்கள் சேவையே நமது முதன்மையான பாதை! வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் சமூக நீதி, கிராம வளர்ச்சி மற்றும் உழவர் வாழ்வாதாரப் பாதுகாப்புக்கான மக்கள் இயக்கம்.',
                    'Rooted in egalitarian justice, our union champions grassroots advocacy, farmers welfare, student education, and swift public grievance resolution across Kangeyam Constituency.'
                  )}
                </p>

                <p className="text-[11px] font-mono text-tvkYellow-400">
                  {t('2 ஊராட்சிகள் • 24 வார்டுகள் • 28 சிறப்பு அணிகள்', '2 Panchayats • 24 Wards • 28 Specialized Wings')}
                </p>
              </div>

            </div>

            {/* Center Col: Stylized Geographic Region Map */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative w-56 h-64 border border-white/15 rounded-3xl bg-black/40 backdrop-blur-md p-4 flex flex-col justify-between overflow-hidden shadow-2xl">
                
                {/* SVG Silhouette Graphic of Kangeyam / Vellakovil Region */}
                <div className="absolute inset-0 opacity-40 flex items-center justify-center">
                  <svg viewBox="0 0 200 200" className="w-full h-full text-tvkRed-600 fill-current">
                    <path d="M40,50 Q70,20 120,40 T170,90 Q180,150 130,170 T50,150 Q20,100 40,50 Z" />
                  </svg>
                </div>

                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-tvkYellow-300">
                    {t('ஒன்றிய எல்லை', 'UNION BOUNDARY')}
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    {t('வெள்ளக்கோவில் கிழக்கு', 'Vellakovil East')}
                  </h4>
                </div>

                {/* Location Pins */}
                <div className="relative z-10 space-y-2 text-[11px] font-medium text-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-tvkYellow-400" />
                    <span>வேலம்பாளையம் (644611)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>வேலப்பநாயக்கன்வலசு (644612)</span>
                  </div>
                </div>

                <span className="relative z-10 text-[9px] font-mono text-slate-400">
                  Kangeyam Assembly • Tiruppur Dist
                </span>
              </div>
            </div>

            {/* Right Col: Stacked Modern Cards (Video Preview + Leader Card) */}
            <div className="lg:col-span-4 space-y-4">
              
              {/* Stacked Card 1: Ground Work Preview with Play Icon */}
              <div className="relative h-40 rounded-3xl overflow-hidden border border-white/20 bg-black group shadow-xl">
                <img
                  src="/images/tamilnadu-farming.jpg"
                  alt="Ground Activities"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                <Link
                  href="/activities"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-tvkYellow-400 group-hover:text-tvkRed-950 transition-all duration-300 shadow-xl">
                    <Play size={18} className="fill-current ml-0.5" />
                  </div>
                </Link>

                <div className="absolute bottom-3 left-4 right-4 text-xs font-bold text-white">
                  {t('நேரடி களப்பணிகள் & நற்பணிகள்', 'Direct Ground Activities & Relief')}
                </div>
              </div>

              {/* Stacked Card 2: 28 Wings Community Card */}
              <div className="rounded-3xl border border-white/20 bg-gradient-to-br from-[#2D0606] to-[#180303] p-4 flex items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-tvkRed-900 border border-tvkYellow-400/80 flex items-center justify-center text-tvkYellow-300 font-bold shrink-0">
                    <Layers size={22} />
                  </div>
                  <div className="text-left">
                    <h5 className="text-xs font-bold text-white">
                      {t('28 மக்கள் நல அணிகள்', '28 Specialized Wings')}
                    </h5>
                    <p className="text-[10px] text-slate-300">
                      {t('வேலம்பாளையம் & VK வலசு', 'Velampalayam & VK Valasu')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/wings"
                  className="px-3.5 py-1.5 rounded-full bg-white text-slate-950 hover:bg-tvkYellow-300 hover:text-tvkRed-950 font-extrabold text-[11px] shadow-sm transition shrink-0"
                >
                  {t('அணிகள்', 'Wings')} →
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          LEADER THALAPATHY VIJAY VISION & INSPIRATION BANNER (EXACT USER DESIGN)
         ========================================================================= */}
      <section className="bg-[#120202] py-12 sm:py-16 border-b border-white/10 relative overflow-hidden">
        
        {/* Subtle Ambient Light */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-tvkRed-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-[#230404] via-[#350707] to-[#1A0303] rounded-3xl border-2 border-tvkYellow-400 p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left: Thalapathy Vijay Official Portrait with Gold Frame & Pill */}
              <div className="md:col-span-4 flex justify-center">
                <div className="relative group">
                  <div className="w-56 h-72 sm:w-64 sm:h-80 rounded-2xl overflow-hidden border-2 border-tvkYellow-400 shadow-2xl bg-tvkYellow-400">
                    <img
                      src="/images/thalapathy-vijay-official.jpg"
                      alt="கழகத் தலைவர் தளபதி விஜய்"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-tvkYellow-400 text-tvkRed-950 font-extrabold text-[11px] px-4 py-1 rounded-full shadow-lg border border-white whitespace-nowrap uppercase tracking-wider font-mono">
                    {t('கழகத் தலைவர்', 'PARTY PRESIDENT')}
                  </div>
                </div>
              </div>

              {/* Right: Message, Quote & 3 Pillars */}
              <div className="md:col-span-8 space-y-4 text-left">
                
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-tvkYellow-300">
                  <Sparkles size={14} className="text-tvkYellow-400" />
                  <span>{t('தலைமைச் செய்தி & மக்கள் பார்வை', 'LEADER MESSAGE & VISION')}</span>
                </div>

                {/* Headline */}
                <h2 className={`text-2xl sm:text-4xl font-extrabold text-white leading-tight ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                  {t('கழகத் தலைவர் தளபதி விஜய் அவர்களின் மக்கள் பார்வை', 'Leader Thalapathy Vijay’s Vision for the People')}
                </h2>

                {/* Framed Quote Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/15 backdrop-blur-sm space-y-2">
                  <p className="text-sm sm:text-base text-slate-100 font-tamil leading-relaxed italic">
                    "{t(
                      'மக்களுக்கான அரசியல், மக்களின் சேவையே நமது முதன்மையான கடமை. அதிகாரத்தை நோக்கி அல்ல, மக்களின் அன்பையும் உரிமையையும் மீட்டெடுக்கவே தமிழக வெற்றிக் கழகம். வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் அனைத்து கிராமங்களிலும் சமத்துவமும் வளர்ச்சியும் மலர ஒன்றிணைவோம்!',
                      'Politics for the people and service to our community is our foremost duty. Not merely for authority, but to restore our citizens dignity, livelihood, and rightful progress.'
                    )}"
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/15 text-xs">
                    <span className="font-extrabold text-tvkYellow-400 font-tamil">
                      — {t('தளபதி விஜய், தலைவர் - தமிழக வெற்றிக் கழகம்', 'Thalapathy Vijay, President - TVK')}
                    </span>
                    <span className="text-[11px] text-slate-300 font-mono">
                      {t('பிறப்பொக்கும் எல்லா உயிர்க்கும்', 'All are born equal')}
                    </span>
                  </div>
                </div>

                {/* 3 Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-left">
                    <span className="text-xs font-bold text-tvkYellow-400 block">{t('சமூக நீதி & சமத்துவம்', 'Social Justice')}</span>
                    <span className="text-[11px] text-slate-300">{t('அனைவருக்குமான சம வாய்ப்பு', 'Equal opportunity for all')}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-left">
                    <span className="text-xs font-bold text-tvkYellow-400 block">{t('கிராமப்புற மேம்பாடு', 'Rural Empowerment')}</span>
                    <span className="text-[11px] text-slate-300">{t('வேலம்பாளையம் & வேலப்பநாயக்கன் வலசு', 'Velampalayam & VK Valasu')}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-left">
                    <span className="text-xs font-bold text-tvkYellow-400 block">{t('28 அணிகள் களப்பணி', '28 Wings Grassroots')}</span>
                    <span className="text-[11px] text-slate-300">{t('நேரடி மக்கள் சேவை களம்', 'Direct civic empowerment')}</span>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="pt-2">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tvkYellow-400 hover:bg-tvkYellow-500 text-tvkRed-950 font-extrabold text-xs transition shadow-lg cursor-pointer hover:scale-105"
                  >
                    <span>{t('தளபதியோடு கைகோர்க்க — உறுப்பினர் சேர்க்கை', 'Join with Thalapathy Vijay — Register Now')}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          FOSTER SECTION 3: WARM CANVAS SHOWCASE ("02. Popular houses" -> "02. களப்பணிகள்")
         ========================================================================= */}
      <section className="bg-[#FAF9F6] text-slate-900 py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Section Number & Heading */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-lg sm:text-xl text-tvkRed-700 font-normal">
                02.
              </span>
              <h2 className={`text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
                {t('களப்பணிகள் & மக்கள் சேவை', 'Ground activities')}
              </h2>
            </div>

            <p className="text-xs text-slate-500 max-w-md text-left">
              {t(
                'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் கழகத்தின் 28 அணிகள் ஆற்றிய நேரடி மக்கள் சேவை.',
                'Civic action, water conservation, student welfare aid, and weavers advocacy conducted across our union.'
              )}
            </p>
          </div>

          {/* Cards Showcase: 5 Clean Uniform Upright Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 items-stretch">
            
            {/* 1. Lake Desiltation & Water Conservation */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src="/images/tamilnadu-farming.jpg"
                  alt="Lake Desiltation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-blue-700 text-white font-bold text-[10px] font-mono shadow-sm">
                  {t('நீர்வளம்', 'WATER CONSERVATION')}
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <Calendar size={11} className="text-tvkRed-700" />
                    <span>2026-11-18</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('குடிநீர் தூர்வாருதல் & ஏரி சுற்றுச்சூழல் பாதுகாப்பு', 'Lake Desiltation & Water Conservation')}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {t('விவசாய பாசன வாய்க்கால்கள் தூர்வாரப்பட்டு, ஏரிப்படுகை தூய்மைப்படுத்தும் நற்பணி.', 'Community desiltation restoring groundwater flow for Kangeyam farmers.')}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-tvkRed-700">
                  <span className="flex items-center gap-1 text-[11px] text-slate-600 truncate">
                    <MapPin size={11} className="text-tvkRed-700 shrink-0" />
                    {t('ஓலப்பாளையம்', 'Olappalayam')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#01</span>
                </div>
              </div>
            </div>

            {/* 2. Educational Stationery Aid for Students */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src="/images/banner-village-culture.png"
                  alt="Student welfare"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-tvkRed-800 text-tvkYellow-300 font-bold text-[10px] font-mono shadow-sm">
                  {t('மாணவர் நலன்', 'STUDENTS')}
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <Calendar size={11} className="text-tvkRed-700" />
                    <span>2026-11-12</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('அரசுப் பள்ளி மாணவர்களுக்கு கல்வி உபகரணங்கள்', 'Educational Stationery Aid for Students')}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {t('மேட்டுப்பாளையம் நடுநிலைப் பள்ளி மாணவர்களுக்கு நோட்டு புத்தகங்கள் வழங்கப்பட்டன.', 'Distributed notebooks and stationery kits to 150+ students.')}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-tvkRed-700">
                  <span className="flex items-center gap-1 text-[11px] text-slate-600 truncate">
                    <MapPin size={11} className="text-tvkRed-700 shrink-0" />
                    {t('வேலம்பாளையம்', 'Velampalayam')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#02</span>
                </div>
              </div>
            </div>

            {/* 3. Farmers & Livestock Welfare Summit */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src="/images/banner-farming.png"
                  alt="Farmers Welfare"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white font-bold text-[10px] font-mono shadow-sm">
                  {t('விவசாயிகள்', 'FARMERS')}
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <Calendar size={11} className="text-tvkRed-700" />
                    <span>2026-11-05</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('விவசாயிகள் & கால்நடை வளர்ப்பு ஆலோசனை முகாம்', 'Farmers & Livestock Welfare Summit')}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {t('காங்கேயம் காளைகள் பாதுகாப்பு மற்றும் உழவர் நல ஆலோசனைக் கூட்டம்.', 'Kongu cattle conservation and organic farming consultation.')}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="flex items-center gap-1 text-[11px] text-slate-600 truncate">
                    <MapPin size={11} className="text-emerald-700 shrink-0" />
                    {t('VK வலசு', 'VK Valasu')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#03</span>
                </div>
              </div>
            </div>

            {/* 4. Weavers Welfare & Free Medical Camp */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src="/images/tamilnadu-kaithari-weaving.jpg"
                  alt="Weavers Advocacy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-700 text-white font-bold text-[10px] font-mono shadow-sm">
                  {t('நெசவாளர்', 'WEAVERS')}
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <Calendar size={11} className="text-tvkRed-700" />
                    <span>2026-10-28</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('விசைத்தறி நெசவாளர் நலன் & இலவச மருத்துவ முகாம்', 'Weavers Welfare & Free Medical Camp')}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {t('நெசவாளர் குடும்பங்களுக்கான இலவச பொது மருத்துவ மற்றும் கண் சிகிச்சை முகாம்.', 'Free comprehensive medical checkup for 200+ weaving families.')}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                  <span className="flex items-center gap-1 text-[11px] text-slate-600 truncate">
                    <MapPin size={11} className="text-amber-700 shrink-0" />
                    {t('சென்னிமலை சாலை', 'Chennimalai Rd')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#04</span>
                </div>
              </div>
            </div>

            {/* 5. Rural Youth Sports & Fitness Awareness Meet (Added 5th Card) */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src="/images/banner-village-culture.png"
                  alt="Youth sports and fitness"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-purple-700 text-white font-bold text-[10px] font-mono shadow-sm">
                  {t('இளைஞரணி', 'YOUTH WING')}
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <Calendar size={11} className="text-tvkRed-700" />
                    <span>2026-10-20</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('இளைஞர் உடற்பயிற்சி & விளையாட்டு விழிப்புணர்வு', 'Youth Sports & Fitness Awareness')}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {t('கிராமப்புற இளைஞர்களிடையே சகோதரத்துவம் மற்றும் விளையாட்டு திறனை ஊக்குவிக்க சிறப்பு பாசறை.', 'Promoting fitness, sports camaraderie, and youth leadership in our villages.')}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-700">
                  <span className="flex items-center gap-1 text-[11px] text-slate-600 truncate">
                    <MapPin size={11} className="text-purple-700 shrink-0" />
                    {t('வெள்ளக்கோவில் திடல்', 'Vellakovil Ground')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#05</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Foster-Style Controls */}
          <div className="pt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/activities"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition"
              >
                <ChevronLeft size={16} />
              </Link>
              <Link
                href="/activities"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition"
              >
                <ChevronRight size={16} />
              </Link>
              <span className="text-xs font-mono text-slate-500 font-medium">
                16 {t('களப்பணிகள்', 'field actions')}
              </span>
            </div>

            <Link
              href="/activities"
              className="px-5 py-2.5 rounded-full bg-[#180303] hover:bg-tvkRed-700 text-white font-bold text-xs shadow-md transition"
            >
              {t('அனைத்து களப்பணிகள்', 'View all ground actions')} →
            </Link>
          </div>

        </div>
      </section>


      {/* =========================================================================
          FOSTER SECTION 4: EDITORIAL STATEMENT & BENTO ICON GRID
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Large Editorial Statement with Bold Highlights */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className={`text-xl sm:text-3xl lg:text-4xl font-serif text-slate-800 leading-relaxed ${language === 'ta' ? 'font-tamil' : ''}`}>
              {language === 'ta' ? (
                <>
                  வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தில் <strong className="font-serif font-black text-slate-950 underline decoration-tvkYellow-400 decoration-2">சமூக நீதி</strong>, விவசாயிகளின் <strong className="font-serif font-black text-slate-950">வாழ்வாதாரப் பாதுகாப்பு</strong> மற்றும் <strong className="font-serif font-black text-slate-950">28 அணிகளின் நேரடி மக்கள் சேவை</strong> வழியே ஒவ்வொரு கிராமத்திற்கும் விடியல் தரும் <strong className="font-serif font-black text-tvkRed-700">தளபதி விஜய்</strong> அவர்களின் நல்லரசியல்.
                </>
              ) : (
                <>
                  Advancing <strong className="font-serif font-black text-slate-950">egalitarian governance</strong>, protecting <strong className="font-serif font-black text-slate-950">farmers livelihoods</strong>, and mobilizing <strong className="font-serif font-black text-slate-950">28 specialized wings</strong> under the compassionate vision of <strong className="font-serif font-black text-tvkRed-700">Leader Thalapathy Vijay</strong>.
                </>
              )}
            </p>
          </div>

          {/* 2x2 Bento Feature Pills + Soil Heritage Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            
            {/* Left Col: 4 Rounded Feature Pills (2x2 grid) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pill 1 */}
              <div className="bg-[#FAF9F6] border border-slate-200/90 rounded-2xl p-5 space-y-2 hover:border-tvkRed-400 transition shadow-xs text-left">
                <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center font-bold">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {t('விவசாயிகள் & கால்நடை பாதுகாப்பு', 'Farmers & Livestock Welfare')}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('பாசன வாய்க்கால் பராமரிப்பு, காங்கேயம் காளைகள் பாதுகாப்பு மற்றும் உழவர் சந்தை ஆலோசனை.', 'Safeguarding agricultural water canals and indigenous Kongu livestock.')}
                </p>
              </div>

              {/* Pill 2 */}
              <div className="bg-[#FAF9F6] border border-slate-200/90 rounded-2xl p-5 space-y-2 hover:border-tvkRed-400 transition shadow-xs text-left">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                  <AlertCircle size={20} />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {t('பொதுமக்கள் உடனடி குறைதீர்ப்பு', 'Public Grievance Redressal')}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('சாலை, குடிநீர் மற்றும் தெருவிளக்கு பிரச்சனைகளுக்கு அதிகாரப்பூர்வ குறிப்பு எண்ணுடன் நேரடி தீர்வு.', 'Transparent tracking with instant reference code and ground resolution.')}
                </p>
              </div>

              {/* Pill 3 */}
              <div className="bg-[#FAF9F6] border border-slate-200/90 rounded-2xl p-5 space-y-2 hover:border-tvkRed-400 transition shadow-xs text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Layers size={20} />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {t('இளைஞர் எழுச்சி & கல்வி உதவி', 'Youth & Student Empowerment')}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('அரசுப் பள்ளி மாணவர்களுக்கான கல்வி உதவித்தொகை மற்றும் இளைஞர்களுக்கான வழிகாட்டுதல் முகாம்.', 'Higher education counseling, sports encouragement, and study material aid.')}
                </p>
              </div>

              {/* Pill 4 */}
              <div className="bg-[#FAF9F6] border border-slate-200/90 rounded-2xl p-5 space-y-2 hover:border-tvkRed-400 transition shadow-xs text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <HeartHandshake size={20} />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {t('மகளிர் சமத்துவம் & சுய உதவி', 'Women Self-Help & Equal Rights')}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('கிராமப்புற பெண்களுக்கு கைத்தொழில் பயிற்சி, மகளிர் சுயஉதவி குழு ஆதரவு மற்றும் சட்ட உதவி.', 'Vocational skill camps, self-help group aid, and legal assistance.')}
                </p>
              </div>

            </div>

            {/* Right Col: High Quality Local Heritage Photography (Click to open Temple Modal) */}
            <div className="lg:col-span-5">
              <div 
                onClick={() => {
                  setTempleModalTab('vaidyanathar');
                  setIsTempleModalOpen(true);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setTempleModalTab('vaidyanathar');
                    setIsTempleModalOpen(true);
                  }
                }}
                className="relative rounded-3xl overflow-hidden border-2 border-slate-200 hover:border-tvkYellow-400 shadow-xl h-80 sm:h-96 group cursor-pointer transition-all duration-300"
              >
                <img
                  src="/images/banner-temple.png"
                  alt="Mayilarangam & Mangalapatti"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
                
                {/* Click pill at top right */}
                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-extrabold text-[11px] shadow-lg flex items-center gap-1.5 group-hover:scale-105 transition">
                  <span>{t('வரலாறு காண்க', 'View Temple History')}</span>
                  <ArrowUpRight size={13} />
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-left text-white space-y-1">
                  <span className="text-[10px] font-mono text-tvkYellow-300 uppercase tracking-wider font-bold">
                    {t('ஆன்மீகப் பெருமிதம்', 'SACRED SPIRITUAL SOIL')}
                  </span>
                  <h4 className={`text-base sm:text-lg font-serif font-bold text-white group-hover:text-tvkYellow-300 transition ${language === 'ta' ? 'font-tamil' : ''}`}>
                    {t('மயிலரங்கம் வைத்தியநாதர் & மங்களப்பட்டி திருக்கோயில்கள்', 'Mayilarangam & Mangalapatti Temples')}
                  </h4>
                  <p className="text-xs text-slate-200 line-clamp-2">
                    {t(
                      'நம் பகுதியின் ஆன்மீகப் பாரம்பரியத்தையும் இறைநம்பிக்கையையும் பறைசாற்றும் சிறப்புமிக்க திருத்தலங்கள். முழு வரலாறு மற்றும் தரிசன விவரங்களை அறிய கிளிக் செய்க.',
                      'Centuries of spiritual heritage and cultural unity defining Vellakovil East. Click to view history and darshan timings.'
                    )}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          FOSTER SECTION 5: NUMBERED TESTIMONIALS ("03. Testimonials")
         ========================================================================= */}
      <section className="bg-[#FAF9F6] py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header Row: 03. Testimonials with Arrow buttons */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-6">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-lg sm:text-xl text-tvkRed-700 font-normal">
                03.
              </span>
              <h2 className={`text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
                {t('மக்கள் குரல் & சான்றுகள்', 'Testimonials')}
              </h2>
            </div>

            {/* Testimonial Nav Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTestimonialIndex((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))}
                aria-label="Previous Testimonial"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                aria-label="Next Testimonial"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((tItem, idx) => (
              <div
                key={tItem.id}
                className={`bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left ${
                  idx === testimonialIndex ? 'ring-2 ring-tvkRed-600' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Top: Avatar, Name, and Decorative Quote */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                        <img
                          src={tItem.avatar}
                          alt={tItem.nameEn}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          {language === 'ta' ? tItem.nameTa : tItem.nameEn}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-mono">
                          {language === 'ta' ? tItem.roleTa : tItem.roleEn}
                        </p>
                      </div>
                    </div>

                    <Quote size={24} className="text-slate-300 shrink-0" />
                  </div>

                  {/* Quote Body */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    "{language === 'ta' ? tItem.contentTa : tItem.contentEn}"
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{tItem.date}</span>
                  <span className="text-emerald-700 font-bold">✓ {t('சரிபார்க்கப்பட்டது', 'Verified Citizen')}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Temple Details Popup Modal */}
      <TempleModal
        isOpen={isTempleModalOpen}
        onClose={() => setIsTempleModalOpen(false)}
        defaultTab={templeModalTab}
      />

    </div>
  );
}
