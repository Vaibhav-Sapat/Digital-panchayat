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
    <header className="bg-white border-b border-slate-200 sticky top-0 w-full z-40 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center gap-4">
        {/* Left: Emblem & Portal Title */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shadow-xs group-hover:bg-blue-100 transition-colors">
            <span className="material-symbols-outlined text-2xl sm:text-3xl">
              account_balance
            </span>
          </div>
          <div>
            <span className="text-base sm:text-xl font-bold text-blue-900 tracking-tight block leading-tight">
              {t.fullPortalName}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 font-medium block">
              {t.subPortalName}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            onClick={() => onNavigate('home')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'home'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
            }`}
          >
            {t.home}
          </button>

          <button
            onClick={() => onNavigate('services')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'services' || currentView === 'birth' || currentView === 'death'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
            }`}
          >
            {t.services}
          </button>

          <button
            onClick={() => onNavigate('track')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              currentView === 'track'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50'
            }`}
          >
            {t.track}
          </button>

          <button
            onClick={() => onNavigate('announcements')}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
          >
            {t.announcementsNav}
          </button>

          <button
            onClick={() => onNavigate('help')}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-slate-50 transition-colors"
          >
            {t.help}
          </button>
        </nav>

        {/* Right: Language switcher & User Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => onSelectLang('en')}
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onSelectLang('hi')}
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'hi' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              HI
            </button>
            <button
              onClick={() => onSelectLang('mr')}
              className={`px-2 py-1 rounded font-semibold transition-colors ${
                lang === 'mr' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              MR
            </button>
          </div>

          {/* User Profile or Login */}
          {currentUser ? (
            <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                {currentUser.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-blue-900 hidden sm:inline max-w-[100px] truncate">
                {currentUser.fullName}
              </span>
              {currentUser.role !== 'citizen' && (
                <button
                  onClick={() => onNavigate('portal-dashboard')}
                  className="bg-blue-600 text-white text-[11px] font-bold px-2 py-0.5 rounded hover:bg-blue-700 transition-colors"
                >
                  Portal
                </button>
              )}
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-red-600 p-0.5 rounded transition-colors"
                title="Sign out"
              >
                <span className="material-symbols-outlined text-base">logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => onOpenAuth('staff')}
                className="hidden sm:inline-flex text-xs font-semibold text-slate-600 hover:text-blue-700 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
              >
                {t.staffLogin}
              </button>
              <button
                onClick={() => onOpenAuth('citizen')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-base">person</span>
                <span>{t.citizenLogin}</span>
              </button>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white p-3 space-y-1">
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'home' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.home}
          </button>
          <button
            onClick={() => { onNavigate('services'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'services' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.services}
          </button>
          <button
            onClick={() => { onNavigate('track'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              currentView === 'track' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.track}
          </button>
          <button
            onClick={() => { onNavigate('announcements'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t.announcementsNav}
          </button>
          <button
            onClick={() => { onNavigate('help'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t.help}
          </button>
          {!currentUser && (
            <button
              onClick={() => { onOpenAuth('staff'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-50 border-t border-slate-100"
            >
              {t.staffLogin}
            </button>
          )}
        </div>
      )}
    </header>
  );
};
