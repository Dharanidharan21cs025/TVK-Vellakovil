'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FileSearch, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  User, 
  Phone, 
  MapPin, 
  Calendar,
  Printer,
  Sparkles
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
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<Application | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSearched(true);

    if (!referenceNumber.trim()) {
      setErrorMsg(t('விண்ணப்ப எண்ணை உள்ளிடவும்', 'Please enter your reference number'));
      return;
    }

    if (!mobile.trim()) {
      setErrorMsg(t('பதிவுசெய்த மொபைல் எண்ணை உள்ளிடவும்', 'Please enter your registered mobile number'));
      return;
    }

    const app = findApplicationByRefAndPhone(referenceNumber, mobile);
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center mx-auto border-2 border-tvkRed-200">
          <FileSearch size={22} />
        </div>
        <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
          {t('விண்ணப்ப நிலை சரிபார்க்க', 'Track TVK Membership Status')}
        </h1>
        <p className={`text-xs sm:text-sm text-slateText ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
          {t(
            'தங்களின் விண்ணப்ப குறிப்பு எண் மற்றும் பதிவு செய்த மொபைல் எண்ணை உள்ளிட்டு தற்போதைய நிலையை அறியலாம்.',
            'Enter your reference number (e.g. TVK-VKV-2026-0012) and registered mobile number.'
          )}
        </p>
      </div>

      {/* Search Card */}
      <div className="bg-white rounded-3xl border border-borderGrey shadow-subtle p-6 sm:p-8 max-w-xl mx-auto">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-charcoal mb-1.5">
              {t('விண்ணப்ப குறிப்பு எண்', 'Application Reference Number')}
            </label>
            <input
              type="text"
              value={referenceNumber}
              onChange={(e) => setReferenceNumber(e.target.value)}
              placeholder={t('எ.கா. TVK-VKV-2026-0012', 'e.g. TVK-VKV-2026-0012')}
              className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal font-mono outline-none focus:ring-2 focus:ring-tvkRed-500/20 uppercase"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1.5">
              {t('பதிவு செய்த மொபைல் எண்', 'Registered Mobile Number')}
            </label>
            <input
              type="tel"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder={t('10 இலக்க மொபைல் எண்', '10-digit mobile number')}
              className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-sm shadow-md transition border border-tvkYellow-400"
          >
            <FileSearch size={16} />
            <span>{t('நிலையை சரிபார்க்க', 'Track Submission Status')}</span>
          </button>
        </form>

        {/* Demo Helper Links */}
        <div className="mt-4 pt-3 border-t border-borderGrey text-center text-xs text-slateText">
          <p className="text-[11px] text-slateText/80 mb-1">
            {t('மாதிரி சோதனை எண்கள் (Demo reference codes):', 'Try demo reference numbers:')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => {
                setReferenceNumber('TVK-VKV-2026-0012');
                setMobile('9842198760');
              }}
              className="px-2.5 py-1 rounded-lg bg-softBg hover:bg-tvkRed-50 text-charcoal hover:text-tvkRed-700 border border-borderGrey transition font-bold"
            >
              TVK-VKV-2026-0012 (IT Wing)
            </button>
            <button
              type="button"
              onClick={() => {
                setReferenceNumber('TVK-VKV-2026-0013');
                setMobile('9443287654');
              }}
              className="px-2.5 py-1 rounded-lg bg-softBg hover:bg-tvkRed-50 text-charcoal hover:text-tvkRed-700 border border-borderGrey transition font-bold"
            >
              TVK-VKV-2026-0013 (Women Wing)
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-status-error text-xs max-w-xl mx-auto flex items-start gap-2.5">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* SEARCH RESULT DETAILS */}
      {result && (
        <div className="bg-white rounded-3xl border border-borderGrey shadow-card p-6 sm:p-8 max-w-2xl mx-auto space-y-6 animate-fadeIn">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-borderGrey">
            <div>
              <span className="text-xs font-mono uppercase text-tvkRed-700 font-bold block mb-1">
                {result.selectedWingNameTa} ({result.selectedWingNameEn})
              </span>
              <h2 className="text-2xl font-bold font-mono text-charcoal">
                {result.referenceNumber}
              </h2>
            </div>
            <div>
              <StatusBadge status={result.status} size="lg" />
            </div>
          </div>

          {/* Reviewer Note */}
          {result.reviewNotes && (
            <div className="p-4 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 text-xs text-charcoal space-y-1">
              <span className="font-bold text-tvkRed-900 flex items-center gap-1.5">
                <ShieldCheck size={14} />
                {t('ஒன்றிய நிர்வாகியின் குறிப்பு:', 'Union Secretariat Note:')}
              </span>
              <p className="leading-relaxed font-tamil">{result.reviewNotes}</p>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <User size={16} className="text-slateText shrink-0 mt-0.5" />
              <div>
                <span className="text-slateText block text-xs">{t('பெயர்:', 'Name:')}</span>
                <span className="font-bold text-charcoal">
                  {result.fullNameTa ? `${result.fullNameTa} (${result.fullName})` : result.fullName}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone size={16} className="text-slateText shrink-0 mt-0.5" />
              <div>
                <span className="text-slateText block text-xs">{t('மொபைல்:', 'Mobile:')}</span>
                <span className="font-mono font-bold text-charcoal">{result.mobile}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar size={16} className="text-slateText shrink-0 mt-0.5" />
              <div>
                <span className="text-slateText block text-xs">{t('பதிவு தேதி:', 'Registered On:')}</span>
                <span className="font-semibold text-charcoal">
                  {new Date(result.submissionDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-slateText shrink-0 mt-0.5" />
              <div>
                <span className="text-slateText block text-xs">{t('பகுதி / வார்டு:', 'Panchayat / Ward:')}</span>
                <span className="font-semibold text-charcoal">{result.panchayatOrWard}</span>
              </div>
            </div>
          </div>

          {/* Timeline / Audit trail */}
          <div className="pt-4 border-t border-borderGrey space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-charcoal">
              {t('விண்ணப்ப வரலாற்றுப் பதிவு (Audit Trail)', 'Progression Trail')}
            </h4>
            <div className="space-y-3">
              {result.auditTrail?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-tvkRed-600 mt-1.5 shrink-0"></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-charcoal">{item.action}</span>
                      <span className="text-slateText text-[11px]">
                        ({new Date(item.timestamp).toLocaleString()})
                      </span>
                    </div>
                    <span className="text-[11px] text-slateText">
                      {t('மூலம்:', 'By:')} {item.performedBy}
                    </span>
                    {item.note && (
                      <p className="text-[11px] text-slateText/90 mt-0.5 italic">
                        &quot;{item.note}&quot;
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Downloadable & Printable Front/Back Union ID Card */}
          <div className="pt-4 border-t border-borderGrey">
            <MemberIdCard member={result} />
          </div>

          <div className="pt-2 flex justify-end no-print">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-borderGrey hover:bg-softBg text-xs font-bold text-charcoal transition"
            >
              <Printer size={14} />
              <span>{t('அச்சிடுக (Print Status)', 'Print Summary')}</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
