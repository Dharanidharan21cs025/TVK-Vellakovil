'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  Clock,
  Send,
  Search,
  UserPlus,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { SiteLogo } from './ui/SiteLogo';

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="site-footer bg-[#f8f6f3] text-zinc-700 pt-14 pb-7 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr_1fr] gap-8 lg:gap-10 pb-12">
          {/* Col 1: Brand Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SiteLogo size="md" />
              <div>
                <h4
                  className={`font-medium text-zinc-900 text-base leading-snug ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}
                >
                  {t('தமிழக வெற்றிக் கழகம்', 'Tamizhaga Vettri Kazhagam')}
                </h4>
                <p className="text-xs text-tvkRed-700 font-medium">
                  {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
                </p>
              </div>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் அதிகாரப்பூர்வ தளம். வேலம்பாளையம் மற்றும் வேலப்பநாயக்கன்வலசு ஊராட்சிகளின் 28 அணிகளின் மக்கள் சேவை களம்.',
                'Official digital portal of Tamizhaga Vettri Kazhagam, Vellakovil East Union. Coordinating grassroots civic empowerment across all 28 specialized wings.'
              )}
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 text-xs text-zinc-600 space-y-1.5">
              <p className="font-medium text-tvkRed-700 flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-tvkRed-700" />
                <span>{t('அங்கீகரிக்கப்பட்ட ஒன்றிய செயலகம்', 'Official Union Secretariat')}</span>
              </p>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {t(
                  'காங்கேயம் சட்டமன்றத் தொகுதி • திருப்பூர் மாவட்டம்',
                  'Kangeyam Assembly Constituency • Tiruppur District'
                )}
              </p>
            </div>
        {/* Newsletter Glass Banner */}
        <div className="footer-newsletter rounded-xl p-5 bg-white space-y-4 mt-6">
          <div className="space-y-2 max-w-xl">
            <h3
              className={`text-sm font-medium text-tvkRed-800 leading-snug ${
                language === 'ta' ? 'font-tamil' : 'font-english'
              }`}
            >
              {t('ஒன்றிய சுற்றறிக்கைகள் & நிகழ்வு அறிவிப்புகள்', 'Join our union circulars')}
            </h3>
            <p className="text-xs text-zinc-600 font-normal leading-relaxed">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் புதிய அறிவிப்புகள் மற்றும் களப்பணிகளை உடனுக்குடன் பெற இணையுங்கள்.',
                'Stay updated with ground initiatives, medical camps, and official circulars across our union.'
              )}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.trim()) return;
              setSubscribed(true);
              setEmail('');
            }}
            className="flex items-center gap-2.5 max-w-md w-full"
          >
            <div className="relative flex-1">
              <Mail
                size={16}
                className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                aria-label="Email address for union circulars"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="abc@example.com"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle"
              />
            </div>
            <button
              type="submit"
              aria-label="Subscribe"
              className="px-5 py-3 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 font-medium text-sm flex items-center gap-2 transition shadow-none shrink-0 cursor-pointer btn-tvk"
            >
              {subscribed ? <CheckCircle2 size={16} /> : <Send size={15} />}
              <span className="hidden sm:inline">
                {subscribed ? t('பதிவானது', 'Joined') : t('இணைய', 'Join')}
              </span>
            </button>
          </form>
        </div>

          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h5 className="font-medium text-sm text-tvkRed-700 mb-4">
              {t('விரைவு இணைப்புகள்', 'Quick Links')}
            </h5>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li>
                <Link href="/" className="hover:text-tvkRed-700 transition flex items-center gap-2">
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('முகப்பு பக்கம்', 'Home')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/wings"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2 font-medium text-zinc-900"
                >
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('28 அணிகள் அடைவு', '28 Wings Directory')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/activities"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2"
                >
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('களப்பணிகள் & நற்பணிகள்', 'Ground Activities')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/complaint"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2"
                >
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('புகார் பதிவு (குறைதீர்ப்பு)', 'Raise Complaint / Grievance')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/announcements"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2"
                >
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('அறிவிப்புகள் & சுற்றறிக்கைகள்', 'Notices & Circulars')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2"
                >
                  <ArrowRight size={13} className="text-tvkYellow-600 shrink-0" />
                  <span>{t('படத்தொகுப்பு', 'Media Gallery')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Membership */}
          <div>
            <h5 className="font-medium text-sm text-tvkRed-700 mb-4">
              {t('மக்கள் சேவை & சேர்க்கை', 'Civic Services & Enrollment')}
            </h5>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li>
                <Link
                  href="/register"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2 font-medium text-zinc-900"
                >
                  <UserPlus size={14} className="text-tvkRed-700 shrink-0" />
                  <span>{t('உறுப்பினர் சேர்க்கை படிவம்', 'Join as TVK Member')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/complaint"
                  className="hover:text-tvkRed-700 transition flex items-center gap-2 font-medium text-tvkRed-700"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{t('பொதுமக்கள் குறைதீர்ப்பு பதிவு', 'File a Civic Complaint')}</span>
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-tvkRed-700 transition flex items-center gap-2">
                  <Search size={14} className="text-tvkRed-700 shrink-0" />
                  <span>{t('விண்ணப்ப நிலை சரிபார்க்க', 'Track Application Status')}</span>
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href="https://tvk.family"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 transition text-xs font-medium shadow-subtle"
                >
                  <span>tvk.family {t('உறுப்பினர் அட்டை பெற', 'Download TVK Card')}</span>
                  <ExternalLink size={13} />
                </a>
              </li>
            </ul>
          {/* CARD 3: TVK MAROON VISION CARD */}
          <Link
            href="/register"
            className="footer-join bg-tvkRed-700 text-white rounded-xl p-5 mt-6 flex flex-col gap-4 text-left group"
          >
            <div className="flex items-start justify-between">
              <UserPlus size={22} className="text-tvkYellow-400" />

              <span className="w-9 h-9 rounded-xl bg-tvkYellow-400 text-tvkRed-950 flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                <ArrowRight size={16} />
              </span>
            </div>

            <div className="space-y-1.5">
              <h3
                className={`text-sm font-medium text-white leading-snug ${
                  language === 'ta' ? 'font-tamil' : 'font-english'
                }`}
              >
                {t('தளபதியோடு கைகோர்க்க', 'Bring Change To Life')}
              </h3>
              <p className="text-xs text-white/80 leading-relaxed font-normal">
                {t(
                  'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தில் இணைந்து மக்கள் பணியாற்ற வாருங்கள்.',
                  'Join hands across Vellakovil East to serve our villages with integrity.'
                )}
              </p>
              <div className="pt-1 w-10 h-0.5 bg-tvkYellow-400/70 group-hover:w-16 transition-[color,background-color,opacity,transform] rounded-xl" />
            </div>
          </Link>
          </div>

          {/* Col 4: Union Secretariat Office */}
          <div>
            <h5 className="font-medium text-sm text-tvkRed-700 mb-4">
              {t('ஒன்றிய செயலகம்', 'Union Secretariat')}
            </h5>
            <div className="space-y-3.5 text-sm text-zinc-600 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-tvkRed-700 shrink-0 mt-1" />
                <span>
                  {t(
                    'கிழக்கு ஒன்றிய அலுவலகம், காங்கேயம் பிரதான சாலை, வெள்ளக்கோவில், திருப்பூர் மாவட்டம் - 638111.',
                    'East Union Office, Kangeyam Main Road, Vellakovil, Tiruppur District - 638111.'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-tvkRed-700 shrink-0" />
                <div className="footer-phones flex flex-col gap-1.5">
                  <a href="tel:+919842154321">+91 98421 54321</a>
                  <a href="tel:+919443210987">+91 94432 10987</a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-tvkRed-700 shrink-0" />
                <span className="break-all">vellakovil.east.union@gmail.com</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-500 text-xs">
                <Clock size={15} className="text-tvkRed-700 shrink-0" />
                <span>{t('திங்கள் - சனி: காலை 9:00 - இரவு 8:00', 'Mon - Sat: 9:00 AM - 8:00 PM')}</span>
              </div>
            </div>


          </div>
        </div>

        {/* Light & Thin Divider Line between Footer and Copyrights */}
        <div className="h-1 w-12 bg-tvkYellow-400 mb-6 rounded-sm" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-3 leading-relaxed">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{' '}
            {t(
              'தமிழக வெற்றிக் கழகம் — வெள்ளக்கோவில் கிழக்கு ஒன்றியம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
              'Tamizhaga Vettri Kazhagam — Vellakovil East Union. All rights reserved.'
            )}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-tvkRed-700 transition font-medium">
              {t('தனியுரிமைக் கொள்கை', 'Privacy Policy')}
            </Link>
            <Link href="/contact" className="hover:text-tvkRed-700 transition font-medium">
              {t('தொடர்பு கொள்ள', 'Contact Us')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
