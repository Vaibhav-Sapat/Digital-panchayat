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
<<<<<<< HEAD
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
      <section className="relative overflow-hidden rounded-[30px] border border-[#e8d9b8] bg-[linear-gradient(135deg,#183d35_0%,#1f5e4d_30%,#133a30_100%)] p-6 text-white shadow-[0_28px_70px_rgba(16,42,36,0.28)] sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.24),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_28%)]"></div>
        <div className="absolute -bottom-12 -right-8 h-52 w-52 rounded-full bg-[#f4c76a]/20 blur-3xl"></div>
        <div className="absolute left-4 top-4 h-24 w-24 rounded-full border border-white/10 bg-white/5"></div>
        <div className="absolute right-16 top-12 h-16 w-16 rounded-full border border-[#f4c76a]/40 bg-[#f4c76a]/10"></div>

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-[#f4f2ea] backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span>{t.portalName}</span>
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              {t.welcomeHeroTitle}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#e9f4ef]/90 sm:text-base">
              {t.welcomeHeroSubtitle}
            </p>

            <form onSubmit={handleTrackSubmit} className="flex max-w-lg flex-col gap-2 pt-3 sm:flex-row">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => {
                    setTrackingInput(e.target.value);
                    if (trackError) setTrackError('');
                  }}
                  placeholder={t.trackingIdPlaceholder}
                  className="w-full rounded-2xl border border-white/15 bg-[#f9f7f2] px-4 py-3 text-sm font-medium text-[#1d2a22] shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)] outline-none placeholder:text-[#74857f] focus:border-[#f4c76a]"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl bg-[linear-gradient(135deg,#f4c76a_0%,#e3a93a_100%)] px-5 py-3 text-sm font-black text-[#1d2a22] shadow-[0_16px_30px_rgba(228,169,59,0.35)] transition-transform hover:-translate-y-0.5"
              >
                <span className="material-symbols-outlined text-lg">search</span>
                <span>{t.trackApplicationBtn}</span>
              </button>
            </form>
            {trackError && (
              <p className="text-xs font-medium text-[#ffd9c2]">{trackError}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('services')}
                className="rounded-2xl bg-[#f8f3ea] px-4 py-2 text-xs font-bold text-[#193f36] shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                {t.exploreServices}
              </button>
              <button
                onClick={onOpenHelpModal}
                className="flex items-center gap-1 rounded-2xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 sm:text-sm"
              >
                <span className="material-symbols-outlined text-base">help_outline</span>
                <span>{t.contactUs}</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[28px] border border-[#f4c76a]/35 bg-[rgba(255,255,255,0.08)] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-sm">
              <div className="rounded-[22px] bg-[#f8f3ea] p-4 text-[#1d2a22]">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#67857d]">Today</p>
                    <h3 className="mt-1 text-lg font-black">Village Services</h3>
                  </div>
                  <div className="rounded-full bg-[#eaf7ef] p-2 text-[#1f5e4d]">
                    <span className="material-symbols-outlined text-xl">home</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {label: 'Birth Certificate', value: '2.4K', tone: 'emerald'},
                    {label: 'Death Certificate', value: '1.1K', tone: 'amber'},
                    {label: 'Community Help', value: '98%', tone: 'slate'}
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl border border-[#e8e1d7] bg-white p-3">
                      <div>
                        <p className="text-[11px] font-semibold text-[#61756d]">{item.label}</p>
                        <p className="text-xl font-black text-[#193f36]">{item.value}</p>
                      </div>
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        item.tone === 'emerald' ? 'bg-[#eaf7ef] text-[#1f5e4d]' :
                        item.tone === 'amber' ? 'bg-[#fff0d6] text-[#b7791f]' : 'bg-[#edf3f0] text-[#476057]'
                      }`}>
                        <span className="material-symbols-outlined text-lg">arrow_upward</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
=======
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
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[#1d2a22] sm:text-2xl">
=======
      {/* 2. Core Certificate Services Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            {t.services}
          </h2>
          <button
            onClick={() => onNavigate('services')}
<<<<<<< HEAD
            className="flex items-center gap-0.5 text-xs font-bold text-[#1f5e4d] transition-colors hover:text-[#143f36] sm:text-sm"
=======
            className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
          >
            <span>{t.viewAll}</span>
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>

<<<<<<< HEAD
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          <div
            onClick={() => onNavigate('birth')}
            className="group flex cursor-pointer flex-col justify-between rounded-[26px] border border-[#dfe9e5] bg-[linear-gradient(135deg,#ffffff_0%,#f8fbf9_100%)] p-6 shadow-[0_18px_40px_rgba(31,94,77,0.06)] transition-all hover:-translate-y-1 hover:border-[#9ec5b7] hover:shadow-[0_22px_52px_rgba(31,94,77,0.12)]"
          >
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#dff4e8_0%,#bfe8cf_100%)] text-[#1f5e4d] transition-all group-hover:scale-105 group-hover:bg-[linear-gradient(135deg,#1f5e4d_0%,#2a7a64_100%)] group-hover:text-white">
                <span className="material-symbols-outlined text-2xl">child_care</span>
              </div>
              <h3 className="text-lg font-black text-[#1d2a22] transition-colors group-hover:text-[#1f5e4d]">
                {t.birthCertTitle}
              </h3>
              <p className="text-xs leading-relaxed text-[#53675f] sm:text-sm">
                {t.birthCertDesc}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#edf2ee] pt-4 text-xs font-bold text-[#1f5e4d]">
              <span>{t.applyNow}</span>
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
=======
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
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                arrow_forward
              </span>
            </div>
          </div>

<<<<<<< HEAD
          <div
            onClick={() => onNavigate('death')}
            className="group flex cursor-pointer flex-col justify-between rounded-[26px] border border-[#f0e8da] bg-[linear-gradient(135deg,#fffdf9_0%,#fff7ec_100%)] p-6 shadow-[0_18px_40px_rgba(201,131,42,0.06)] transition-all hover:-translate-y-1 hover:border-[#e6b866] hover:shadow-[0_22px_52px_rgba(201,131,42,0.12)]"
          >
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f9ebcc_0%,#f3d89c_100%)] text-[#9a6515] transition-all group-hover:scale-105 group-hover:bg-[linear-gradient(135deg,#c9832a_0%,#e0a043_100%)] group-hover:text-white">
                <span className="material-symbols-outlined text-2xl">description</span>
              </div>
              <h3 className="text-lg font-black text-[#1d2a22] transition-colors group-hover:text-[#9a6515]">
                {t.deathCertTitle}
              </h3>
              <p className="text-xs leading-relaxed text-[#5f6156] sm:text-sm">
                {t.deathCertDesc}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#f4efe7] pt-4 text-xs font-bold text-[#9a6515]">
              <span>{t.applyNow}</span>
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
=======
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
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                arrow_forward
              </span>
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <section className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        <div className="space-y-3 rounded-[26px] border border-[#e8e3d9] bg-[linear-gradient(135deg,#ffffff_0%,#f7f5f1_100%)] p-5 shadow-[0_18px_40px_rgba(29,42,34,0.04)] md:col-span-2">
          <div className="flex items-center justify-between border-b border-[#efeae2] pb-2">
            <h3 className="flex items-center gap-1.5 text-sm font-black text-[#1d2a22]">
              <span className="material-symbols-outlined text-base text-[#1f5e4d]">campaign</span>
=======
      {/* 3. Announcements & Support Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Latest Announcements */}
        <div className="md:col-span-2 bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-blue-600 text-base">campaign</span>
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              <span>{t.latestAnnouncements}</span>
            </h3>
            <button
              onClick={onOpenAnnouncementsModal}
<<<<<<< HEAD
              className="text-xs font-bold text-[#1f5e4d] hover:text-[#143f36]"
=======
              className="text-xs font-semibold text-blue-600 hover:underline"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            >
              {t.viewAll}
            </button>
          </div>

          <ul className="space-y-2.5">
            {announcements.slice(0, 3).map((ann) => (
              <li
                key={ann.id}
                onClick={onOpenAnnouncementsModal}
<<<<<<< HEAD
                className="cursor-pointer space-y-1 rounded-2xl border border-[#eeeae4] bg-[#f9f7f2] p-2.5 transition-all hover:border-[#c9dbd2] hover:bg-[#eef7f2]"
              >
                <div className="flex items-center justify-between text-[11px] text-[#62736a]">
                  <span>{ann.date}</span>
                  {ann.isImportant && (
                    <span className="rounded-full bg-[#f9e3d6] px-1.5 py-0.5 text-[10px] font-black text-[#a44a2c]">
=======
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{ann.date}</span>
                  {ann.isImportant && (
                    <span className="bg-red-50 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                      Important
                    </span>
                  )}
                </div>
<<<<<<< HEAD
                <p className="line-clamp-1 text-xs font-bold text-[#1d2a22]">
=======
                <p className="text-xs font-semibold text-slate-800 line-clamp-1">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                  {ann.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

<<<<<<< HEAD
        <div className="flex flex-col justify-between space-y-3 rounded-[26px] border border-[#dfeae5] bg-[linear-gradient(135deg,#edf9f3_0%,#f7f2e8_100%)] p-5 shadow-[0_18px_40px_rgba(31,94,77,0.06)]">
          <div className="space-y-1.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#1f5e4d_0%,#2a7a64_100%)] text-white shadow-[0_10px_22px_rgba(31,94,77,0.25)]">
              <span className="material-symbols-outlined text-xl">support_agent</span>
            </div>
            <h3 className="text-sm font-black text-[#183d35]">
              {t.needAssistance}
            </h3>
            <p className="text-xs leading-relaxed text-[#48635b]">
=======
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
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              {t.needAssistanceDesc}
            </p>
          </div>

          <div className="space-y-2 pt-2">
<<<<<<< HEAD
            <div className="rounded-2xl border border-[#d9e8e2] bg-white p-2 text-center">
              <span className="block text-[10px] font-black uppercase tracking-[0.12em] text-[#6a7e76]">
                {t.tollFreeHelpline}
              </span>
              <span className="text-sm font-black text-[#1f5e4d] font-mono">
=======
            <div className="bg-white rounded-lg p-2 text-center border border-blue-200">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                {t.tollFreeHelpline}
              </span>
              <span className="text-sm font-bold text-blue-700 font-mono">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                {t.helplineNumber}
              </span>
            </div>
            <button
              onClick={onOpenHelpModal}
<<<<<<< HEAD
              className="w-full rounded-2xl bg-[linear-gradient(135deg,#1f5e4d_0%,#2a7a64_100%)] px-3 py-2 text-xs font-black text-white shadow-[0_12px_25px_rgba(31,94,77,0.25)] transition-transform hover:-translate-y-0.5"
=======
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
            >
              {t.contactUs}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
