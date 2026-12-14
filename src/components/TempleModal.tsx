'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Calendar, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  Building2, 
  HeartHandshake, 
  ShieldCheck,
  Share2,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

interface TempleModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'vaidyanathar' | 'pandeeswaran';
}

export default function TempleModal({ isOpen, onClose, defaultTab = 'vaidyanathar' }: TempleModalProps) {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'vaidyanathar' | 'pandeeswaran' | 'both'>(defaultTab);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto animate-fade-in">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Container */}
      <div 
        className="relative z-10 w-full max-w-4xl bg-[#1A0404] text-white rounded-3xl border-2 border-tvkYellow-400 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Header Bar */}
        <div className="relative bg-gradient-to-r from-[#2A0505] via-[#3D0808] to-[#200404] p-5 sm:p-6 border-b border-tvkYellow-400/40 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400/20 border border-tvkYellow-400/50 text-[11px] font-mono font-bold text-tvkYellow-300">
                <Sparkles size={13} className="text-tvkYellow-400" />
                <span>{t('வெள்ளக்கோவில் கிழக்கு ஒன்றிய ஆன்மீகப் பெருமிதம்', 'VELLAKOVIL EAST SACRED HERITAGE')}</span>
              </div>
              <h2 className={`text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
                {t('மயிலரங்கம் & மங்களப்பட்டி திருக்கோயில்கள் வரலாறு', 'Mayilarangam & Mangalapatti Temples Heritage')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {t(
                  'கொங்கு மண்ணின் பல நூற்றாண்டுகால ஆன்மீகத் தொன்மை, மருத்துவ அருளாற்றல் மற்றும் கிராமிய கலாச்சார ஒற்றுமையின் புண்ணிய தலங்கள்.',
                  'Ancient spiritual sanctity, healing energy, and rural community harmony defining Vellakovil East.'
                )}
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition hover:scale-105 shrink-0 cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('vaidyanathar')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'vaidyanathar'
                  ? 'bg-tvkYellow-400 text-tvkRed-950 shadow-md scale-102'
                  : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
              }`}
            >
              <span>🏛️ {t('மயிலரங்கம் வைத்தியநாதர் கோயில்', 'Mayilarangam Vaidyanathar')}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pandeeswaran')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'pandeeswaran'
                  ? 'bg-tvkYellow-400 text-tvkRed-950 shadow-md scale-102'
                  : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
              }`}
            >
              <span>🛕 {t('மங்களப்பட்டி பாண்டீஸ்வரன் கோயில்', 'Mangalapatti Pandeeswaran')}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('both')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'both'
                  ? 'bg-tvkYellow-400 text-tvkRed-950 shadow-md scale-102'
                  : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
              }`}
            >
              <span>📜 {t('இரண்டு கோயில்கள் ஒப்பீட்டு பார்வை', 'Both Temples Overview')}</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-left flex-1 custom-scrollbar">

          {/* =========================================================
              TAB 1: MAYILARANGAM VAIDYANATHAR TEMPLE
             ========================================================= */}
          {(activeTab === 'vaidyanathar' || activeTab === 'both') && (
            <div className="bg-[#260505] rounded-3xl border border-white/15 p-5 sm:p-7 space-y-6 shadow-xl">
              
              {/* Photo & Title Banner */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 relative h-56 rounded-2xl overflow-hidden border border-white/20 bg-black">
                  <img
                    src="/images/tamilnadu-temple-gopuram.jpg"
                    alt="Mayilarangam Vaidyanathar Temple Gopuram"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-tvkYellow-300 font-bold">
                    800+ {t('ஆண்டுகள் பழமையான சோழர்/கொங்கு கலைப்படைப்பு', 'Years Chola/Kongu Heritage')}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-tvkYellow-400 text-tvkRed-950 font-bold text-[10px] font-mono uppercase">
                      {t('நோய் தீர்க்கும் திருத்தலம்', 'DIVINE HEALING SHRINE')}
                    </span>
                    <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
                      <MapPin size={12} className="text-tvkYellow-400" />
                      {t('மயிலரங்கம், வெள்ளக்கோவில் கிழக்கு', 'Mayilarangam, Vellakovil')}
                    </span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-serif font-bold text-white ${language === 'ta' ? 'font-tamil' : ''}`}>
                    {t('அருள்மிகு வைத்தியநாத சுவாமி திருக்கோயில், மயிலரங்கம்', 'Sri Vaidyanathar Swamy Temple, Mayilarangam')}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                    {t(
                      'மயிலரங்கம் கிராமத்தில் அமைந்துள்ள அருள்மிகு வைத்தியநாத சுவாமி திருக்கோயில் கொங்கு மண்டலத்தின் மிகவும் புகழ்பெற்ற சிவத்தலங்களில் ஒன்றாகும். ஈசன் தன் பக்தர்களின் உடல் பிணிகளையும் மனக் கவலைகளையும் தீர்க்கும் மருத்துவராக வீற்றிருப்பதால் "வைத்தியநாதர்" என போற்றப்படுகிறார்.',
                      'Located peacefully in Mayilarangam village, Sri Vaidyanathar Temple is an ancient Kongu Shaivite jewel. Lord Shiva is worshipped here as the Supreme Divine Physician who dispels physical ailments and grants serenity.'
                    )}
                  </p>
                </div>
              </div>

              {/* Specific Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                
                {/* Deity Box */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block">
                    {t('மூலவர் & அம்பாள்', 'PRESIDING DEITIES')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    {t('ஸ்ரீ வைத்தியநாதர் & தையல்நாயகி அம்பாள்', 'Sri Vaidyanathar & Goddess Thaiyalnayagi')}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {t('கருணை பொழியும் திருவடிவம்', 'Compassionate Divine Couple')}
                  </p>
                </div>

                {/* Timings */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block flex items-center gap-1">
                    <Clock size={12} />
                    {t('தரிசன நேரம்', 'DARSHAN TIMINGS')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    06:30 AM - 11:30 AM
                  </p>
                  <p className="text-[11px] text-slate-300">
                    05:00 PM - 08:00 PM
                  </p>
                </div>

                {/* Special Days */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block flex items-center gap-1">
                    <Calendar size={12} />
                    {t('முக்கிய விழாக்கள்', 'MAJOR FESTIVALS')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    {t('மகா சிவராத்திரி & பிரதோஷம்', 'Maha Shivaratri & Pradosham')}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {t('பங்குனி உத்திரம், ஆருத்ரா தரிசனம்', 'Panguni Uthiram & Arudra')}
                  </p>
                </div>

              </div>

              {/* Deep Spiritual Significance */}
              <div className="space-y-3 border-t border-white/10 pt-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <h4 className="font-bold text-sm text-tvkYellow-300 flex items-center gap-2">
                  <ShieldCheck size={16} />
                  <span>{t('ஆன்மீக மகிமையும் வழிபாட்டு சிறப்பும்:', 'Spiritual Significance & Traditions:')}</span>
                </h4>
                <ul className="space-y-2 list-disc list-inside text-slate-300">
                  <li>
                    {t(
                      'நோய்வாய்ப்பட்டவர்கள், தீராத உடல் உபாதைகள் கொண்டவர்கள் இத்தலத்திற்கு வந்து வைத்தியநாதசுவாமிக்கு அபிஷேகம் செய்து, தீர்த்தம் பருகி நலம் பெறுகிறார்கள் என்பது நீண்டகால நம்பிக்கை.',
                      'Devotees seeking healing from chronic ailments offer special abhishekam and receive sacred theertham with deep faith.'
                    )}
                  </li>
                  <li>
                    {t(
                      'கோயிலின் கருங்கல் மண்டபங்களும், பழமையான கல்வெட்டுகளும் கொங்கு மன்னர்கள் இத்தலத்திற்கு அளித்த மானியங்களையும் திருப்பணிகளையும் விளக்குகின்றன.',
                      'Ancient granite stone pillars and inscriptions bear witness to royal patronage during early Kongu and Chola dynasties.'
                    )}
                  </li>
                  <li>
                    {t(
                      'இயற்கை வளம் நிறைந்த கிராமிய சூழலில், தியானத்திற்கும் அமைதியான வழிபாட்டிற்கும் ஏற்ற சூழல் அமைந்துள்ளது.',
                      'Surrounded by fertile Kongu rural fields, offering an unhurried, serene spiritual ambiance.'
                    )}
                  </li>
                </ul>
              </div>

            </div>
          )}

          {/* =========================================================
              TAB 2: MANGALAPATTI PANDEESWARAN TEMPLE
             ========================================================= */}
          {(activeTab === 'pandeeswaran' || activeTab === 'both') && (
            <div className="bg-[#260505] rounded-3xl border border-white/15 p-5 sm:p-7 space-y-6 shadow-xl">
              
              {/* Photo & Title Banner */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 relative h-56 rounded-2xl overflow-hidden border border-white/20 bg-black">
                  <img
                    src="/images/banner-temple.png"
                    alt="Mangalapatti Pandeeswaran Temple Sunset"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-tvkYellow-300 font-bold">
                    {t('கிராமிய பண்பாட்டு ஒற்றுமை மையம்', 'Gramiya Cultural Unity Landmark')}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-amber-400 text-amber-950 font-bold text-[10px] font-mono uppercase">
                      {t('பாரம்பரிய காவல் தெய்வம்', 'GUARDIAN SPIRITUAL EMBLEM')}
                    </span>
                    <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
                      <MapPin size={12} className="text-tvkYellow-400" />
                      {t('மங்களப்பட்டி, வெள்ளக்கோவில் கிழக்கு', 'Mangalapatti, Vellakovil')}
                    </span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-serif font-bold text-white ${language === 'ta' ? 'font-tamil' : ''}`}>
                    {t('அருள்மிகு பாண்டீஸ்வரன் திருக்கோயில், மங்களப்பட்டி', 'Sri Pandeeswaran Swamy Temple, Mangalapatti')}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                    {t(
                      'மங்களப்பட்டி திருத்தலம் வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் பாரம்பரிய கிராமப்புற பண்பாட்டையும், உழவர் பெருமக்களின் குலதெய்வ வழிபாட்டையும் ஒருங்கே கொண்டுள்ள வரலாற்று சிறப்புமிக்க ஆலயமாகும். இப்பகுதியின் அமைதிக்கும் செழிப்புக்கும் இறைவனின் அருள் காப்பாக விளங்குகிறது.',
                      'Sri Pandeeswaran Temple in Mangalapatti is deeply entwined with the ancestral folklore and agrarian culture of Vellakovil East. Lord Pandeeswaran is revered as the divine protector safeguarding village prosperity and cattle health.'
                    )}
                  </p>
                </div>
              </div>

              {/* Specific Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                
                {/* Deity Box */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block">
                    {t('மூலவர் திருப்பெயர்', 'PRESIDING DEITY')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    {t('அருள்மிகு பாண்டீஸ்வரர்', 'Sri Pandeeswaran Swamy')}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {t('உழவர் சமூகத்தின் குலதெய்வம்', 'Ancestral Kula Theivam for Local Families')}
                  </p>
                </div>

                {/* Timings */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block flex items-center gap-1">
                    <Clock size={12} />
                    {t('தரிசன நேரம்', 'DARSHAN TIMINGS')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    07:00 AM - 11:00 AM
                  </p>
                  <p className="text-[11px] text-slate-300">
                    05:00 PM - 07:30 PM
                  </p>
                </div>

                {/* Special Days */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-tvkYellow-300 block flex items-center gap-1">
                    <Calendar size={12} />
                    {t('ஊர்த் திருவிழாக்கள்', 'VILLAGE FESTIVALS')}
                  </span>
                  <p className="font-bold text-sm text-white">
                    {t('ஆண்டு கிராம திருவிழா & பொங்கல்', 'Annual Thiruvizha & Pongal')}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {t('ஆடிப்பெருக்கு, தைப்பூசம்', 'Aadi Perukku & Thaipusam')}
                  </p>
                </div>

              </div>

              {/* Community & Cultural Unity */}
              <div className="space-y-3 border-t border-white/10 pt-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <h4 className="font-bold text-sm text-tvkYellow-300 flex items-center gap-2">
                  <HeartHandshake size={16} />
                  <span>{t('கிராமிய ஒற்றுமையும் கலாச்சார சங்கமமும்:', 'Cultural Harmony & Rural Bonding:')}</span>
                </h4>
                <ul className="space-y-2 list-disc list-inside text-slate-300">
                  <li>
                    {t(
                      'ஆண்டுதோறும் நடைபெறும் கிராமக் கோயில் திருவிழாவில் வெளிநாடுகள் மற்றும் பிற மாவட்டங்களில் வசிக்கும் குடும்பத்தினர் அனைவரும் சொந்த கிராமத்திற்கு திரும்பி வந்து சமபந்தி விருந்திலும் வழிபாட்டிலும் பங்கேற்கின்றனர்.',
                      'The annual grand festival brings back families from across districts and overseas, uniting all communities in shared feasts and celebrations.'
                    )}
                  </li>
                  <li>
                    {t(
                      'பருவமழை தவறாமல் பெய்யவும், காங்கேயம் கால்நடைகளும் பயிர்களும் செழித்தோங்கவும் விவசாயிகள் சிறப்புப் படையலிட்டு வேண்டிக் கொள்கின்றனர்.',
                      'Farmers seek blessings for bountiful seasonal rains, Kangeyam cattle wellbeing, and agricultural prosperity.'
                    )}
                  </li>
                  <li>
                    {t(
                      'மங்களப்பட்டி திருக்கோயில் சாதி, மத பேதமின்றி கிராம மக்கள் அனைவரும் ஒன்று கூடும் சமூக நல்லிணக்கத்தின் புனித மையமாக திகழ்கிறது.',
                      'Serves as an enduring symbol of grassroots social harmony uniting all village residents.'
                    )}
                  </li>
                </ul>
              </div>

            </div>
          )}

          {/* Location & Guide Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/50 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-tvkYellow-300 font-bold block">
                {t('வழித்தடம் & போக்குவரத்து வழிகாட்டல்', 'TRAVEL & ROUTE ASSISTANCE')}
              </span>
              <p className="text-xs text-slate-300">
                {t(
                  'வெள்ளக்கோவில் பேருந்து நிலையத்திலிருந்து சுமார் 8 கி.மீ தொலைவில் உள்ளன. ஆட்டோ மற்றும் நகரப் பேருந்து வசதிகள் உள்ளன.',
                  'Located around 8 km from Vellakovil Bus Stand. Accessible via regular local buses and autos.'
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-tvkYellow-400 hover:bg-tvkYellow-500 text-tvkRed-950 font-extrabold text-xs transition shadow-md shrink-0 cursor-pointer text-center"
            >
              {t('சரி, சாளரத்தை மூடுக', 'Close Details Window')}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
