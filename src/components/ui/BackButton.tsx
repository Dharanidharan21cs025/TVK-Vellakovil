'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export function BackButton({ fallbackHref = '/wings' }: { fallbackHref?: string }) {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.replace(fallbackHref);
      }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-zinc-700 hover:bg-tvkRed-50 hover:text-tvkRed-700 text-xs font-medium transition-colors"
    >
      <ArrowLeft size={15} />
      <span>{t('பின்செல்', 'Back')}</span>
    </button>
  );
}
