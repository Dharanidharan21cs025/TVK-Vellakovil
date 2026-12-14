'use client';

import React, { useState, useEffect } from 'react';
import { Megaphone, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getStoredAnnouncements } from '@/data/storage';
import { AnnouncementItem } from '@/types';
import { useLanguage } from './LanguageContext';

export const AnnouncementBanner: React.FC = () => {
  const { t, language } = useLanguage();
  const [featured, setFeatured] = useState<AnnouncementItem | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const list = getStoredAnnouncements();
    const active = list.find(a => a.isFeatured && a.published) || list.find(a => a.published);
    if (active) {
      setFeatured(active);
    }
  }, []);

  if (!featured || dismissed) return null;

  return (
    <div className="bg-tvkRed-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-tvkYellow-400/40 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-extrabold text-[11px] shrink-0 tracking-wider">
            <Megaphone size={12} />
            {t('முக்கிய அறிவிப்பு', 'NOTICE')}
          </span>
          <p className="truncate font-semibold text-white/95 font-tamil">
            {language === 'ta' ? featured.titleTa : featured.titleEn}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/announcements"
            className="hidden sm:inline-flex items-center gap-1 text-tvkYellow-300 hover:text-white font-bold text-xs transition"
          >
            <span>{t('முழு விவரம்', 'Read More')}</span>
            <ArrowRight size={12} />
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="text-white/70 hover:text-white p-1 rounded transition"
            aria-label="Dismiss banner"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
