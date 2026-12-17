'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  ArrowLeft,
  User,
  CreditCard,
  MapPin,
  Droplets,
  QrCode,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { findApplicationByRef } from '@/data/storage';
import { Application } from '@/types';
import { StatusBadge } from '@/components/StatusBadge';

function VerifyMemberContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const refParam = searchParams.get('ref') || '';

  const [member, setMember] = useState<Application | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (refParam) {
      const found = findApplicationByRef(refParam);
      setMember(found || null);
    } else {
      setMember(null);
    }
    setLoaded(true);
  }, [refParam]);

  if (!loaded) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-sm text-slateText">
        {t('சரிபார்க்கப்படுகிறது...', 'Verifying membership record...')}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slateText hover:text-charcoal transition"
        >
          <ArrowLeft size={15} />
          <span>{t('முகப்பு', 'Back to Home')}</span>
        </Link>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-tvkRed-700 font-mono">
          <QrCode size={14} />
          TVK QR VERIFICATION
        </span>
      </div>

      {!member ? (
        <div className="bg-white rounded-3xl border border-borderGrey shadow-card p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <AlertCircle size={28} />
          </div>
          <h1 className={`text-xl font-extrabold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
            {t('உறுப்பினர் பதிவு காணப்படவில்லை', 'Member Record Not Found on This Device')}
          </h1>
          <p className="text-xs sm:text-sm text-slateText max-w-lg mx-auto leading-relaxed">
            {refParam
              ? t(
                  `குறிப்பு எண் "${refParam}" இந்த சாதனத்தின் உள்ளூர் சேமிப்பில் (localStorage) இல்லை. பிற தொலைபேசிகளில் QR ஸ்கேன் செய்யும்போது நேரடியாக சரிபார்க்க, இணையதளத்துடன் مرکزی தரவுத்தளம் (Database) இணைக்கப்பட வேண்டும்.`,
                  `Reference "${refParam}" was not found in this browser's localStorage. For cross-device QR scanning, connect a central database (e.g. Supabase/Firebase) to this site.`
                )
              : t(
                  'செல்லுபடியாகும் உறுப்பினர் எண் (?ref=...) வழங்கப்படவில்லை.',
                  'No membership reference number was provided in the QR link.'
                )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://tvk.family"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-500 text-charcoal font-extrabold text-xs shadow-sm transition"
            >
              <span>{t('tvk.family அதிகாரப்பூர்வ தளம்', 'Open Official tvk.family')}</span>
              <ExternalLink size={13} />
            </a>
            <Link
              href="/status"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs transition"
            >
              <span>{t('விண்ணப்ப நிலை தேடு', 'Track Status')}</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-tvkRed-600 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-borderGrey">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl border-2 border-tvkYellow-400 bg-slate-100 overflow-hidden flex items-center justify-center shrink-0">
                {member.photoFileUrl ? (
                  <img
                    src={member.photoFileUrl}
                    alt={member.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={28} className="text-slate-400" />
                )}
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mb-1">
                  <ShieldCheck size={12} />
                  {t('வெள்ளக்கோவில் கிழக்கு ஒன்றிய சரிபார்க்கப்பட்ட உறுப்பினர்', 'Verified Union Member')}
                </span>
                <h1 className="text-xl font-extrabold text-charcoal font-tamil">
                  {member.fullNameTa ? `${member.fullNameTa} (${member.fullName})` : member.fullName}
                </h1>
                <p className="text-xs font-mono font-bold text-tvkRed-700">{member.referenceNumber}</p>
              </div>
            </div>
            <StatusBadge status={member.status} size="lg" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-softBg p-4 rounded-2xl border border-borderGrey">
            <div>
              <span className="text-slateText block">{t('அணி:', 'Wing:')}</span>
              <span className="font-bold text-tvkRed-700">
                {language === 'ta' ? member.selectedWingNameTa : member.selectedWingNameEn}
              </span>
            </div>
            <div className="flex items-start gap-1.5">
              <Droplets size={14} className="text-tvkRed-700 mt-0.5 shrink-0" />
              <div>
                <span className="text-slateText block">{t('வயது & இரத்த வகை:', 'Age & Blood Group:')}</span>
                <span className="font-bold text-charcoal">
                  {member.age || '—'} yrs • {member.bloodGroup || '—'}
                </span>
              </div>
            </div>
            <div className="sm:col-span-2 flex items-start gap-1.5">
              <MapPin size={14} className="text-tvkRed-700 mt-0.5 shrink-0" />
              <div>
                <span className="text-slateText block">{t('பகுதி:', 'Area:')}</span>
                <span className="font-semibold text-charcoal">{member.panchayatOrWard}</span>
              </div>
            </div>
          </div>

          {/* Uploaded Official TVK Membership Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-extrabold text-tvkRed-950 flex items-center gap-1.5">
                <CreditCard size={16} className="text-tvkRed-700" />
                {t('பதிவேற்றப்பட்ட அதிகாரப்பூர்வ தவெக உறுப்பினர் அட்டை', 'Uploaded Official TVK Membership Card')}
              </span>
              <a
                href="https://tvk.family"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-tvkRed-700 hover:underline inline-flex items-center gap-1"
              >
                <span>{t('tvk.family போர்டல்', 'Official tvk.family')}</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {member.tvkCardFileUrl ? (
              <div className="rounded-xl overflow-hidden border border-borderGrey bg-white p-2 flex items-center justify-center">
                <img
                  src={member.tvkCardFileUrl}
                  alt="Official TVK Membership Card"
                  className="max-h-96 w-auto object-contain rounded-lg"
                />
              </div>
            ) : (
              <p className="text-xs text-slate-600">
                {t(
                  'இந்த மாதிரி பதிவில் தவெக அட்டை படம் இணைக்கப்படவில்லை. அதிகாரப்பூர்வ அட்டையை tvk.family தளத்தில் சரிபார்க்கலாம்.',
                  'No uploaded TVK card image is attached to this sample record. Verify directly on tvk.family.'
                )}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl mx-auto px-4 py-16 text-center text-sm text-slateText">
          Loading verification...
        </div>
      }
    >
      <VerifyMemberContent />
    </Suspense>
  );
}
