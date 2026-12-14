'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export default function ContactPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    panchayat: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-r from-[#180303] via-tvkRed-900 to-[#1A0303] text-white py-8 sm:py-10 border-b-4 border-tvkYellow-400 relative overflow-hidden shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-left">
          
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-white transition">
              {t('முகப்பு', 'Home')}
            </Link>
            <ChevronRight size={13} className="text-tvkYellow-400" />
            <span className="text-tvkYellow-300 font-bold">{t('நேரடி தொடர்பு', 'Contact')}</span>
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-xs uppercase tracking-wider font-mono shadow-xs">
              <MessageSquare size={14} />
              <span>{t('நேரடி தொடர்பு & செயலகம்', 'GET IN TOUCH')}</span>
            </div>
            
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('தொடர்பு கொள்ள', 'Contact Us')}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • தலைமை செயலகம். மக்கள் பிரச்சினைகள், கிராம வளர்ச்சி ஆலோசனைகள் மற்றும் 28 அணிகள் உறுப்பினர் சேர்க்கை தொடர்பான எந்தவொரு கேள்விக்கும் எங்களை அணுகலாம்.',
                'Vellakovil East Union Secretariat. Reach out for civic grievances, community collaboration, or membership enrollment assistance.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-borderGrey p-8 shadow-subtle space-y-6">
              <h3 className={`text-xl font-bold text-charcoal border-b border-borderGrey pb-3 ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                {t('அலுவலக முகவரி & எண்கள்', 'Office & Contact Information')}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0 border border-tvkRed-100">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-charcoal block">
                      {t('அலுவலக முகவரி:', 'Office Location:')}
                    </span>
                    <span className="text-slateText leading-relaxed">
                      {t(
                        'கிழக்கு ஒன்றிய அலுவலகம், காங்கேயம் பிரதான சாலை, வெள்ளக்கோவில், திருப்பூர் மாவட்டம் - 638111, தமிழ்நாடு.',
                        'East Union Office, Kangeyam Main Road, Vellakovil, Tiruppur District - 638111, Tamil Nadu.'
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0 border border-tvkRed-100">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-charcoal block">
                      {t('தொலைபேசி எண்கள்:', 'Phone Numbers:')}
                    </span>
                    <span className="text-slateText font-mono font-bold block">+91 98421 54321</span>
                    <span className="text-slateText font-mono font-bold block">+91 94432 10987</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0 border border-tvkRed-100">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-charcoal block">
                      {t('மின்னஞ்சல் முகவரி:', 'Email Address:')}
                    </span>
                    <span className="text-slateText">vellakovil.east.union@gmail.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0 border border-tvkRed-100">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-charcoal block">
                      {t('வேலை நேரம்:', 'Office Working Hours:')}
                    </span>
                    <span className="text-slateText">
                      {t('திங்கள் - சனி: காலை 9:00 - மாலை 7:00 வரை', 'Monday - Saturday: 9:00 AM - 7:00 PM')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-borderGrey p-8 sm:p-10 shadow-subtle">
              <h3 className="text-xl font-bold text-charcoal font-tamil mb-2">
                {t('கருத்துகள் அல்லது கோரிக்கைகளை அனுப்பவும்', 'Send a Message')}
              </h3>
              <p className="text-xs text-slateText mb-6 font-tamil">
                {t(
                  'தங்களின் கருத்துகள் ஒன்றிய நிர்வாகத்திற்கு நேரடியாக கொண்டு செல்லப்படும்.',
                  'Reach out for queries or local community issues in Vellakovil East.'
                )}
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-800 font-tamil">
                    {t('தங்களின் செய்தி பெறப்பட்டது!', 'Message Received!')}
                  </h4>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    {t(
                      'நன்றி. தங்களின் கருத்து வெள்ளக்கோவில் கிழக்கு ஒன்றிய நிர்வாகத்தின் கவனத்திற்கு கொண்டு செல்லப்பட்டுள்ளது.',
                      'Thank you. Your message has been routed to the union executive desk.'
                    )}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', panchayat: '', message: '' });
                    }}
                    className="text-xs font-bold text-emerald-800 underline pt-2"
                  >
                    {t('மற்றுமொரு செய்தி அனுப்ப', 'Send another message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1">
                      {t('தங்கள் பெயர்', 'Your Name')} <span className="text-status-error">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="எ.கா. சு. மதியழகன்"
                      className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('மொபைல் எண்', 'Mobile Number')} <span className="text-status-error">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="9842100000"
                        className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('பகுதி / வார்டு / ஊராட்சி', 'Panchayat / Ward')}
                      </label>
                      <input
                        type="text"
                        value={formData.panchayat}
                        onChange={(e) => setFormData({ ...formData, panchayat: e.target.value })}
                        placeholder="எ.கா. வெள்ளக்கோவில் வார்டு 4"
                        className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1">
                      {t('தங்களின் செய்தி அல்லது கருத்து', 'Message or Feedback')} <span className="text-status-error">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="தங்களின் கருத்து அல்லது கோரிக்கையை இங்கு எழுதவும்..."
                      className="w-full px-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-sm shadow-md transition border border-tvkYellow-400"
                  >
                    <Send size={16} />
                    <span>{t('செய்தியை அனுப்பவும்', 'Send Message')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
