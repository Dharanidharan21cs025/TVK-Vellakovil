'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  ArrowRight,
  MapPin,
  Layers,
  ShieldCheck,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  AlertCircle,
  Play,
  Quote,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { getRegisteredMembersCount } from '@/data/storage';
import TempleModal from '@/components/TempleModal';
import HeroEditorialShowcase from '@/components/HeroEditorialShowcase';
import { getSiteMedia } from '@/services/mediaService';

export default function HomePage() {
  const { t, language } = useLanguage();
  const [registeredCount, setRegisteredCount] = useState<number>(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isTempleModalOpen, setIsTempleModalOpen] = useState(false);
  const [templeModalTab, setTempleModalTab] = useState<'vaidyanathar' | 'pandeeswaran'>('vaidyanathar');
  const [templeBanner, setTempleBanner] = useState('/images/banner-temple.png');
  const [farmingBanner, setFarmingBanner] = useState('/images/banner-farming.png');
  const [cultureBanner, setCultureBanner] = useState('/images/banner-village-culture.png');

  useEffect(() => {
    setRegisteredCount(getRegisteredMembersCount());
    const media = getSiteMedia();
    if (media.bannerTemple) setTempleBanner(media.bannerTemple);
    if (media.bannerFarming) setFarmingBanner(media.bannerFarming);
    if (media.bannerCulture) setCultureBanner(media.bannerCulture);
  }, []);

  const testimonials = [
    {
      id: 1,
      nameTa: 'சு. கதிர்வேல்',
      nameEn: 'S. Kathirvel',
      roleTa: 'விவசாயி, வேலம்பாளையம்',
      roleEn: 'Farmer, Velampalayam',
      avatar: '/images/tamilnadu-farming.jpg',
      date: 'நவம்பர் 2026',
      contentTa:
        'எங்கள் பகுதியில் வாய்க்கால் தூர்வாரப்படாமல் பாசன நீர் கிடைப்பதில் சிரமம் இருந்தது. தவெக கிழக்கு ஒன்றியத்தில் புகார் பதிவு செய்த 48 மணி நேரத்தில் கழகத் தோழர்கள் சம்பவ இடத்தை ஆய்வு செய்து பொதுப்பணித் துறைக்கு மனு அளித்து தீர்வு கண்டனர்.',
      contentEn:
        'We were struggling with irrigation canal clogging in Velampalayam. Within 48 hours of reporting on the TVK portal, union cadres inspected the site and represented our cause for swift clearance.',
    },
    {
      id: 2,
      nameTa: 'மு. லதா மகேஸ்வரி',
      nameEn: 'M. Latha Maheswari',
      roleTa: 'மகளிர் சுய உதவி குழு, VK வலசு',
      roleEn: 'Women SHG Member, VK Valasu',
      avatar: cultureBanner,
      date: 'அக்டோபர் 2026',
      contentTa:
        'மகளிர் அணி வழியே குடும்பப் பெண்களுக்கு கைத்தொழில் வழிகாட்டலும், பள்ளி குழந்தைகளுக்கு இலவச நோட்டு புத்தகங்களும் வழங்கினார்கள். தலைவர் விஜய் அவர்களின் மக்கள் சேவை எண்ணம் அடித்தட்டு மக்களிடம் சென்று சேர்கிறது.',
      contentEn:
        'Through the women wing, vocational training was arranged and educational stationery was given to village students. Leader Thalapathy Vijay vision is truly reaching grassroots families.',
    },
    {
      id: 3,
      nameTa: 'ரா. பிரவீன் குமார்',
      nameEn: 'R. Praveen Kumar',
      roleTa: 'இளைஞர் அணி உறுப்பினர், வார்டு 4',
      roleEn: 'Youth Wing Volunteer, Ward 4',
      avatar: '/images/thalapathy-vijay-official.jpg',
      date: 'நவம்பர் 2026',
      contentTa:
        '28 அணிகளில் இளைஞர் அணியில் மிக எளிதாக இணைய முடிந்தது. அதிகாரப்பூர்வ உறுப்பினர் சான்றிதழ் உடனே கிடைத்தது. இளைஞர்கள் அனைவரும் அரசியலில் நேர்மையுடன் மக்கள் பணியாற்ற இதுவே சிறந்த களம்.',
      contentEn:
        'Enrolling in the youth wing was completely seamless. Got the official digital membership immediately. It provides honest youth a meaningful platform to serve our community.',
    },
  ];

  return (
    <div className="home-page space-y-0 pb-0 overflow-x-hidden bg-white">
      {/* SECTION 1: HERO & 3-CARD GLASSY BENTO DOCK */}
      <HeroEditorialShowcase
        registeredCount={registeredCount}
        onOpenTempleModal={() => {
          setTempleModalTab('vaidyanathar');
          setIsTempleModalOpen(true);
        }}
      />

      {/* SECTION 2: ABOUT US ("01. About us") */}
      <section className="about-surface about-editorial text-zinc-900 py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="flex items-baseline gap-4 pb-4">
            <span className="text-lg sm:text-xl text-tvkRed-700 font-medium">01.</span>
            <h2
              className={`text-2xl sm:text-4xl font-semibold text-zinc-600 tracking-tight ${
                language === 'ta' ? 'font-tamil' : 'font-english'
              }`}
            >
              {t('எங்களை பற்றி', 'About us')}
            </h2>
          </div>

          <div className="about-layout grid gap-8 items-stretch">
            {/* Left Col: Stat Circles and Mission text */}
            <div className="about-mission space-y-8 text-left">
              <div className="about-numbers flex items-center gap-6">
                <div className="flex-1 flex flex-col items-start justify-center py-2">
                  <span className="text-2xl sm:text-3xl font-semibold text-tvkRed-700">
                    +2.4K
                  </span>
                  <span className="text-xs text-zinc-600 mt-1 font-normal">
                    {t('உறுப்பினர்கள்', 'Total Cadres')}
                  </span>
                </div>

                <div className="flex-1 flex flex-col items-start justify-center py-2">
                  <span className="text-2xl sm:text-3xl font-semibold text-tvkRed-700">
                    28
                  </span>
                  <span className="text-xs text-zinc-600 mt-1 font-normal">
                    {t('மக்கள் அணிகள்', 'Welfare Wings')}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  {t(
                    'பிறப்பொக்கும் எல்லா உயிர்க்கும் — சமத்துவமும் மக்கள் சேவையே நமது முதன்மையான பாதை! வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் சமூக நீதி, கிராம வளர்ச்சி மற்றும் உழவர் வாழ்வாதாரப் பாதுகாப்புக்கான மக்கள் இயக்கம்.',
                    'Rooted in egalitarian justice, our union champions grassroots advocacy, farmers welfare, student education, and swift public grievance resolution across Kangeyam Constituency.'
                  )}
                </p>

                <p className="text-xs font-medium text-tvkRed-700">
                  {t(
                    '2 ஊராட்சிகள் • 24 வார்டுகள் • 28 சிறப்பு அணிகள்',
                    '2 Panchayats • 24 Wards • 28 Specialized Wings'
                  )}
                </p>
              </div>
            </div>

            {/* Center Col: Stylized Geographic Region Map */}
            <div className="about-boundary flex">
              <div className="relative w-full rounded-xl bg-tvkRed-50 p-6 flex flex-col gap-5 overflow-hidden">
                <div className="absolute right-0 top-0 w-40 h-40 opacity-[0.06] flex items-center justify-center pointer-events-none">
                  <svg viewBox="0 0 200 200" className="w-full h-full text-tvkRed-700 fill-current">
                    <path d="M40,50 Q70,20 120,40 T170,90 Q180,150 130,170 T50,150 Q20,100 40,50 Z" />
                  </svg>
                </div>

                <div className="relative z-10 space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-tvkRed-700 font-medium">
                    {t('ஒன்றிய எல்லை', 'UNION BOUNDARY')}
                  </span>
                  <h4 className="text-base font-semibold text-zinc-600">
                    {t('வெள்ளக்கோவில் கிழக்கு', 'Vellakovil East')}
                  </h4>
                </div>

                <div className="relative z-10 space-y-2.5 text-xs font-medium text-zinc-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-xl bg-tvkYellow-400" />
                    <span>வேலம்பாளையம் (644611)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-xl bg-emerald-400" />
                    <span>வேலப்பநாயக்கன்வலசு (644612)</span>
                  </div>
                </div>

                <span className="relative z-10 text-[11px] text-zinc-600">
                  Kangeyam Assembly • Tiruppur Dist
                </span>
              </div>
            </div>

            {/* Right Col: Stacked Modern Cards */}
            <div className="about-actions flex flex-col gap-4">
              <div className="relative min-h-[280px] flex-1 rounded-xl overflow-hidden bg-black group shadow-cardHover">
                <img
                  loading="lazy" decoding="async"
                  src="/images/tamilnadu-farming.jpg"
                  alt="Ground Activities"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                <Link href="/activities" className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-xl bg-white/25 backdrop-blur-none flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-tvkYellow-400 group-hover:text-tvkRed-950 transition-[color,background-color,opacity,transform] duration-300 shadow-card">
                    <Play size={18} className="fill-current ml-0.5" />
                  </div>
                </Link>

                <div className="absolute bottom-3.5 left-4 right-4 text-sm font-medium text-white">
                  {t('நேரடி களப்பணிகள் & நற்பணிகள்', 'Direct Ground Activities & Relief')}
                </div>
              </div>

              <div className="rounded-xl bg-[#faf8f4] p-6 flex items-center justify-between gap-4 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-tvkYellow-400 flex items-center justify-center text-tvkRed-950 shrink-0">
                    <Layers size={22} />
                  </div>
                  <div className="text-left">
                    <h5 className="text-sm font-semibold text-zinc-600">
                      {t('28 மக்கள் நல அணிகள்', '28 Specialized Wings')}
                    </h5>
                    <p className="text-xs text-zinc-600">
                      {t('வேலம்பாளையம் & VK வலசு', 'Velampalayam & VK Valasu')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/wings"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-tvkYellow-400 text-tvkRed-900 font-medium text-xs shadow-subtle transition shrink-0 flex items-center gap-1"
                >
                  <span>{t('அணிகள்', 'Wings')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LEADER THALAPATHY VIJAY VISION & INSPIRATION BANNER */}
      <section className="leader-editorial bg-white py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="leader-layout relative">
            <div className="leader-heading space-y-5 mb-9">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-tvkRed-50 text-xs font-medium text-tvkRed-700">
                  <Sparkles size={14} className="text-tvkRed-700" />
                  <span>{t('தலைமைச் செய்தி & மக்கள் பார்வை', 'LEADER MESSAGE & VISION')}</span>
                </div>

                <h2
                  className={`leader-title text-2xl sm:text-3xl font-medium text-zinc-900 leading-tight ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}
                >
                  {t(
                    'கழகத் தலைவர் தளபதி விஜய் அவர்களின் மக்கள் பார்வை',
                    'Leader Thalapathy Vijay’s Vision for the People'
                  )}
                </h2>

            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start relative z-10">
              {/* Left: Thalapathy Vijay Official Portrait */}
              <div className="leader-portrait lg:col-span-4 flex justify-center">
                <div className="leader-portrait-frame relative group w-full">
                  <div className="leader-portrait-image w-full rounded-xl overflow-hidden bg-[#f4efeb]">
                    <img
                  loading="lazy" decoding="async"
                      src="/images/thalapathy-vijay-official.jpg"
                      alt="கழகத் தலைவர் தளபதி விஜய்"
                      className="w-full h-full object-cover object-top transition-transform duration-500"
                    />
                  </div>
                  <div className="leader-portrait-caption text-white font-medium text-xs px-4 py-4 uppercase tracking-wider">
                    {t('கழகத் தலைவர்', 'PARTY PRESIDENT')}
                  </div>
                </div>
              </div>

              {/* Right: Message, Quote & 3 Pillars */}
              <div className="lg:col-span-8 space-y-6 text-left">
                <div className="leader-quote p-6 sm:p-8 rounded-xl bg-[#faf7f3] space-y-5">
                  <p className="text-sm sm:text-base text-zinc-600 font-tamil leading-relaxed  font-normal">
                    &ldquo;
                    {t(
                      'மக்களுக்கான அரசியல், மக்களின் சேவையே நமது முதன்மையான கடமை. அதிகாரத்தை நோக்கி அல்ல, மக்களின் அன்பையும் உரிமையையும் மீட்டெடுக்கவே தமிழக வெற்றிக் கழகம். வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் அனைத்து கிராமங்களிலும் சமத்துவமும் வளர்ச்சியும் மலர ஒன்றிணைவோம்!',
                      'Politics for the people and service to our community is our foremost duty. Not merely for authority, but to restore our citizens dignity, livelihood, and rightful progress.'
                    )}
                    &rdquo;
                  </p>
                  <Quote size={22} className="text-tvkRed-300" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-tvkRed-700 font-tamil">
                      — {t('தளபதி விஜய், தலைவர் - தமிழக வெற்றிக் கழகம்', 'Thalapathy Vijay, President - TVK')}
                    </span>
                    <span className="text-zinc-600">
                      {t('பிறப்பொக்கும் எல்லா உயிர்க்கும்', 'All are born equal')}
                    </span>
                  </div>
                </div>

                <div className="leader-values grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="leader-pillar text-left space-y-2" data-pillar="ShieldCheck">
                    <ShieldCheck size={20} className="text-tvkRed-700 mb-3" aria-hidden="true" />
                    <span className="text-xs font-semibold text-tvkRed-700 block">
                      {t('சமூக நீதி & சமத்துவம்', 'Social Justice')}
                    </span>
                    <span className="text-xs text-zinc-600">
                      {t('அனைவருக்குமான சம வாய்ப்பு', 'Equal opportunity for all')}
                    </span>
                  </div>
                  <div className="leader-pillar text-left space-y-2" data-pillar="MapPin">
                    <MapPin size={20} className="text-tvkRed-700 mb-3" aria-hidden="true" />
                    <span className="text-xs font-semibold text-tvkRed-700 block">
                      {t('கிராமப்புற மேம்பாடு', 'Rural Empowerment')}
                    </span>
                    <span className="text-xs text-zinc-600">
                      {t('வேலம்பாளையம் & வேலப்பநாயக்கன் வலசு', 'Velampalayam & VK Valasu')}
                    </span>
                  </div>
                  <div className="leader-pillar text-left space-y-2" data-pillar="HeartHandshake">
                    <HeartHandshake size={20} className="text-tvkRed-700 mb-3" aria-hidden="true" />
                    <span className="text-xs font-semibold text-tvkRed-700 block">
                      {t('28 அணிகள் களப்பணி', '28 Wings Grassroots')}
                    </span>
                    <span className="text-xs text-zinc-600">
                      {t('நேரடி மக்கள் சேவை களம்', 'Direct civic empowerment')}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 font-semibold text-sm transition shadow-yellowGlow btn-tvk"
                  >
                    <span>
                      {t('தளபதியோடு கைகோர்க்க — உறுப்பினர் சேர்க்கை', 'Join with Thalapathy Vijay — Register Now')}
                    </span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: GROUND ACTIVITIES ("02. Ground activities") */}
      <section className="bg-zinc-50/70 text-zinc-900 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-2">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-baseline gap-4">
                <span className="text-lg sm:text-xl text-tvkRed-700 font-medium">02.</span>
                <h2
                  className={`text-2xl sm:text-4xl font-semibold text-zinc-900 tracking-tight ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}
                >
                  {t('களப்பணிகள் & மக்கள் சேவை', 'Ground activities')}
                </h2>
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed text-left">
                {t(
                  'வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளில் கழகத்தின் 28 அணிகள் ஆற்றிய நேரடி மக்கள் சேவை.',
                  'Civic action, water conservation, student welfare aid, and weavers advocacy conducted across our union.'
                )}
              </p>
            </div>

            <Link
              href="/activities"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow transition btn-tvk shrink-0"
            >
              <span>{t('அனைத்து களப்பணிகள்', 'View all ground actions')}</span>
              <ArrowRight size={15} className="text-tvkYellow-400" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5 items-stretch">
            {/* 1. Lake Desiltation */}
            <div className="glass-card rounded-xl overflow-hidden flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-100">
                <img
                  loading="lazy" decoding="async"
                  src="/images/tamilnadu-farming.jpg"
                  alt="Lake Desiltation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-tvkRed-700 text-white font-medium text-[11px] shadow-subtle">
                  {t('நீர்வளம்', 'WATER CONSERVATION')}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar size={12} className="text-tvkRed-700" />
                    <span>2026-11-18</span>
                  </div>
                  <h4 className="font-semibold text-sm text-zinc-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('குடிநீர் தூர்வாருதல் & ஏரி சுற்றுச்சூழல் பாதுகாப்பு', 'Lake Desiltation & Water Conservation')}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {t(
                      'விவசாய பாசன வாய்க்கால்கள் தூர்வாரப்பட்டு, ஏரிப்படுகை தூய்மைப்படுத்தும் நற்பணி.',
                      'Community desiltation restoring groundwater flow for Kangeyam farmers.'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-tvkRed-700">
                  <span className="flex items-center gap-1 text-zinc-600 truncate">
                    <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                    {t('ஓலப்பாளையம்', 'Olappalayam')}
                  </span>
                  <span className="text-zinc-400">#01</span>
                </div>
              </div>
            </div>

            {/* 2. Educational Stationery Aid */}
            <div className="glass-card rounded-xl overflow-hidden flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-100">
                <img
                  loading="lazy" decoding="async"
                  src={cultureBanner}
                  alt="Student welfare"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-tvkRed-700 text-tvkYellow-300 font-medium text-[11px] shadow-subtle">
                  {t('மாணவர் நலன்', 'STUDENTS')}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar size={12} className="text-tvkRed-700" />
                    <span>2026-11-12</span>
                  </div>
                  <h4 className="font-semibold text-sm text-zinc-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('அரசுப் பள்ளி மாணவர்களுக்கு கல்வி உபகரணங்கள்', 'Educational Stationery Aid for Students')}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {t(
                      'மேட்டுப்பாளையம் நடுநிலைப் பள்ளி மாணவர்களுக்கு நோட்டு புத்தகங்கள் வழங்கப்பட்டன.',
                      'Distributed notebooks and stationery kits to 150+ students.'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-tvkRed-700">
                  <span className="flex items-center gap-1 text-zinc-600 truncate">
                    <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                    {t('வேலம்பாளையம்', 'Velampalayam')}
                  </span>
                  <span className="text-zinc-400">#02</span>
                </div>
              </div>
            </div>

            {/* 3. Farmers & Livestock Welfare */}
            <div className="glass-card rounded-xl overflow-hidden flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-100">
                <img
                  loading="lazy" decoding="async"
                  src={farmingBanner}
                  alt="Farmers Welfare"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-tvkYellow-400 text-tvkRed-950 font-medium text-[11px] shadow-subtle">
                  {t('விவசாயிகள்', 'FARMERS')}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar size={12} className="text-tvkRed-700" />
                    <span>2026-11-05</span>
                  </div>
                  <h4 className="font-semibold text-sm text-zinc-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('விவசாயிகள் & கால்நடை வளர்ப்பு ஆலோசனை முகாம்', 'Farmers & Livestock Welfare Summit')}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {t(
                      'காங்கேயம் காளைகள் பாதுகாப்பு மற்றும் உழவர் நல ஆலோசனைக் கூட்டம்.',
                      'Kongu cattle conservation and organic farming consultation.'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-tvkRed-700">
                  <span className="flex items-center gap-1 text-zinc-600 truncate">
                    <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                    {t('VK வலசு', 'VK Valasu')}
                  </span>
                  <span className="text-zinc-400">#03</span>
                </div>
              </div>
            </div>

            {/* 4. Weavers Welfare */}
            <div className="glass-card rounded-xl overflow-hidden flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-100">
                <img
                  loading="lazy" decoding="async"
                  src="/images/tamilnadu-kaithari-weaving.jpg"
                  alt="Weavers Advocacy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-tvkRed-700 text-white font-medium text-[11px] shadow-subtle">
                  {t('நெசவாளர்', 'WEAVERS')}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar size={12} className="text-tvkRed-700" />
                    <span>2026-10-28</span>
                  </div>
                  <h4 className="font-semibold text-sm text-zinc-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('விசைத்தறி நெசவாளர் நலன் & இலவச மருத்துவ முகாம்', 'Weavers Welfare & Free Medical Camp')}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {t(
                      'நெசவாளர் குடும்பங்களுக்கான இலவச பொது மருத்துவ மற்றும் கண் சிகிச்சை முகாம்.',
                      'Free comprehensive medical checkup for 200+ weaving families.'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-tvkRed-700">
                  <span className="flex items-center gap-1 text-zinc-600 truncate">
                    <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                    {t('சென்னிமலை சாலை', 'Chennimalai Rd')}
                  </span>
                  <span className="text-zinc-400">#04</span>
                </div>
              </div>
            </div>

            {/* 5. Rural Youth Sports */}
            <div className="glass-card rounded-xl overflow-hidden flex flex-col justify-between group text-left">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-100">
                <img
                  loading="lazy" decoding="async"
                  src={cultureBanner}
                  alt="Youth sports and fitness"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-tvkYellow-400 text-tvkRed-950 font-medium text-[11px] shadow-subtle">
                  {t('இளைஞரணி', 'YOUTH WING')}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar size={12} className="text-tvkRed-700" />
                    <span>2026-10-20</span>
                  </div>
                  <h4 className="font-semibold text-sm text-zinc-900 group-hover:text-tvkRed-700 transition leading-snug line-clamp-2">
                    {t('இளைஞர் உடற்பயிற்சி & விளையாட்டு விழிப்புணர்வு', 'Youth Sports & Fitness Awareness')}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {t(
                      'கிராமப்புற இளைஞர்களிடையே சகோதரத்துவம் மற்றும் விளையாட்டு திறனை ஊக்குவிக்க சிறப்பு பாசறை.',
                      'Promoting fitness, sports camaraderie, and youth leadership in our villages.'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-tvkRed-700">
                  <span className="flex items-center gap-1 text-zinc-600 truncate">
                    <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                    {t('வெள்ளக்கோவில் திடல்', 'Vellakovil Ground')}
                  </span>
                  <span className="text-zinc-400">#05</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-only View All button below cards */}
          <div className="sm:hidden pt-2 flex justify-center">
            <Link
              href="/activities"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow transition btn-tvk"
            >
              <span>{t('அனைத்து களப்பணிகள்', 'View all ground actions')}</span>
              <ArrowRight size={15} className="text-tvkYellow-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: EDITORIAL STATEMENT & 2x2 BENTO + TEMPLE CARD */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p
              className={`text-xl sm:text-2xl lg:text-[1.85rem] text-zinc-700 leading-[1.75] tracking-normal font-normal ${
                language === 'ta' ? 'font-tamil' : 'font-english'
              }`}
            >
              {language === 'ta' ? (
                <>
                  வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தில்{' '}
                  <span className="font-semibold text-zinc-900">
                    சமூக நீதி
                  </span>
                  , விவசாயிகளின்{' '}
                  <span className="font-semibold text-zinc-900">வாழ்வாதாரப் பாதுகாப்பு</span> மற்றும்{' '}
                  <span className="font-semibold text-zinc-900">28 அணிகளின் நேரடி மக்கள் சேவை</span>{' '}
                  வழியே ஒவ்வொரு கிராமத்திற்கும் விடியல் தரும்{' '}
                  <span className="font-semibold text-tvkRed-700">தளபதி விஜய்</span> அவர்களின் நல்லரசியல்.
                </>
              ) : (
                <>
                  Advancing <span className="font-semibold text-zinc-900">egalitarian governance</span>,
                  protecting <span className="font-semibold text-zinc-900">farmers livelihoods</span>, and
                  mobilizing <span className="font-semibold text-zinc-900">28 specialized wings</span> under
                  the compassionate vision of{' '}
                  <span className="font-semibold text-tvkRed-700">Leader Thalapathy Vijay</span>.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card bg-zinc-50/70 rounded-xl p-6 space-y-2.5 text-left">
                <div className="w-11 h-11 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-semibold text-base text-zinc-900">
                  {t('விவசாயிகள் & கால்நடை பாதுகாப்பு', 'Farmers & Livestock Welfare')}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {t(
                    'பாசன வாய்க்கால் பராமரிப்பு, காங்கேயம் காளைகள் பாதுகாப்பு மற்றும் உழவர் சந்தை ஆலோசனை.',
                    'Safeguarding agricultural water canals and indigenous Kongu livestock.'
                  )}
                </p>
              </div>

              <div className="glass-card bg-zinc-50/70 rounded-xl p-6 space-y-2.5 text-left">
                <div className="w-11 h-11 rounded-xl bg-tvkYellow-100 text-tvkRed-800 flex items-center justify-center">
                  <AlertCircle size={20} />
                </div>
                <h4 className="font-semibold text-base text-zinc-900">
                  {t('பொதுமக்கள் உடனடி குறைதீர்ப்பு', 'Public Grievance Redressal')}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {t(
                    'சாலை, குடிநீர் மற்றும் தெருவிளக்கு பிரச்சனைகளுக்கு அதிகாரப்பூர்வ குறிப்பு எண்ணுடன் நேரடி தீர்வு.',
                    'Transparent tracking with instant reference code and ground resolution.'
                  )}
                </p>
              </div>

              <div className="glass-card bg-zinc-50/70 rounded-xl p-6 space-y-2.5 text-left">
                <div className="w-11 h-11 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center">
                  <Layers size={20} />
                </div>
                <h4 className="font-semibold text-base text-zinc-900">
                  {t('இளைஞர் எழுச்சி & கல்வி உதவி', 'Youth & Student Empowerment')}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {t(
                    'அரசுப் பள்ளி மாணவர்களுக்கான கல்வி உதவித்தொகை மற்றும் இளைஞர்களுக்கான வழிகாட்டுதல் முகாம்.',
                    'Higher education counseling, sports encouragement, and study material aid.'
                  )}
                </p>
              </div>

              <div className="glass-card bg-zinc-50/70 rounded-xl p-6 space-y-2.5 text-left">
                <div className="w-11 h-11 rounded-xl bg-tvkYellow-100 text-tvkRed-800 flex items-center justify-center">
                  <HeartHandshake size={20} />
                </div>
                <h4 className="font-semibold text-base text-zinc-900">
                  {t('மகளிர் சமத்துவம் & சுய உதவி', 'Women Self-Help & Equal Rights')}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {t(
                    'கிராமப்புற பெண்களுக்கு கைத்தொழில் பயிற்சி, மகளிர் சுயஉதவி குழு ஆதரவு மற்றும் சட்ட உதவி.',
                    'Vocational skill camps, self-help group aid, and legal assistance.'
                  )}
                </p>
              </div>
            </div>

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
                className="relative rounded-xl overflow-hidden shadow-cardHover h-80 sm:h-96 group cursor-pointer transition-[color,background-color,opacity,transform] duration-300"
              >
                <img
                  loading="lazy" decoding="async"
                  src={templeBanner}
                  alt="Mayilarangam & Mangalapatti"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />

                <div className="absolute top-4 right-4 px-4 py-1.5 rounded-xl bg-tvkYellow-400 text-tvkRed-950 font-semibold text-xs shadow-card flex items-center gap-1.5 group-hover:scale-105 transition">
                  <span>{t('வரலாறு காண்க', 'View Temple History')}</span>
                  <ArrowRight size={14} />
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-left text-white space-y-1.5">
                  <span className="text-[11px] text-tvkYellow-300 uppercase tracking-wider font-medium">
                    {t('ஆன்மீகப் பெருமிதம்', 'SACRED SPIRITUAL SOIL')}
                  </span>
                  <h4
                    className={`text-lg sm:text-xl font-semibold text-white group-hover:text-tvkYellow-300 transition ${
                      language === 'ta' ? 'font-tamil' : 'font-english'
                    }`}
                  >
                    {t(
                      'மயிலரங்கம் வைத்தியநாதர் & மங்களப்பட்டி திருக்கோயில்கள்',
                      'Mayilarangam & Mangalapatti Temples'
                    )}
                  </h4>
                  <p className="text-xs text-white/85 line-clamp-2">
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

      {/* SECTION 6: TESTIMONIALS ("03. Testimonials") */}
      <section className="bg-zinc-50/70 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center justify-between pb-4">
            <div className="flex items-baseline gap-4">
              <span className="text-lg sm:text-xl text-tvkRed-700 font-medium">03.</span>
              <h2
                className={`text-2xl sm:text-4xl font-semibold text-zinc-900 tracking-tight ${
                  language === 'ta' ? 'font-tamil' : 'font-english'
                }`}
              >
                {t('மக்கள் குரல் & சான்றுகள்', 'Testimonials')}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))
                }
                aria-label="Previous Testimonial"
                className="w-10 h-10 rounded-xl bg-white shadow-subtle hover:bg-tvkRed-50 flex items-center justify-center text-zinc-700 hover:text-tvkRed-700 transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                aria-label="Next Testimonial"
                className="w-10 h-10 rounded-xl bg-white shadow-subtle hover:bg-tvkRed-50 flex items-center justify-center text-zinc-700 hover:text-tvkRed-700 transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((tItem, idx) => (
              <div
                key={tItem.id}
                className={`glass-card rounded-xl p-6 sm:p-7 flex flex-col justify-between text-left ${
                  idx === testimonialIndex ? 'shadow-cardHover shadow-cardHover' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-100 shrink-0 shadow-subtle">
                        <img
                  loading="lazy" decoding="async"
                          src={tItem.avatar}
                          alt={tItem.nameEn}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-zinc-900">
                          {language === 'ta' ? tItem.nameTa : tItem.nameEn}
                        </h4>
                        <p className="text-xs text-zinc-500">
                          {language === 'ta' ? tItem.roleTa : tItem.roleEn}
                        </p>
                      </div>
                    </div>

                    <Quote size={22} className="text-tvkRed-200 shrink-0" />
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed  font-normal">
                    &ldquo;{language === 'ta' ? tItem.contentTa : tItem.contentEn}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-4 flex items-center justify-between text-xs text-zinc-400">
                  <span>{tItem.date}</span>
                  <span className="text-emerald-700 font-medium">
                    ✓ {t('சரிபார்க்கப்பட்டது', 'Verified Citizen')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TempleModal
        isOpen={isTempleModalOpen}
        onClose={() => setIsTempleModalOpen(false)}
        defaultTab={templeModalTab}
      />
    </div>
  );
}
