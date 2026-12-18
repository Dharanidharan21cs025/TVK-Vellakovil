'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  UserPlus,
  AlertCircle,
  ArrowRight,
  Search,
  Home,
  Layers,
  Activity,
  Megaphone,
  Image as ImageIcon,
  PhoneCall,
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { SiteLogo } from './ui/SiteLogo';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/', labelTa: 'முகப்பு', labelEn: 'Home', icon: Home },
    { href: '/wings', labelTa: '28 அணிகள்', labelEn: '28 Wings', icon: Layers },
    { href: '/activities', labelTa: 'களப்பணிகள்', labelEn: 'Activities', icon: Activity },
    { href: '/complaint', labelTa: 'புகார் பதிவு', labelEn: 'Grievances', icon: AlertCircle },
    { href: '/announcements', labelTa: 'அறிவிப்புகள்', labelEn: 'Notices', icon: Megaphone },
    { href: '/gallery', labelTa: 'படத்தொகுப்பு', labelEn: 'Gallery', icon: ImageIcon },
    { href: '/contact', labelTa: 'தொடர்பு', labelEn: 'Contact', icon: PhoneCall },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <div aria-hidden="true" className="h-16 sm:h-[76px] shrink-0" />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[color,background-color,opacity,transform] duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-card'
            : 'bg-white/85 backdrop-blur-lg shadow-subtle'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 2xl:px-6 w-full">
          <div className="flex items-center justify-between h-16 sm:h-[76px] gap-1.5 2xl:gap-4">
            {/* Left: Circular Logo & Brand Identity */}
            <Link href="/" className="flex items-center gap-2 group shrink-0 py-1">
              <SiteLogo size="md" className="transition-transform duration-200 group-hover:scale-105" />

              <div className="flex flex-col text-left space-y-0.5 min-w-0">
                <span
                  className={`font-semibold text-zinc-900 tracking-tight leading-snug whitespace-nowrap ${
                    language === 'ta'
                      ? 'font-tamil text-[11px] 2xl:text-[13px]'
                      : 'font-english text-xs xl:text-sm 2xl:text-[15px]'
                  }`}
                >
                  {t('தவெக வெள்ளக்கோவில் கிழக்கு', 'TVK Vellakovil East')}
                </span>
                <span className="text-[9px] 2xl:text-[10px] text-zinc-500 tracking-wide uppercase font-medium leading-tight whitespace-nowrap">
                  {t('காங்கேயம் தொகுதி', 'Kangeyam Constituency')}
                </span>
                <span className="hidden 2xl:block text-[10px] text-tvkRed-700 tracking-wide uppercase font-semibold leading-tight whitespace-nowrap">
                  {t('திருப்பூர் கிழக்கு மாவட்டம்', 'Tiruppur East District')}
                </span>
              </div>
            </Link>

            {/* Center: Desktop Horizontal Nav Bar (Both EN & TA) */}
            <nav
              className="hidden lg:flex items-center bg-zinc-100/85 rounded-full p-1 gap-0.5 shrink-0"
              aria-label="Primary Navigation"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-full whitespace-nowrap transition-[color,background-color,opacity,transform] duration-200 leading-normal ${
                      language === 'ta'
                        ? 'px-1.5 xl:px-2 2xl:px-3 py-1.5 text-[10.5px] xl:text-[11px] 2xl:text-xs font-tamil'
                        : 'px-2.5 xl:px-3 2xl:px-3.5 py-1.5 text-xs xl:text-[13px] font-english'
                    } ${
                      active
                        ? 'bg-tvkRed-700 text-white font-semibold shadow-redGlow'
                        : 'text-zinc-700 font-medium hover:text-tvkRed-700 hover:bg-white/90'
                    }`}
                  >
                    {t(link.labelTa, link.labelEn)}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Language Toggle, Track Status & Join CTA */}
            <div className="hidden sm:flex items-center gap-1.5 xl:gap-2 shrink-0">
              <div className="flex items-center bg-zinc-100/90 p-0.5 xl:p-1 rounded-full text-[11px] xl:text-xs shrink-0">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 xl:px-2.5 py-1 rounded-full font-medium transition-[color,background-color,opacity,transform] cursor-pointer ${
                    language === 'en'
                      ? 'bg-tvkRed-700 text-white shadow-subtle'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  className={`px-2 xl:px-2.5 py-1 rounded-full font-medium transition-[color,background-color,opacity,transform] cursor-pointer font-tamil ${
                    language === 'ta'
                      ? 'bg-tvkRed-700 text-white shadow-subtle'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  தமிழ்
                </button>
              </div>

              <Link
                href="/status"
                aria-label={t('விண்ணப்ப நிலை தேடல்', 'Track Application Status')}
                title={t('விண்ணப்ப நிலை சரிபார்க்க', 'Track Application Status')}
                className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-zinc-100 hover:bg-tvkYellow-400 text-zinc-700 hover:text-tvkRed-900 flex items-center justify-center transition-[color,background-color,opacity,transform] shrink-0"
              >
                <Search size={14} />
              </Link>

              <Link
                href="/register"
                className={`pl-2.5 xl:pl-3 pr-1 py-1 rounded-full bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium shadow-redGlow transition-[color,background-color,opacity,transform] duration-200 flex items-center gap-1.5 shrink-0 whitespace-nowrap btn-tvk ${
                  language === 'ta'
                    ? 'text-[10.5px] xl:text-[11.5px] 2xl:text-xs font-tamil'
                    : 'text-xs xl:text-[13px] font-english'
                }`}
              >
                <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
                <span className="w-6 h-6 xl:w-7 xl:h-7 rounded-full bg-tvkYellow-400 text-tvkRed-900 flex items-center justify-center shrink-0">
                  <ArrowRight size={13} />
                </span>
              </Link>

              {/* Tablet Hamburger (< lg) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full bg-tvkRed-50 text-tvkRed-700 hover:bg-tvkRed-100 transition-colors"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {/* Mobile Right Block */}
            <div className="flex items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
                className="px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-900 text-xs font-medium shadow-subtle"
              >
                {language === 'ta' ? 'EN' : 'தமிழ்'}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-full bg-tvkRed-50 text-tvkRed-700 hover:bg-tvkRed-100 transition-colors"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

      </header>

      {/* Full-Page Mobile / Tablet Menu Overlay (< lg) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden bg-white/98 backdrop-blur-2xl flex flex-col justify-between px-5 sm:px-8 pt-5 pb-8 overflow-y-auto animate-fadeIn">
          {/* Top Bar inside Full-Page Menu */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <SiteLogo size="md" />
                <div className="flex flex-col text-left">
                  <span
                    className={`text-sm font-semibold text-zinc-900 leading-snug ${
                      language === 'ta' ? 'font-tamil' : 'font-english'
                    }`}
                  >
                    {t('தவெக வெள்ளக்கோவில் கிழக்கு', 'TVK Vellakovil East')}
                  </span>
                  <span className="text-[10px] text-tvkRed-700 font-medium uppercase tracking-wider">
                    {t('காங்கேயம் தொகுதி', 'Kangeyam Constituency')}
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="w-11 h-11 rounded-full bg-tvkRed-50 hover:bg-tvkRed-100 text-tvkRed-700 flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
              >
                <X size={22} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-slideUp">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-5 py-4 rounded-2xl text-base font-medium transition-all duration-200 ${
                      active
                        ? 'bg-tvkRed-700 text-white shadow-redGlow'
                        : 'bg-zinc-50 text-zinc-800 hover:bg-tvkRed-50 hover:text-tvkRed-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <Icon size={18} className={active ? 'text-tvkYellow-400' : 'text-tvkRed-700'} />
                      <span>{t(link.labelTa, link.labelEn)}</span>
                    </div>
                    <ArrowRight size={16} className={active ? 'text-tvkYellow-400' : 'text-zinc-400'} />
                  </Link>
                );
              })}
              <Link
                href="/status"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-5 py-4 rounded-2xl text-base font-medium transition-all duration-200 ${
                  isActive('/status')
                    ? 'bg-tvkRed-700 text-white shadow-redGlow'
                    : 'bg-zinc-50 text-zinc-800 hover:bg-tvkRed-50 hover:text-tvkRed-700'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Search
                    size={18}
                    className={isActive('/status') ? 'text-tvkYellow-400' : 'text-tvkRed-700'}
                  />
                  <span>{t('விண்ணப்ப நிலை', 'Track Status')}</span>
                </div>
                <ArrowRight
                  size={16}
                  className={isActive('/status') ? 'text-tvkYellow-400' : 'text-zinc-400'}
                />
              </Link>
            </nav>
          </div>

          {/* Bottom Actions & Language Switcher */}
          <div className="pt-8 space-y-4">
            <div className="flex items-center justify-between bg-zinc-100 p-1.5 rounded-full">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`flex-1 py-2.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  language === 'en' ? 'bg-tvkRed-700 text-white shadow-subtle' : 'text-zinc-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`flex-1 py-2.5 rounded-full text-xs font-medium transition cursor-pointer font-tamil ${
                  language === 'ta' ? 'bg-tvkRed-700 text-white shadow-subtle' : 'text-zinc-600'
                }`}
              >
                தமிழ்
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-4 rounded-full bg-tvkRed-700 text-white font-medium text-sm shadow-redGlow flex items-center justify-center gap-2.5"
              >
                <UserPlus size={17} className="text-tvkYellow-400" />
                <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
              </Link>

              <Link
                href="/complaint"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-4 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-medium text-sm flex items-center justify-center gap-2.5"
              >
                <AlertCircle size={17} />
                <span>{t('குறைதீர்ப்பு மையம்', 'Grievance Desk')}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
