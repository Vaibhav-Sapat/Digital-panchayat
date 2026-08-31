import React, { useState } from 'react';
import { UserAccount } from '../types';
import { Language, translations } from '../translations';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  lang: Language;
  onSelectLang: (lang: Language) => void;
  currentUser: UserAccount | null;
  onOpenAuth: (role?: 'citizen' | 'staff' | 'admin') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  lang,
  onSelectLang,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
<<<<<<< HEAD
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100/80 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,118,110,0.08)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <button
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-800 shadow-[0_8px_24px_rgba(16,185,129,0.18)] transition-transform duration-200 group-hover:scale-105">
=======
    <header className="bg-white border-b border-slate-200 sticky top-0 w-full z-40 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center gap-4">
        {/* Left: Emblem & Portal Title */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shadow-xs group-hover:bg-blue-100 transition-colors">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            <span className="material-symbols-outlined text-2xl sm:text-3xl">
              account_balance
            </span>
          </div>
          <div>
<<<<<<< HEAD
            <span className="block text-base font-black tracking-tight text-slate-900 sm:text-xl">
              {t.fullPortalName}
            </span>
            <span className="block text-[11px] font-semibold text-slate-500 sm:text-xs">
=======
            <span className="text-base sm:text-xl font-bold text-blue-900 tracking-tight block leading-tight">
              {t.fullPortalName}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 font-medium block">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              {t.subPortalName}
            </span>
          </div>
        </button>

<<<<<<< HEAD
        <nav className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => onNavigate('home')}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all ${
              currentView === 'home'
                ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-700'
=======
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            onClick={() => onNavigate('home')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'home'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.home}
          </button>

          <button
            onClick={() => onNavigate('services')}
<<<<<<< HEAD
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all ${
              currentView === 'services' || currentView === 'birth' || currentView === 'death'
                ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-700'
=======
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'services' || currentView === 'birth' || currentView === 'death'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.services}
          </button>

          <button
            onClick={() => onNavigate('track')}
<<<<<<< HEAD
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all ${
              currentView === 'track'
                ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-700'
=======
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'track'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.track}
          </button>

          <button
            onClick={() => onNavigate('announcements')}
<<<<<<< HEAD
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-100 hover:text-emerald-700"
=======
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            {t.announcementsNav}
          </button>

          <button
            onClick={() => onNavigate('help')}
<<<<<<< HEAD
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-100 hover:text-emerald-700"
=======
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            {t.help}
          </button>
        </nav>

<<<<<<< HEAD
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs shadow-inner">
            <button
              onClick={() => onSelectLang('en')}
              className={`rounded-full px-2 py-1 font-bold transition-colors ${
                lang === 'en' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
=======
        {/* Right: Language switcher & User Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => onSelectLang('en')}
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onSelectLang('hi')}
<<<<<<< HEAD
              className={`rounded-full px-2 py-1 font-bold transition-colors ${
                lang === 'hi' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
=======
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'hi' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              }`}
            >
              HI
            </button>
            <button
              onClick={() => onSelectLang('mr')}
<<<<<<< HEAD
              className={`rounded-full px-2 py-1 font-bold transition-colors ${
                lang === 'mr' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
=======
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'mr' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              }`}
            >
              MR
            </button>
          </div>

<<<<<<< HEAD
          {currentUser ? (
            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 shadow-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 text-xs font-black text-white">
                {currentUser.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden max-w-[100px] truncate text-xs font-bold text-emerald-900 sm:inline">
=======
          {/* User Profile or Login */}
          {currentUser ? (
            <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                {currentUser.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-blue-900 hidden sm:inline max-w-[100px] truncate">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                {currentUser.fullName}
              </span>
              {currentUser.role !== 'citizen' && (
                <button
                  onClick={() => onNavigate('portal-dashboard')}
<<<<<<< HEAD
                  className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white transition-colors hover:bg-emerald-700"
=======
                  className="bg-blue-600 text-white text-[11px] font-bold px-2 py-0.5 rounded hover:bg-blue-700 transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  Portal
                </button>
              )}
              <button
                onClick={onLogout}
<<<<<<< HEAD
                className="rounded-full p-0.5 text-slate-400 transition-colors hover:text-red-600"
=======
                className="text-slate-400 hover:text-red-600 p-0.5 rounded transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                title="Sign out"
              >
                <span className="material-symbols-outlined text-base">logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => onOpenAuth('staff')}
<<<<<<< HEAD
                className="hidden rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-emerald-700 sm:inline-flex"
=======
                className="hidden sm:inline-flex text-xs font-semibold text-slate-600 hover:text-blue-700 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              >
                {t.staffLogin}
              </button>
              <button
                onClick={() => onOpenAuth('citizen')}
<<<<<<< HEAD
                className="flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-[0_8px_24px_rgba(16,185,129,0.35)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(16,185,129,0.38)] sm:text-sm"
=======
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              >
                <span className="material-symbols-outlined text-base">person</span>
                <span>{t.citizenLogin}</span>
              </button>
            </div>
          )}

<<<<<<< HEAD
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-emerald-700 lg:hidden"
=======
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {mobileMenuOpen && (
        <div className="space-y-1 border-t border-slate-200 bg-white/90 p-3 lg:hidden backdrop-blur-md">
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold ${
              currentView === 'home' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
=======
      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white p-3 space-y-1">
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'home' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.home}
          </button>
          <button
            onClick={() => { onNavigate('services'); setMobileMenuOpen(false); }}
<<<<<<< HEAD
            className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold ${
              currentView === 'services' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
=======
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'services' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.services}
          </button>
          <button
            onClick={() => { onNavigate('track'); setMobileMenuOpen(false); }}
<<<<<<< HEAD
            className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold ${
              currentView === 'track' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
=======
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'track' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            }`}
          >
            {t.track}
          </button>
          <button
            onClick={() => { onNavigate('announcements'); setMobileMenuOpen(false); }}
<<<<<<< HEAD
            className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
=======
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            {t.announcementsNav}
          </button>
          <button
            onClick={() => { onNavigate('help'); setMobileMenuOpen(false); }}
<<<<<<< HEAD
            className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
=======
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            {t.help}
          </button>
          {!currentUser && (
            <button
              onClick={() => { onOpenAuth('staff'); setMobileMenuOpen(false); }}
<<<<<<< HEAD
              className="w-full rounded-xl border-t border-slate-100 px-3 py-2 text-left text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
=======
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-50 border-t border-slate-100"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            >
              {t.staffLogin}
            </button>
          )}
        </div>
      )}
    </header>
  );
};
