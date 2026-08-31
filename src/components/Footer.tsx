import React from 'react';
import { Language, translations } from '../translations';

interface FooterProps {
  lang: Language;
  onOpenModal: (type: 'charter' | 'contact' | 'hours' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenModal }) => {
  const t = translations[lang];

  return (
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
              {lang === 'mr'
                ? 'महाराष्ट्र शासन व डिजिटल इंडिया अंतर्गत ग्रामीण नागरिकांसाठी अधिकृत ऑनलाइन सेवा पोर्टल.'
                : lang === 'hi'
                ? 'डिजिटल इंडिया मिशन के तहत ग्रामीण नागरिकों हेतु अधिकृत ऑनलाइन सेवा पोर्टल।'
                : 'Official digital citizen services portal providing transparent, direct civic certificates and tracking.'}
            </p>
          </div>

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
                >
                  {t.citizenCharter}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('hours')}
                  className="hover:text-white hover:underline text-left"
                >
                  {t.officeHours}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('contact')}
                  className="hover:text-white hover:underline text-left"
                >
                  {t.rti}
                </button>
              </li>
            </ul>
          </div>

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
                >
                  {t.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('terms')}
                  className="hover:text-white hover:underline text-left"
                >
                  {t.termsOfService}
                </button>
              </li>
              <li className="text-slate-400 pt-1">
                <span>{t.tollFreeHelpline}: </span>
                <strong className="text-blue-400">{t.helplineNumber}</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>{t.copyright}</p>
          <p className="text-[11px]">e-GramSwaraj & Digital India Compliant</p>
        </div>
      </div>
    </footer>
  );
};
