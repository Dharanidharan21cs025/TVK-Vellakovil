'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  User,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { CustomSelect } from '@/components/ui/CustomSelect';

export default function ContactPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    panchayat: '',
    message: '',
  });
  const [phoneError, setPhoneError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const panchayatOptions = [
    { value: 'Velampalayam', label: t('வேலம்பாளையம் ஊராட்சி', 'Velampalayam Panchayat') },
    { value: 'Velappanayakan Valasu', label: t('வேலப்பநாயக்கன்வலசு ஊராட்சி', 'Velappanayakan Valasu Panchayat') },
    { value: 'Other / General', label: t('மற்றவை / பொது', 'Other / General') },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setPhoneError(t('தொலைபேசி எண் கட்டாயம் 10 இலக்கங்கள் இருக்க வேண்டும்', 'Phone number must be exactly 10 digits'));
      return;
    }
    setPhoneError('');
    if (!formData.name.trim() || !formData.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-zinc-50/70 min-h-screen pb-20">
      {/* Header */}
      <section className="page-hero text-zinc-700 py-10 sm:py-14 relative overflow-hidden shadow-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10 text-left">
          

          <div className="space-y-2 max-w-3xl pt-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-tvkYellow-400 text-tvkRed-950 font-semibold text-xs uppercase tracking-wider">
              <MessageSquare size={14} />
              <span>{t('நேரடி தொடர்பு & செயலகம்', 'GET IN TOUCH')}</span>
            </div>

            <h1
              className={`text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-700 ${
                language === 'ta' ? 'font-tamil' : 'font-english'
              }`}
            >
              {t('தொடர்பு கொள்ள', 'Contact Us')}
            </h1>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
              {t(
                'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • தலைமை செயலகம். மக்கள் பிரச்சினைகள், கிராம வளர்ச்சி ஆலோசனைகள் மற்றும் 28 அணிகள் உறுப்பினர் சேர்க்கை தொடர்பான எந்தவொரு கேள்விக்கும் எங்களை அணுகலாம்.',
                'Vellakovil East Union Secretariat. Reach out for civic grievances, community collaboration, or membership enrollment assistance.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Left Info, Right Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-card rounded-xl p-7 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-medium text-tvkRed-700 uppercase tracking-wider">
                  {t('ஒன்றிய செயலகம்', 'Union Secretariat')}
                </span>
                <h2
                  className={`text-xl sm:text-2xl font-semibold text-zinc-900 ${
                    language === 'ta' ? 'font-tamil' : 'font-english'
                  }`}
                >
                  {t('அலுவலக முகவரி & எண்கள்', 'Office & Contact Information')}
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 block mb-0.5">
                      {t('அலுவலக முகவரி', 'Office Location')}
                    </span>
                    <span className="text-zinc-600 leading-relaxed text-xs sm:text-sm">
                      {t(
                        'கிழக்கு ஒன்றிய அலுவலகம், காங்கேயம் பிரதான சாலை, வெள்ளக்கோவில், திருப்பூர் மாவட்டம் - 638111, தமிழ்நாடு.',
                        'East Union Office, Kangeyam Main Road, Vellakovil, Tiruppur District - 638111, Tamil Nadu.'
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 block mb-0.5">
                      {t('தொலைபேசி எண்கள்', 'Phone Numbers')}
                    </span>
                    <span className="text-zinc-700 font-medium block">+91 98421 54321</span>
                    <span className="text-zinc-700 font-medium block">+91 94432 10987</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 block mb-0.5">
                      {t('மின்னஞ்சல் முகவரி', 'Email Address')}
                    </span>
                    <span className="text-zinc-600 break-all">vellakovil.east.union@gmail.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 block mb-0.5">
                      {t('வேலை நேரம்', 'Office Working Hours')}
                    </span>
                    <span className="text-zinc-600">
                      {t('திங்கள் - சனி: காலை 9:00 - மாலை 7:00 வரை', 'Monday - Saturday: 9:00 AM - 7:00 PM')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-tvkRed-50/70 flex items-center gap-3 text-xs text-tvkRed-800">
                <ShieldCheck size={18} className="shrink-0 text-tvkRed-700" />
                <span>
                  {t(
                    'அனைத்து கோரிக்கைகளும் 48 மணி நேரத்திற்குள் பரிசீலிக்கப்படும்.',
                    'All inquiries are reviewed by the Union Secretariat within 48 hours.'
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-xl p-7 sm:p-10">
              <h3 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-1.5">
                {t('கருத்துகள் அல்லது கோரிக்கைகளை அனுப்பவும்', 'Send a Message')}
              </h3>
              <p className="text-sm text-zinc-500 mb-7">
                {t(
                  'தங்களின் கருத்துகள் ஒன்றிய நிர்வாகத்திற்கு நேரடியாக கொண்டு செல்லப்படும்.',
                  'Reach out for queries or local community issues in Vellakovil East.'
                )}
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-50 text-center space-y-4 animate-scaleUp">
                  <div className="w-14 h-14 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h4 className="text-xl font-semibold text-emerald-800">
                    {t('தங்களின் செய்தி பெறப்பட்டது!', 'Message Received!')}
                  </h4>
                  <p className="text-sm text-emerald-700 max-w-md mx-auto">
                    {t(
                      'வெள்ளக்கோவில் கிழக்கு ஒன்றிய நிர்வாகிகள் விரைவில் தங்களைத் தொடர்பு கொள்வார்கள்.',
                      'Our Vellakovil East Union office bearers will get back to you shortly.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', panchayat: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-tvkRed-700 text-white text-sm font-medium shadow-redGlow cursor-pointer"
                  >
                    {t('மற்றொரு செய்தி அனுப்ப', 'Send Another Message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 mb-2">
                        {t('தங்களின் பெயர் *', 'Your Name *')}
                      </label>
                      <div className="relative">
                        <User size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="abc"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-700 mb-2">
                        {t('மொபைல் எண் (10 இலக்கம்) *', 'Mobile Number (10 digits) *')}
                      </label>
                      <div className="relative">
                        <Phone size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={formData.phone}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setFormData({ ...formData, phone: digits });
                            if (digits.length === 10) setPhoneError('');
                          }}
                          placeholder="1234567890"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                        />
                      </div>
                      {phoneError && <p className="text-xs text-tvkRed-700 mt-1">{phoneError}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-2">
                      {t('ஊராட்சி / பகுதி', 'Panchayat / Area')}
                    </label>
                    <CustomSelect
                      value={formData.panchayat}
                      onChange={(val) => setFormData({ ...formData, panchayat: val })}
                      options={panchayatOptions}
                      placeholder={t('ஊராட்சியைத் தேர்ந்தெடுக்கவும்', 'Select Panchayat')}
                      icon={<Building2 size={16} />}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-2">
                      {t('செய்தி / விவரம் *', 'Message / Details *')}
                    </label>
                    <div className="relative">
                      <MessageSquare size={16} className="text-zinc-400 absolute left-4 top-4 pointer-events-none" />
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="abc..."
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow transition cursor-pointer btn-tvk"
                  >
                    <Send size={16} className="text-tvkYellow-400" />
                    <span>{t('செய்தியை அனுப்புக', 'Send Message')}</span>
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
