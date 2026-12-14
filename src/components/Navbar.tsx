'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  UserPlus, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', labelTa: 'முகப்பு', labelEn: 'Home' },
    { href: '/wings', labelTa: '28 அணிகள்', labelEn: '28 Wings' },
    { href: '/activities', labelTa: 'களப்பணிகள்', labelEn: 'Activities' },
    { href: '/complaint', labelTa: 'புகார் பதிவு', labelEn: 'Grievances' },
    { href: '/announcements', labelTa: 'அறிவிப்புகள்', labelEn: 'Notices' },
    { href: '/gallery', labelTa: 'படத்தொகுப்பு', labelEn: 'Gallery' },
    { href: '/contact', labelTa: 'தொடர்பு', labelEn: 'Contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Do not render public navbar on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-[#140303]/95 backdrop-blur-md border-b border-white/10 text-white shadow-lg transition-colors">

      {/* MAIN FOSTER MINIMALIST BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          
          {/* Left: Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0 py-1">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-tvkRed-700 via-tvkRed-800 to-tvkRed-900 flex items-center justify-center text-tvkYellow-300 shadow-sm border border-tvkYellow-400/80 group-hover:scale-105 transition-transform shrink-0 font-tamil font-black text-sm">
              வெ
            </div>
            
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5">
                <span className={`text-sm sm:text-base font-extrabold text-white tracking-tight leading-tight ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                  {t('தமிழக வெற்றிக் கழகம்', 'Tamizhaga Vettri Kazhagam')}
                </span>
                <span className="hidden sm:inline-block px-1 py-0.5 rounded bg-tvkYellow-400 text-tvkRed-950 text-[9px] font-black font-mono leading-none">
                  TVK
                </span>
              </div>
              <span className="text-[10px] text-tvkYellow-400/90 tracking-wider uppercase font-mono font-medium">
                {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Minimalist Nav Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-white/15 text-tvkYellow-300 font-bold border border-white/20'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {t(link.labelTa, link.labelEn)}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Toggle & White Pill Action Button */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            
            {/* Language Switcher */}
            <div className="flex items-center bg-white/10 p-0.5 rounded-full border border-white/15 text-[10px]">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-0.5 rounded-full font-bold transition cursor-pointer ${
                  language === 'en' 
                    ? 'bg-tvkYellow-400 text-slate-950 shadow-xs' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`px-2.5 py-0.5 rounded-full font-bold transition cursor-pointer font-tamil ${
                  language === 'ta' 
                    ? 'bg-tvkYellow-400 text-slate-950 shadow-xs' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* White Pill Join Button */}
            <Link
              href="/register"
              className="px-4 py-1.5 rounded-full bg-white hover:bg-tvkYellow-300 text-slate-950 font-extrabold text-[11px] shadow-md transition flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <UserPlus size={13} className="text-tvkRed-700" />
              <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
              <ArrowRight size={12} />
            </Link>

          </div>

          {/* Mobile Right Block */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
              className="px-2.5 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/15"
            >
              {language === 'ta' ? 'EN' : 'தமிழ்'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-xl bg-white/10 text-white hover:text-tvkYellow-300 border border-white/15"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#180303] border-t border-white/10 px-4 pt-3 pb-6 space-y-3 text-white shadow-2xl">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-xs font-bold ${
                  isActive(link.href)
                    ? 'text-tvkYellow-300 bg-white/10 border border-tvkYellow-400/40 font-extrabold'
                    : 'text-white/80 hover:bg-white/5'
                }`}
              >
                {t(link.labelTa, link.labelEn)}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-white text-slate-950 font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
            >
              <UserPlus size={14} className="text-tvkRed-700" />
              <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
            </Link>

            <Link
              href="/complaint"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-white/10 text-white font-bold text-xs border border-white/15 flex items-center justify-center gap-2"
            >
              <AlertCircle size={14} className="text-tvkYellow-400" />
              <span>{t('குறைதீர்ப்பு மையம்', 'Grievance Desk')}</span>
            </Link>
          </div>
        </div>
      )}

    </header>
  );
};
