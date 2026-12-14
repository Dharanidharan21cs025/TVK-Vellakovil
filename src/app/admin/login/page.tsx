'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  ArrowRight, 
  AlertCircle, 
  Sparkles,
  ArrowLeft 
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { INITIAL_ADMIN_USERS } from '@/data/mockData';
import { AdminUser } from '@/types';

export default function AdminLoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const session = localStorage.getItem('vkv_admin_session');
    if (session) {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = (e?: React.FormEvent, presetUser?: AdminUser) => {
    if (e) e.preventDefault();
    setError('');

    let userToAuth: AdminUser | undefined;

    if (presetUser) {
      userToAuth = presetUser;
    } else {
      userToAuth = INITIAL_ADMIN_USERS.find(
        u => u.username.toLowerCase() === username.trim().toLowerCase()
      );
      if (!userToAuth && username.trim().length > 0) {
        userToAuth = {
          id: 'admin-custom',
          username: username.trim(),
          name: username.trim(),
          role: 'reviewer',
          titleTa: 'சரிபார்ப்பு அலுவலர்',
          titleEn: 'Reviewer Officer',
        };
      }
    }

    if (!userToAuth) {
      setError(t('பயனர் பெயர் தவறானது', 'Invalid username or credentials'));
      return;
    }

    localStorage.setItem('vkv_admin_session', JSON.stringify({
      user: userToAuth,
      loginTime: new Date().toISOString(),
    }));

    router.push('/admin');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-borderGrey shadow-card p-8 space-y-6">
        
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-slateText hover:text-charcoal transition"
        >
          <ArrowLeft size={14} />
          <span>{t('முகப்பு பக்கத்திற்கு திரும்புக', 'Back to Public Portal')}</span>
        </Link>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-tvkRed-700 text-tvkYellow-300 flex items-center justify-center mx-auto shadow-md border-2 border-tvkYellow-400">
            <ShieldCheck size={28} />
          </div>
          <h1 className="text-2xl font-extrabold text-charcoal font-tamil">
            {t('நிர்வாக பலகை உள்நுழைவு', 'Admin Portal Sign In')}
          </h1>
          <p className="text-xs text-slateText">
            {t('தமிழக வெற்றிக் கழகம் • வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Tamizhaga Vettri Kazhagam • Vellakovil East')}
          </p>
        </div>

        {/* Quick Demo Role Presets */}
        <div className="p-4 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 space-y-2.5">
          <span className="text-xs font-bold text-tvkRed-900 block flex items-center gap-1.5">
            <Sparkles size={14} className="text-tvkRed-700" />
            {t('முன்மாதிரி விரைவு உள்நுழைவு:', 'Quick Access Role Sign In:')}
          </span>
          <div className="grid grid-cols-1 gap-2 text-xs">
            {INITIAL_ADMIN_USERS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => handleLogin(undefined, u)}
                className="w-full px-3 py-2 rounded-xl bg-white hover:bg-tvkRed-700 hover:text-white border border-borderGrey text-charcoal font-bold text-left transition flex items-center justify-between group"
              >
                <div>
                  <span className="block">{u.name}</span>
                  <span className="text-[11px] opacity-75 font-normal">{u.titleTa} ({u.role})</span>
                </div>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Manual Login Form */}
        <form onSubmit={(e) => handleLogin(e)} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              {t('பயனர் பெயர் (Username)', 'Username')}
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-slateText" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="secretary / superadmin"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              {t('கடவுச்சொல் (Password)', 'Password')}
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3.5 text-slateText" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-sm text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 text-status-error text-xs flex items-center gap-2">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-sm shadow-md transition border border-tvkYellow-400"
          >
            <ShieldCheck size={16} />
            <span>{t('உள்நுழைக (Sign In)', 'Sign In')}</span>
          </button>
        </form>

      </div>
    </div>
  );
}
