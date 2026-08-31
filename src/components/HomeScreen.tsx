import React, { useState } from 'react';
import { Announcement } from '../types';
import { Language, translations } from '../translations';

interface HomeScreenProps {
  lang: Language;
  announcements: Announcement[];
  onNavigate: (view: string, params?: any) => void;
  onTrackIdSubmit: (trackingId: string) => void;
  onOpenAnnouncementsModal: () => void;
  onOpenHelpModal: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang,
  announcements,
  onNavigate,
  onTrackIdSubmit,
  onOpenAnnouncementsModal,
  onOpenHelpModal
}) => {
  const t = translations[lang];
  const [trackingInput, setTrackingInput] = useState('');
  const [trackError, setTrackError] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingInput.trim()) {
      setTrackError(lang === 'mr' ? 'कृपया आपला ट्रॅकिंग आयडी टाका' : lang === 'hi' ? 'कृपया ट्रैकिंग आईडी दर्ज करें' : 'Please enter your tracking ID');
      return;
    }
    setTrackError('');
    onTrackIdSubmit(trackingInput.trim());
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full">
      {/* 1. Hero Section - Clean Blue & White */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 rounded-2xl p-6 sm:p-10 text-white shadow-md relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute right-20 -top-10 w-40 h-40 bg-white/5 rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-xs rounded-full text-xs font-semibold text-blue-100">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span>{t.portalName}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
            {t.welcomeHeroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl">
            {t.welcomeHeroSubtitle}
          </p>

          {/* Quick Track Application Form */}
          <form onSubmit={handleTrackSubmit} className="pt-3 flex flex-col sm:flex-row gap-2 max-w-lg">
            <div className="relative flex-1">
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => {
                  setTrackingInput(e.target.value);
                  if (trackError) setTrackError('');
                }}
                placeholder={t.trackingIdPlaceholder}
                className="w-full px-4 py-3 bg-white text-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-slate-400 shadow-xs"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg">search</span>
              <span>{t.trackApplicationBtn}</span>
            </button>
          </form>
          {trackError && (
            <p className="text-xs text-red-200 font-medium">{trackError}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('services')}
              className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition-colors shadow-xs"
            >
              {t.exploreServices}
            </button>
            <button
              onClick={onOpenHelpModal}
              className="text-white hover:text-blue-200 font-semibold px-3 py-2 rounded-xl text-xs sm:text-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">help_outline</span>
              <span>{t.contactUs}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Core Certificate Services Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t.services}
          </h2>
          <button
            onClick={() => onNavigate('services')}
            className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
          >
            <span>{t.viewAll}</span>
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Birth Certificate Card */}
          <div
            onClick={() => onNavigate('birth')}
            className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">child_care</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                {t.birthCertTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.birthCertDesc}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 text-xs font-bold text-blue-600">
              <span>{t.applyNow}</span>
              <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </div>
          </div>

          {/* Death Certificate Card */}
          <div
            onClick={() => onNavigate('death')}
            className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">description</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                {t.deathCertTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.deathCertDesc}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 text-xs font-bold text-blue-600">
              <span>{t.applyNow}</span>
              <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Announcements & Support Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Latest Announcements */}
        <div className="md:col-span-2 bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-blue-600 text-base">campaign</span>
              <span>{t.latestAnnouncements}</span>
            </h3>
            <button
              onClick={onOpenAnnouncementsModal}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <ul className="space-y-2.5">
            {announcements.slice(0, 3).map((ann) => (
              <li
                key={ann.id}
                onClick={onOpenAnnouncementsModal}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{ann.date}</span>
                  {ann.isImportant && (
                    <span className="bg-red-50 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                      Important
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-800 line-clamp-1">
                  {ann.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Need Assistance Card */}
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-1.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">support_agent</span>
            </div>
            <h3 className="text-sm font-bold text-blue-950">
              {t.needAssistance}
            </h3>
            <p className="text-xs text-blue-900/80 leading-relaxed">
              {t.needAssistanceDesc}
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="bg-white rounded-lg p-2 text-center border border-blue-200">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                {t.tollFreeHelpline}
              </span>
              <span className="text-sm font-bold text-blue-700 font-mono">
                {t.helplineNumber}
              </span>
            </div>
            <button
              onClick={onOpenHelpModal}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
            >
              {t.contactUs}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
