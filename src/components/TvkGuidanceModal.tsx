'use client';

import React from 'react';
import { ExternalLink, CheckCircle, ShieldCheck, Bookmark, ArrowRight, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface TvkGuidanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  formType?: 'volunteer' | 'youth_wing';
}

export const TvkGuidanceModal: React.FC<TvkGuidanceModalProps> = ({ isOpen, onClose, formType }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-none animate-fadeIn">
      <div 
        className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden shadow-subtle animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-xl hover:bg-white/10 transition"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white/20 text-xs font-semibold mb-2">
            <ShieldCheck size={14} />
            {t('முக்கிய வழிகாட்டுதல்', 'Mandatory Requirement')}
          </div>
          <h3 className="text-xl font-semibold font-tamil">
            {t('தவெக உறுப்பினர் அட்டை பெறுவது எப்படி?', 'How to obtain your TVK Membership Card?')}
          </h3>
          <p className="text-sm text-white/90 mt-1">
            {t(
              'விண்ணப்பத்திற்கு தவெக உறுப்பினர் அட்டை கட்டாயமாகும். கீழ்கண்ட எளிய முறையில் உடனே பதிவிறக்கம் செய்யலாம்.',
              'A valid TVK membership card is mandatory. Follow these simple steps to obtain your card instantly.'
            )}
          </p>
        </div>

        {/* Steps */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-7 h-7 rounded-xl bg-primary-100 text-primary-600 font-semibold flex items-center justify-center shrink-0 text-sm">
              1
            </div>
            <div>
              <p className="font-semibold text-charcoal text-sm">
                {t('அதிகாரப்பூர்வ தளத்திற்கு செல்லுங்கள்', 'Visit the Official Membership Portal')}
              </p>
              <p className="text-xs text-slateText mt-0.5">
                {t(
                  'கீழேயுள்ள பொத்தானை அழுத்தி tvk.family இணையதளத்திற்கு செல்லவும்.',
                  'Click the button below to visit https://tvk.family in a new window.'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-7 h-7 rounded-xl bg-primary-100 text-primary-600 font-semibold flex items-center justify-center shrink-0 text-sm">
              2
            </div>
            <div>
              <p className="font-semibold text-charcoal text-sm">
                {t('உங்கள் விவரங்களை பதிவு செய்யுங்கள்', 'Register with your Mobile Number')}
              </p>
              <p className="text-xs text-slateText mt-0.5">
                {t(
                  'ஓடிபி (OTP) சரிபார்ப்பை முடித்து உங்கள் டிஜிட்டல் உறுப்பினர் அட்டையை பதிவிறக்கம் (Download) செய்து கொள்ளுங்கள்.',
                  'Verify via OTP, fill basic details, and download your official digital card (PNG/JPG/PDF).'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-7 h-7 rounded-xl bg-primary-100 text-primary-600 font-semibold flex items-center justify-center shrink-0 text-sm">
              3
            </div>
            <div>
              <p className="font-semibold text-charcoal text-sm">
                {t('இங்கு திரும்பி வந்து பதிவேற்றவும்', 'Return Here & Upload Your Card')}
              </p>
              <p className="text-xs text-slateText mt-0.5">
                {t(
                  'உங்கள் படிவ விவரங்கள் தானாக சேமிக்கப்பட்டுள்ளன (Draft Saved). திரும்ப வந்து அட்டையை பதிவேற்றி உடனே விண்ணப்பிக்கலாம்.',
                  'Your draft details on this form are safely auto-saved. Return to this tab and upload your card to complete submission.'
                )}
              </p>
            </div>
          </div>

          {/* Draft Note */}
          <div className="bg-primary-50/60 shadow-subtle rounded-xl p-3.5 flex items-center gap-3">
            <Bookmark className="text-primary-600 shrink-0" size={18} />
            <p className="text-xs text-charcoal">
              <span className="font-semibold">
                {t('படிவ சேமிப்பு உறுதி:', 'Draft Auto-Preserve Active:')}
              </span>{' '}
              {t(
                'நீங்கள் உள்ளிட்ட விவரங்கள் அழியாது. tvk.family முடித்து திரும்பி வரும் போது அப்படியே இருக்கும்.',
                'Any information you already typed is saved in your browser draft and will not be lost.'
              )}
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
          <a
            href="https://tvk.family"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold text-sm shadow-md shadow-primary-500/20 transition-[color,background-color,opacity,transform] hover:translate-y-[-1px]"
          >
            <span>tvk.family {t('தளம் செல்ல', 'Visit tvk.family')}</span>
            <ExternalLink size={16} />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 rounded-xl shadow-subtle hover:bg-softBg text-charcoal font-medium text-sm transition"
          >
            {t('புரிந்தது, திரும்புக', 'I have it / Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
