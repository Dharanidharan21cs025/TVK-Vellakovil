'use client';

import { BackButton } from '@/components/ui/BackButton';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { SiteLogo } from '@/components/ui/SiteLogo';
import { getSiteMedia } from '@/services/mediaService';
import { AdminUser } from '@/types';

export default function AdminLoginPage() {
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [slideIdx, setSlideIdx] = useState(0);
  const [loginImages, setLoginImages] = useState<string[]>([
    '/images/thalapathy-vijay-hero.jpg',
    '/images/thalapathy-vijay-official.jpg',
    '/images/thalapathy-vijay-portrait.jpg',
  ]);

  useEffect(() => {
    const session = localStorage.getItem('vkv_admin_session');
    if (session) {
      router.push('/admin');
    }
    const media = getSiteMedia();
    if (media.loginImages && media.loginImages.length > 0) {
      setLoginImages(media.loginImages);
    }
  }, [router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % loginImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [loginImages.length]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    if (cleanUser !== 'admin' || cleanPass !== 'admin123') {
      setError(
        t(
          'பயனர் பெயர் அல்லது கடவுச்சொல் தவறானது',
          'Invalid username or password'
        )
      );
      return;
    }

    const adminUser: AdminUser = {
      id: 'admin-1',
      username: 'admin',
      name: t('ஒன்றிய நிர்வாகி', 'Union Administrator'),
      role: 'super_admin',
      titleTa: 'வெள்ளக்கோவில் கிழக்கு ஒன்றிய நிர்வாகி',
      titleEn: 'Vellakovil East Union Admin',
    };

    localStorage.setItem(
      'vkv_admin_session',
      JSON.stringify({
        user: adminUser,
        loginTime: new Date().toISOString(),
      })
    );

    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="max-w-5xl w-full bg-white rounded-xl shadow-cardHover overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Left Side: Animated TVK Visual Showcase */}
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-full overflow-hidden bg-tvkRed-900">
          {loginImages.map((img, idx) => (
            <img
              key={`${img}-${idx}`}
              src={img}
              alt="Tamizhaga Vettri Kazhagam"
              className={`absolute inset-0 w-full h-full object-cover object-top transition-[color,background-color,opacity,transform] duration-1000 ease-out ${
                idx === slideIdx ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          ))}

          {/* Maroon & Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-tvkRed-950/95 via-tvkRed-900/45 to-black/20" />

          {/* Top Badge */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <SiteLogo size="md" />
              <div className="text-white">
                <p className="text-sm font-semibold leading-tight">
                  {t('தமிழக வெற்றிக் கழகம்', 'Tamizhaga Vettri Kazhagam')}
                </p>
                <p className="text-xs text-tvkYellow-400 font-medium">
                  {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Caption & Slide Indicators */}
          <div className="absolute bottom-6 left-6 right-6 z-10 space-y-4 text-white">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-tvkYellow-400 text-tvkRed-950 text-xs font-semibold">
                <ShieldCheck size={13} />
                {t('ஒன்றிய நிர்வாகத் தளம்', 'Union Secretariat Portal')}
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold leading-snug">
                {t(
                  'பிறப்பொக்கும் எல்லா உயிர்க்கும் — மக்கள் சேவை நிர்வாகம்',
                  'All Are Born Equal — Civic Governance Hub'
                )}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {loginImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-xl transition-[color,background-color,opacity,transform] cursor-pointer ${
                    idx === slideIdx ? 'w-7 bg-tvkYellow-400' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Clean Login Form */}
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
          <div className="flex items-center justify-between gap-3">
            <BackButton />

            {/* Single-language Switcher */}
            <div className="flex items-center bg-zinc-100 p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-xl font-medium transition cursor-pointer ${
                  language === 'en' ? 'bg-tvkRed-700 text-white' : 'text-zinc-600'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`px-3 py-1 rounded-xl font-medium transition cursor-pointer font-tamil ${
                  language === 'ta' ? 'bg-tvkRed-700 text-white' : 'text-zinc-600'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          <div className="my-auto py-8 space-y-6">
            <div className="space-y-2">
              <h1
                className={`text-2xl sm:text-3xl font-semibold text-zinc-900 ${
                  language === 'ta' ? 'font-tamil' : 'font-english'
                }`}
              >
                {t('நிர்வாகி உள்நுழைவு', 'Admin Sign In')}
              </h1>
              <p className="text-sm text-zinc-500">
                {t(
                  'உறுப்பினர்கள், புகார்கள், அறிவிப்புகள் மற்றும் இணையதளப் படங்களை நிர்வகிக்க உள்நுழையவும்.',
                  'Sign in to manage members, complaints, announcements, and website images.'
                )}
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-tvkRed-50 text-tvkRed-800 text-xs font-medium flex items-center gap-2.5 animate-fadeIn">
                <AlertCircle size={16} className="shrink-0 text-tvkRed-700" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label htmlFor="login-username" className="block text-xs font-medium text-zinc-700 mb-2">
                  {t('பயனர் பெயர்', 'Username')}
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    id="login-username"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-medium text-zinc-700 mb-2">
                  {t('கடவுச்சொல்', 'Password')}
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    id="login-password"
                    className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-zinc-50 focus:bg-white text-sm text-zinc-900 placeholder:text-zinc-400 outline-none shadow-subtle focus:shadow-card transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-zinc-400 hover:text-tvkRed-700 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-medium text-sm shadow-redGlow flex items-center justify-center gap-2 transition cursor-pointer btn-tvk"
              >
                <span>{t('உள்நுழைக', 'Sign In')}</span>
                <ArrowRight size={16} className="text-tvkYellow-400" />
              </button>
            </form>

          </div>

          <p className="text-xs text-zinc-400 text-center">
            © {new Date().getFullYear()}{' '}
            {t('தமிழக வெற்றிக் கழகம் — வெள்ளக்கோவில் கிழக்கு', 'TVK — Vellakovil East Union')}
          </p>
        </div>
      </div>
    </div>
  );
}
