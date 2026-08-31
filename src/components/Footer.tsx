import React from 'react';
import { Language, translations } from '../translations';

interface FooterProps {
  lang: Language;
  onOpenModal: (type: 'charter' | 'contact' | 'hours' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenModal }) => {
  const t = translations[lang];

  return (
<<<<<<< HEAD
    <footer className="mt-auto w-full border-t border-[#2b5247] bg-[linear-gradient(135deg,#183d35_0%,#112f2a_100%)] text-[#e8f4ee]">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#d7f0dd_0%,#a5d2b1_100%)] text-[#183d35]">
                <span className="material-symbols-outlined text-xl">account_balance</span>
              </div>
              <span className="text-base font-black text-white">
                {t.portalName}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#bfd3ca]">
=======
    <footer className="bg-slate-900 text-slate-300 w-full border-t border-slate-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Col 1: Portal Details */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">account_balance</span>
              </div>
              <span className="font-bold text-white text-base">
                {t.portalName}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              {lang === 'mr'
                ? 'महाराष्ट्र शासन व डिजिटल इंडिया अंतर्गत ग्रामीण नागरिकांसाठी अधिकृत ऑनलाइन सेवा पोर्टल.'
                : lang === 'hi'
                ? 'डिजिटल इंडिया मिशन के तहत ग्रामीण नागरिकों हेतु अधिकृत ऑनलाइन सेवा पोर्टल।'
                : 'Official digital citizen services portal providing transparent, direct civic certificates and tracking.'}
            </p>
          </div>

<<<<<<< HEAD
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-[0.18em] text-[#f3d7a1]">
              {t.citizenServices}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#cfe0d9]">
              <li>
                <button
                  onClick={() => onOpenModal('charter')}
                  className="text-left hover:text-white hover:underline"
=======
          {/* Col 2: Useful Citizen Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.citizenServices}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onOpenModal('charter')}
                  className="hover:text-white hover:underline text-left"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  {t.citizenCharter}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('hours')}
<<<<<<< HEAD
                  className="text-left hover:text-white hover:underline"
=======
                  className="hover:text-white hover:underline text-left"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  {t.officeHours}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('contact')}
<<<<<<< HEAD
                  className="text-left hover:text-white hover:underline"
=======
                  className="hover:text-white hover:underline text-left"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  {t.rti}
                </button>
              </li>
            </ul>
          </div>

<<<<<<< HEAD
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-[0.18em] text-[#f3d7a1]">
              {t.legalInfo}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#cfe0d9]">
              <li>
                <button
                  onClick={() => onOpenModal('privacy')}
                  className="text-left hover:text-white hover:underline"
=======
          {/* Col 3: Policy & Contacts */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.legalInfo}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onOpenModal('privacy')}
                  className="hover:text-white hover:underline text-left"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  {t.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('terms')}
<<<<<<< HEAD
                  className="text-left hover:text-white hover:underline"
=======
                  className="hover:text-white hover:underline text-left"
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
                >
                  {t.termsOfService}
                </button>
              </li>
<<<<<<< HEAD
              <li className="pt-1 text-[#dfe9e4]">
                <span>{t.tollFreeHelpline}: </span>
                <strong className="text-[#f4c76a]">{t.helplineNumber}</strong>
=======
              <li className="text-slate-400 pt-1">
                <span>{t.tollFreeHelpline}: </span>
                <strong className="text-blue-400">{t.helplineNumber}</strong>
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
              </li>
            </ul>
          </div>
        </div>

<<<<<<< HEAD
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#2f5e53] pt-4 text-center text-xs text-[#b9d0c8] sm:flex-row sm:text-left">
          <p>{t.copyright}</p>
          <p className="text-[11px] text-[#f3d7a1]">e-GramSwaraj & Digital India Compliant</p>
=======
        <div className="pt-4 border-t border-slate-800 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>{t.copyright}</p>
          <p className="text-[11px]">e-GramSwaraj & Digital India Compliant</p>
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
        </div>
      </div>
    </footer>
  );
};
