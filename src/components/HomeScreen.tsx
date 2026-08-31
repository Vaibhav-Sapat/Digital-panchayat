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
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[#1d2a22] sm:text-2xl">
            {t.services}
          </h2>
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center gap-0.5 text-xs font-bold text-[#1f5e4d] transition-colors hover:text-[#143f36] sm:text-sm"
          >
            <span>{t.viewAll}</span>
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>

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
                arrow_forward
              </span>
            </div>
          </div>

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
                arrow_forward
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        <div className="space-y-3 rounded-[26px] border border-[#e8e3d9] bg-[linear-gradient(135deg,#ffffff_0%,#f7f5f1_100%)] p-5 shadow-[0_18px_40px_rgba(29,42,34,0.04)] md:col-span-2">
          <div className="flex items-center justify-between border-b border-[#efeae2] pb-2">
            <h3 className="flex items-center gap-1.5 text-sm font-black text-[#1d2a22]">
              <span className="material-symbols-outlined text-base text-[#1f5e4d]">campaign</span>
              <span>{t.latestAnnouncements}</span>
            </h3>
            <button
              onClick={onOpenAnnouncementsModal}
              className="text-xs font-bold text-[#1f5e4d] hover:text-[#143f36]"
            >
              {t.viewAll}
            </button>
          </div>

          <ul className="space-y-2.5">
            {announcements.slice(0, 3).map((ann) => (
              <li
                key={ann.id}
                onClick={onOpenAnnouncementsModal}
                className="cursor-pointer space-y-1 rounded-2xl border border-[#eeeae4] bg-[#f9f7f2] p-2.5 transition-all hover:border-[#c9dbd2] hover:bg-[#eef7f2]"
              >
                <div className="flex items-center justify-between text-[11px] text-[#62736a]">
                  <span>{ann.date}</span>
                  {ann.isImportant && (
                    <span className="rounded-full bg-[#f9e3d6] px-1.5 py-0.5 text-[10px] font-black text-[#a44a2c]">
                      Important
                    </span>
                  )}
                </div>
                <p className="line-clamp-1 text-xs font-bold text-[#1d2a22]">
                  {ann.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between space-y-3 rounded-[26px] border border-[#dfeae5] bg-[linear-gradient(135deg,#edf9f3_0%,#f7f2e8_100%)] p-5 shadow-[0_18px_40px_rgba(31,94,77,0.06)]">
          <div className="space-y-1.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#1f5e4d_0%,#2a7a64_100%)] text-white shadow-[0_10px_22px_rgba(31,94,77,0.25)]">
              <span className="material-symbols-outlined text-xl">support_agent</span>
            </div>
            <h3 className="text-sm font-black text-[#183d35]">
              {t.needAssistance}
            </h3>
            <p className="text-xs leading-relaxed text-[#48635b]">
              {t.needAssistanceDesc}
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="rounded-2xl border border-[#d9e8e2] bg-white p-2 text-center">
              <span className="block text-[10px] font-black uppercase tracking-[0.12em] text-[#6a7e76]">
                {t.tollFreeHelpline}
              </span>
              <span className="text-sm font-black text-[#1f5e4d] font-mono">
                {t.helplineNumber}
              </span>
            </div>
            <button
              onClick={onOpenHelpModal}
              className="w-full rounded-2xl bg-[linear-gradient(135deg,#1f5e4d_0%,#2a7a64_100%)] px-3 py-2 text-xs font-black text-white shadow-[0_12px_25px_rgba(31,94,77,0.25)] transition-transform hover:-translate-y-0.5"
            >
              {t.contactUs}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
