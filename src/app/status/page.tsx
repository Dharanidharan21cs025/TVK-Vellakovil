'use client';

import { BackButton } from '@/components/ui/BackButton';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileSearch,
  AlertCircle,
  ShieldCheck,
  User,
  Phone,
  MapPin,
  Calendar,
  Printer,
  ArrowLeft,
  Hash,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { findApplicationByRefAndPhone } from '@/data/storage';
import { Application } from '@/types';
import { StatusBadge } from '@/components/StatusBadge';
import { MemberIdCard } from '@/components/MemberIdCard';

export default function ApplicationStatusPage() {
  const { t, language } = useLanguage();
  const [referenceNumber, setReferenceNumber] = useState('');
  const [mobile, setMobile] = useState('');
  const [result, setResult] = useState<Application | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!referenceNumber.trim()) {
      setErrorMsg(t('விண்ணப்ப எண்ணை உள்ளிடவும்', 'Please enter your reference number'));
      return;
    }

    const digits = mobile.replace(/\D/g, '');
    if (digits.length !== 10) {
      setErrorMsg(
        t(
          'பதிவுசெய்த மொபைல் எண் கட்டாயம் 10 இலக்கங்கள் இருக்க வேண்டும்',
          'Registered mobile number must be exactly 10 digits'
        )
      );
      return;
    }

    const app = findApplicationByRefAndPhone(referenceNumber, digits);
    if (app) {
      setResult(app);
      setErrorMsg('');
    } else {
      setResult(null);
      setErrorMsg(
        t(
          'கொடுக்கப்பட்ட விண்ணப்ப எண் மற்றும் மொபைல் எண்ணிற்கு எந்த பதிவும் காணப்படவில்லை. எண்களை சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
          'No application matching this reference number and mobile number was found.'
        )
      );
    }
  };

  return (
    <div className="bg-zinc-50/70 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Back Button */}
        <div>
          <BackButton />
        </div>

        {/* Left Content + Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="page-hero page-hero-contained space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-tvkRed-50 text-tvkRed-700 text-xs font-medium">
                <FileSearch size={15} />
                <span>{t('விண்ணப்ப நிலை', 'Application Tracker')}</span>
              </div>
              <h1
                className={`text-2xl sm:text-4xl font-semibold text-zinc-900 leading-tight ${
                  language === 'ta' ? 'font-tamil' : 'font-english'
                }`}
              >
                {t('விண்ணப்ப நிலை சரிபார்க்க', 'Track TVK Membership Status')}
              </h1>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {t(
                  'தங்களின் விண்ணப்ப குறிப்பு எண் மற்றும் பதிவு செய்த 10 இலக்க மொபைல் எண்ணை உள்ளிட்டு தற்போதைய நிலையை அறியலாம்.',
                  'Enter your reference number and registered 10-digit mobile number to check approval status and download your Union ID card.'
                )}
              </p>
            </div>

            <div className="glass-card rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-tvkRed-700" />
                <span>{t('மாதிரி சோதனை எண்கள்', 'Demo Reference Numbers')}</span>
              </h3>
              <p className="text-xs text-zinc-500">
                {t('சோதனைக்காக கீழே உள்ள எண்களை கிளிக் செய்யலாம்:', 'Click a demo record to test status tracking:')}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReferenceNumber('TVK-VKV-2026-0012');
                    setMobile('9842198760');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-tvkYellow-100 text-zinc-800 hover:text-tvkRed-800 text-xs font-medium transition cursor-pointer"
                >
                  TVK-VKV-2026-0012 (IT Wing)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceNumber('TVK-VKV-2026-0013');
                    setMobile('9443287654');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-tvkYellow-100 text-zinc-800 hover:text-tvkRed-800 text-xs font-medium transition cursor-pointer"
                >
                  TVK-VKV-2026-0013 (Women Wing)
                </button>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-xl p-7 sm:p-9 space-y-5">
              <form onSubmit={handleSearch} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-2">
                    {t('விண்ணப்ப குறிப்பு எண் *', 'Application Reference Number *')}
                  </label>
                  <div className="relative">
                    <Hash size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={referenceNumber}
                      onChange={(e) => setReferenceNumber(e.target.value)}
                      placeholder="abc-123"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card uppercase transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-2">
                    {t('பதிவு செய்த மொபைல் எண் (10 இலக்கம்) *', 'Registered Mobile Number (10 digits) *')}
                  </label>
                  <div className="relative">
                    <Phone size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="1234567890"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow transition cursor-pointer btn-tvk"
                >
                  <FileSearch size={17} className="text-tvkYellow-400" />
                  <span>{t('நிலையை சரிபார்க்க', 'Track Submission Status')}</span>
                </button>
              </form>

              {errorMsg && (
                <div className="p-4 rounded-xl bg-tvkRed-50 text-tvkRed-800 text-xs flex items-start gap-2.5">
                  <AlertCircle size={16} className="shrink-0 mt-0.5 text-tvkRed-700" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SEARCH RESULT DETAILS */}
        {result && (
          <div className="glass-card rounded-xl p-6 sm:p-9 space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
              <div>
                <span className="text-xs uppercase text-tvkRed-700 font-medium block mb-1">
                  {result.selectedWingNameTa} ({result.selectedWingNameEn})
                </span>
                <h2 className="text-2xl font-semibold text-zinc-900">{result.referenceNumber}</h2>
              </div>
              <StatusBadge status={result.status} size="lg" />
            </div>

            <div className="h-px bg-zinc-100" />

            {result.reviewNotes && (
              <div className="p-4 rounded-xl bg-tvkYellow-50 text-xs text-zinc-800 space-y-1">
                <span className="font-semibold text-tvkRed-800 flex items-center gap-1.5">
                  <ShieldCheck size={15} />
                  {t('ஒன்றிய நிர்வாகியின் குறிப்பு:', 'Union Secretariat Note:')}
                </span>
                <p className="leading-relaxed font-tamil">{result.reviewNotes}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
              <div className="flex items-start gap-2.5">
                <User size={16} className="text-tvkRed-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-500 block text-xs">{t('பெயர்', 'Name')}</span>
                  <span className="font-semibold text-zinc-900">
                    {result.fullNameTa ? `${result.fullNameTa} (${result.fullName})` : result.fullName}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone size={16} className="text-tvkRed-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-500 block text-xs">{t('மொபைல்', 'Mobile')}</span>
                  <span className="font-medium text-zinc-900">{result.mobile}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar size={16} className="text-tvkRed-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-500 block text-xs">{t('பதிவு தேதி', 'Registered On')}</span>
                  <span className="font-medium text-zinc-900">
                    {new Date(result.submissionDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-tvkRed-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-500 block text-xs">{t('பகுதி / வார்டு', 'Panchayat / Ward')}</span>
                  <span className="font-medium text-zinc-900">{result.panchayatOrWard}</span>
                </div>
              </div>
            </div>

            <div className="h-px bg-zinc-100" />

            <div className="space-y-3">
              <h4 className="font-semibold text-xs uppercase tracking-wider text-zinc-700">
                {t('விண்ணப்ப வரலாற்றுப் பதிவு', 'Progression Trail')}
              </h4>
              <div className="space-y-3">
                {result.auditTrail?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs">
                    <div className="w-2 h-2 rounded-xl bg-tvkRed-700 mt-1.5 shrink-0" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-zinc-900">{item.action}</span>
                        <span className="text-zinc-400 text-[11px]">
                          ({new Date(item.timestamp).toLocaleString()})
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-500">
                        {t('மூலம்:', 'By:')} {item.performedBy}
                      </span>
                      {item.note && (
                        <p className="text-[11px] text-zinc-600 mt-0.5 ">&ldquo;{item.note}&rdquo;</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-zinc-100" />

            <MemberIdCard member={result} />

            <div className="pt-2 flex justify-end no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-tvkYellow-400 text-xs font-medium text-zinc-800 hover:text-tvkRed-950 transition cursor-pointer"
              >
                <Printer size={14} />
                <span>{t('அச்சிடுக', 'Print Summary')}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
