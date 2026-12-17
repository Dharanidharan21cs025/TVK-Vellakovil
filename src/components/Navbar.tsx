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
  Search
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-50 bg-[#F3F0EA]/90 backdrop-blur-md text-[#1D1916] transition-all duration-200 ${
        scrolled ? 'border-b border-stone-300/70 shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-3">
          
          {/* Left: Clean Brand Identity (3 Lines + Circular TVK Profile Emblem) */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0 py-1">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-tvkYellow-400 shadow-sm bg-tvkYellow-400 shrink-0">
              <img
                src="/images/tvk-vijay-emblem.png"
                alt="TVK Thalapathy Vijay Emblem"
                className="w-full h-full object-cover scale-[1.08]"
              />
            </div>
            
            <div className="flex flex-col text-left space-y-0.5">
              <span className={`text-xs sm:text-[13px] font-extrabold text-[#1D1916] tracking-wide leading-none whitespace-nowrap ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('தவெக வெள்ளக்கோவில் கிழக்கு', 'TVK VELLAKOVIL EAST')}
              </span>
              <span className="text-[9px] text-stone-700 tracking-[0.14em] uppercase font-mono font-semibold leading-none whitespace-nowrap">
                {t('காங்கேயம் சட்டமன்றத் தொகுதி', 'KANGEYAM CONSTITUENCY')}
              </span>
              <span className="text-[8.5px] text-[#8B1E1E] tracking-[0.14em] uppercase font-mono font-bold leading-none whitespace-nowrap">
                {t('திருப்பூர் கிழக்கு மாவட்டம்', 'TIRUPPUR EAST DISTRICT')}
              </span>
            </div>
          </Link>

          {/* Center: Floating White Pill Nav Bar (Matching Reference Image) */}
          <nav
            className="hidden lg:flex items-center bg-white/85 backdrop-blur-md border border-white/90 rounded-full p-1 shadow-sm gap-0.5 shrink-0"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-[#221E1B] text-white font-semibold shadow-xs'
                      : 'text-stone-700 hover:text-[#1A1613] hover:bg-stone-100/80'
                  }`}
                >
                  {t(link.labelTa, link.labelEn)}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Toggle, Track Circle & Dark CTA with White Arrow Circle */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            
            {/* Language Switcher Pill */}
            <div className="flex items-center bg-white/85 border border-white/90 p-0.5 rounded-full shadow-sm text-[10px]">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-full font-bold transition-colors cursor-pointer ${
                  language === 'en' 
                    ? 'bg-[#221E1B] text-white shadow-xs' 
                    : 'text-stone-600 hover:text-[#1A1613]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`px-2 py-1 rounded-full font-bold transition-colors cursor-pointer font-tamil ${
                  language === 'ta' 
                    ? 'bg-[#221E1B] text-white shadow-xs' 
                    : 'text-stone-600 hover:text-[#1A1613]'
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* Circular Track Status / Search Icon Button */}
            <Link
              href="/status"
              aria-label={t('விண்ணப்ப நிலை தேடல்', 'Track Application Status')}
              title={t('விண்ணப்ப நிலை சரிபார்க்க', 'Track Application Status')}
              className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-white/90 shadow-sm flex items-center justify-center text-stone-700 hover:text-[#8B1E1E] transition-colors shrink-0"
            >
              <Search size={14} />
            </Link>

            {/* Dark Pill Join Button with Embedded White Circle Arrow */}
            <Link
              href="/register"
              className="pl-4 pr-1 py-1 rounded-full bg-[#221E1B] hover:bg-[#8B1E1E] text-white font-semibold text-[11px] xl:text-xs shadow-md transition-colors duration-200 flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            >
              <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#221E1B] flex items-center justify-center shrink-0">
                <ArrowRight size={13} />
              </span>
            </Link>

          </div>

          {/* Mobile Right Block */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
              className="px-2.5 py-1 rounded-full bg-white/90 text-[#1D1916] text-xs font-bold border border-stone-200 shadow-xs"
            >
              {language === 'ta' ? 'EN' : 'தமிழ்'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-white/90 text-[#1D1916] hover:text-[#8B1E1E] border border-stone-200 shadow-xs"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-t border-stone-200 px-4 pt-3 pb-6 space-y-3 text-[#1D1916] shadow-xl">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-xs font-bold ${
                  isActive(link.href)
                    ? 'text-white bg-[#221E1B]'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t(link.labelTa, link.labelEn)}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-stone-200 flex flex-col gap-2.5">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-[#221E1B] text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
            >
              <UserPlus size={14} className="text-tvkYellow-300" />
              <span>{t('உறுப்பினர் சேர்க்கை', 'Join as Member')}</span>
            </Link>

            <Link
              href="/complaint"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-white text-[#1D1916] font-bold text-xs border border-stone-200 flex items-center justify-center gap-2"
            >
              <AlertCircle size={14} className="text-[#8B1E1E]" />
              <span>{t('குறைதீர்ப்பு மையம்', 'Grievance Desk')}</span>
            </Link>
          </div>
        </div>
      )}

    </header>
  );
};
