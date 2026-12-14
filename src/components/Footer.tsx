'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ShieldCheck, 
  ArrowUpRight,
  AlertCircle,
  Clock,
  Heart
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const { t, language } = useLanguage();

  // Do not render public footer on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-[#120202] text-white pt-14 pb-10 border-t-2 border-white/10 shadow-2xl relative overflow-hidden">
      
      {/* Ambient Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-32 bg-tvkRed-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Foster-style Newsletter Row */}
        <div className="pb-12 mb-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <h3 className={`text-2xl sm:text-3xl font-serif text-white tracking-tight ${language === 'ta' ? 'font-tamil' : ''}`}>
              {t('ஒன்றிய சுற்றறிக்கைகள் & நிகழ்வு அறிவிப்புகள்', 'Join our union circulars')}
            </h3>
            <p className="text-xs text-slate-400">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் புதிய அறிவிப்புகள் மற்றும் களப்பணிகளை உடனுக்குடன் பெற இணையுங்கள்.',
                'Stay updated with ground initiatives, medical camps, and official circulars across our union.'
              )}
            </p>
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert(language === 'ta' ? 'நன்றி! தங்கள் மின்னஞ்சல் பதிவு செய்யப்பட்டது.' : 'Thank you! You are subscribed to union circulars.');
            }}
            className="flex items-center gap-2 max-w-md w-full"
          >
            <div className="relative flex-1">
              <input
                type="email"
                required
                placeholder={t('தங்களின் மின்னஞ்சல் முகவரி (Email)', 'Enter your email address')}
                className="w-full px-4 py-3 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder-slate-500 outline-none focus:border-tvkYellow-400 transition"
              />
            </div>
            <button
              type="submit"
              aria-label="Subscribe"
              className="w-11 h-11 rounded-full bg-white text-slate-950 hover:bg-tvkYellow-300 hover:text-tvkRed-950 flex items-center justify-center transition shadow-md shrink-0 cursor-pointer"
            >
              <ArrowUpRight size={18} />
            </button>
          </form>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: About & Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-tvkRed-700 via-tvkRed-800 to-tvkRed-900 border-2 border-tvkYellow-400 flex items-center justify-center text-tvkYellow-300 font-bold text-lg font-tamil shadow-md">
                வெ
              </div>
              <div>
                <h4 className={`font-extrabold text-white text-base ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                  {t('தமிழக வெற்றிக் கழகம்', 'Tamizhaga Vettri Kazhagam')}
                </h4>
                <p className="text-xs text-tvkYellow-400 font-bold">
                  {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் அதிகாரப்பூர்வ தளம். வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் 28 அணிகளின் மக்கள் சேவை களம்.',
                'Official digital portal of Tamizhaga Vettri Kazhagam, Vellakovil East Union. Coordinating grassroots civic empowerment across all 28 specialized wings.'
              )}
            </p>

            <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 text-xs text-slate-300 space-y-1">
              <p className="font-bold text-tvkYellow-400 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-tvkYellow-400" />
                {t('அங்கீகரிக்கப்பட்ட ஒன்றிய செயலகம்', 'Official Union Secretariat')}
              </p>
              <p className="text-[11px] text-slate-400">
                {t(
                  'காங்கேயம் சட்டமன்றத் தொகுதி • திருப்பூர் மாவட்டம்',
                  'Kangeyam Assembly Constituency • Tiruppur District'
                )}
              </p>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-tvkYellow-400 mb-4 border-b border-white/10 pb-2">
              {t('விரைவு இணைப்புகள்', 'Quick Links')}
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5">
                  <span className="text-tvkYellow-400">›</span> {t('முகப்பு பக்கம்', 'Home')}
                </Link>
              </li>
              <li>
                <Link href="/wings" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5 font-bold text-tvkYellow-400">
                  <span className="text-tvkYellow-400">›</span> {t('28 அணிகள் அடைவு', '28 Wings Directory')}
                </Link>
              </li>
              <li>
                <Link href="/activities" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5">
                  <span className="text-tvkYellow-400">›</span> {t('களப்பணிகள் & நற்பணிகள்', 'Ground Activities')}
                </Link>
              </li>
              <li>
                <Link href="/complaint" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5 font-semibold text-white">
                  <span className="text-tvkYellow-400">›</span> {t('புகார் பதிவு (குறைதீர்ப்பு)', 'Raise Complaint / Grievance')}
                </Link>
              </li>
              <li>
                <Link href="/announcements" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5">
                  <span className="text-tvkYellow-400">›</span> {t('அறிவிப்புகள் & சுற்றறிக்கைகள்', 'Notices & Circulars')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-tvkYellow-300 transition flex items-center gap-1.5">
                  <span className="text-tvkYellow-400">›</span> {t('படத்தொகுப்பு', 'Media Gallery')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Membership */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-tvkYellow-400 mb-4 border-b border-white/10 pb-2">
              {t('மக்கள் சேவை & சேர்க்கை', 'Civic Services & Enrollment')}
            </h5>
            <ul className="space-y-3 text-xs text-slate-300">
              <li>
                <Link 
                  href="/register" 
                  className="hover:text-tvkYellow-300 transition flex items-center gap-1.5 font-bold text-white"
                >
                  <ArrowUpRight size={13} className="text-tvkYellow-400" />
                  <span>{t('உறுப்பினர் சேர்க்கை படிவம்', 'Join as TVK Member')}</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/complaint" 
                  className="hover:text-tvkYellow-300 transition flex items-center gap-1.5 font-bold text-tvkYellow-400"
                >
                  <AlertCircle size={13} />
                  <span>{t('பொதுமக்கள் குறைதீர்ப்பு பதிவு', 'File a Civic Complaint')}</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/status" 
                  className="hover:text-tvkYellow-300 transition flex items-center gap-1.5"
                >
                  <ArrowUpRight size={13} className="text-tvkYellow-400" />
                  <span>{t('விண்ணப்ப நிலை சரிபார்க்க', 'Track Application Status')}</span>
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href="https://tvk.family"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tvkYellow-400/15 text-tvkYellow-300 border border-tvkYellow-400/40 hover:bg-tvkYellow-400 hover:text-charcoal transition text-xs font-bold"
                >
                  <span>tvk.family {t('உறுப்பினர் அட்டை பெற', 'Download TVK Card')}</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Union Secretariat Office */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-tvkYellow-400 mb-4 border-b border-white/10 pb-2">
              {t('ஒன்றிய செயலகம்', 'Union Secretariat')}
            </h5>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-tvkYellow-400 shrink-0 mt-0.5" />
                <span>
                  {t(
                    'கிழக்கு ஒன்றிய அலுவலகம், காங்கேயம் பிரதான சாலை, வெள்ளக்கோவில், திருப்பூர் மாவட்டம் - 638111.',
                    'East Union Office, Kangeyam Main Road, Vellakovil, Tiruppur District - 638111.'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-tvkYellow-400 shrink-0" />
                <span className="font-semibold">+91 98421 54321 / +91 94432 10987</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-tvkYellow-400 shrink-0" />
                <span>vellakovil.east.union@gmail.com</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400 text-[11px]">
                <Clock size={15} className="text-tvkYellow-400 shrink-0" />
                <span>{t('திங்கள் - சனி: காலை 9:00 - இரவு 8:00', 'Mon - Sat: 9:00 AM - 8:00 PM')}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <Link 
                href="/admin" 
                className="text-xs font-bold text-tvkYellow-300 hover:underline flex items-center gap-1.5"
              >
                <ShieldCheck size={13} />
                <span>{t('நிர்வாக பலகை (Admin Portal)', 'Union Admin Portal')}</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()}</span>
            <span>{t('தமிழக வெற்றிக் கழகம் — வெள்ளக்கோவில் கிழக்கு ஒன்றியம்.', 'Tamizhaga Vettri Kazhagam — Vellakovil East Union.')}</span>
          </p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/privacy" className="hover:text-white transition">
              {t('தனியுரிமைக் கொள்கை', 'Privacy Policy')}
            </Link>
            <span>•</span>
            <span className="text-tvkYellow-400 font-mono text-[11px]">
              TVK-VKV-v3.0
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
