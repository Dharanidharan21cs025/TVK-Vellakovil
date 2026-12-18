'use client';

import React from 'react';
import { ShieldCheck, Lock, FileText, Mail, Trash2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      
      {/* Header */}
      <div className="page-hero page-hero-contained space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-tvkRed-50 text-tvkRed-700 font-medium text-xs">
          <ShieldCheck size={14} />
          {t('தனியுரிமைக் கொள்கை & பாதுகாப்பு', 'Privacy & Data Protection')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold text-charcoal font-tamil">
          {t('தனியுரிமை கொள்கை & தரவு பாதுகாப்பு விதிமுறைகள்', 'Privacy Policy & Terms of Data Use')}
        </h1>
        <p className="text-xs text-slateText">
          {t('கடைசியாக புதுப்பிக்கப்பட்டது: நவம்பர் 2026 (Version 1.0)', 'Last updated: November 2026 (Version 1.0)')}
        </p>
      </div>

      {/* Main Points as required by Specification Section 8 */}
      <div className="bg-white rounded-xl shadow-subtle p-8 sm:p-10 shadow-subtle space-y-8 text-xs sm:text-sm text-slateText leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-medium text-charcoal font-tamil flex items-center gap-2">
            <Lock size={18} className="text-tvkRed-700" />
            1. {t('தகவல் சேகரிப்பின் நோக்கம் (Purpose of Data Collection)', 'Purpose of Data Collection')}
          </h2>
          <p>
            {t(
              'வெள்ளக்கோவில் கிழக்கு ஒன்றியத்தின் "தன்னார்வலர் சேர்க்கை" மற்றும் "இளைஞரணி சேர்க்கை" படிவங்கள் வழியாக சேகரிக்கப்படும் தகவல்கள் (பெயர், மொபைல் எண், பிறந்த தேதி, முகவரி, தவெக உறுப்பினர் அட்டை மற்றும் புகைப்படம்), சம்பந்தப்பட்ட விண்ணப்பதாரரின் தகுதியை சரிபார்த்து ஒன்றிய உறுப்பினர் பட்டியலில் சேர்ப்பதற்காக மட்டுமே பயன்படுத்தப்படும்.',
              'Information collected through Volunteer and Youth Wing applications (name, mobile number, date of birth, address, TVK membership card, and passport-size photo) is used exclusively for identity verification and admission into the Vellakovil East Union registry.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-medium text-charcoal font-tamil flex items-center gap-2">
            <ShieldCheck size={18} className="text-tvkRed-700" />
            2. {t('ஆவணப் பாதுகாப்பு & அணுகல் கட்டுப்பாடு (Document Security & Access Control)', 'Document Security & Access Control')}
          </h2>
          <p>
            {t(
              'திட்ட நெறிமுறை Section 8-ன் படி, பதிவேற்றப்படும் உறுப்பினர் அட்டைகள் மற்றும் புகைப்படங்கள் பொதுப் பார்வைக்கு எக்காரணம் கொண்டும் வெளியிடப்படாது. அவை பாதுகாப்பான தனியார் சேமிப்பகத்தில் (Private Storage) பராமரிக்கப்பட்டு, அங்கீகரிக்கப்பட்ட ஒன்றிய செயலாளர் மற்றும் சரிபார்ப்பு அலுவலர்களால் மட்டுமே கால வரம்புக்குட்பட்ட அமர்வு மூலம் பரிசீலிக்கப்படும்.',
              'As specified in Section 8 of the project blueprint, uploaded TVK cards and applicant photos will never be exposed through public URLs. They are stored in private storage and accessible only by authorized administrators through authenticated, time-limited sessions.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-medium text-charcoal font-tamil flex items-center gap-2">
            <FileText size={18} className="text-tvkRed-700" />
            3. {t('தரவு பகிர்வு & மூன்றாம் தரப்பு (No Third-Party Sharing)', 'No Third-Party Sharing')}
          </h2>
          <p>
            {t(
              'விண்ணப்பதாரர்களின் தொலைபேசி எண் அல்லது தனிப்பட்ட விவரங்கள் எந்தவொரு விளம்பர அல்லது வணிக நிறுவனங்களுக்கும் விற்கப்படவோ அல்லது பகிரப்படவோ மாட்டாது.',
              'Applicant personal information is never sold, leased, or shared with commercial or advertising third parties.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-medium text-charcoal font-tamil flex items-center gap-2">
            <Trash2 size={18} className="text-tvkRed-700" />
            4. {t('தரவு நீக்கம் மற்றும் திருத்தம் கோரும் உரிமை (Data Correction & Deletion Requests)', 'Data Correction & Deletion Requests')}
          </h2>
          <p>
            {t(
              'விண்ணப்பதாரர்கள் தங்களின் விவரங்களை திருத்தவோ அல்லது உறுப்பினர் பதிவை முழுமையாக நீக்கவோ விரும்பினால், தங்களின் விண்ணப்ப குறிப்பு எண்ணுடன் ஒன்றிய அலுவலகத்தை அணுகி அல்லது மின்னஞ்சல் வழியாக கோரிக்கை விடுக்கலாம். அத்தகைய கோரிக்கைகள் 7 வேலை நாட்களுக்குள் பரிசீலிக்கப்பட்டு நிறைவேற்றப்படும்.',
              'Applicants have the right to request correction or permanent deletion of their submitted records by contacting the union office with their reference number.'
            )}
          </p>
          <div className="p-4 rounded-xl bg-softBg flex items-center gap-3">
            <Mail size={16} className="text-tvkRed-700 shrink-0" />
            <span className="font-semibold text-charcoal">
              {t('தரவு நீக்க தொடர்பு:', 'Data Request Contact:')} vellakovil.east.union@gmail.com
            </span>
          </div>
        </section>

      </div>

    </div>
  );
}
