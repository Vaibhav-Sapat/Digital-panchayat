import React from 'react';
import { Language, translations } from '../translations';

interface FooterProps {
  lang: Language;
  onOpenModal: (type: 'charter' | 'contact' | 'hours' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenModal }) => {
  const t = translations[lang];

  return (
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
              {lang === 'mr'
                ? 'महाराष्ट्र शासन व डिजिटल इंडिया अंतर्गत ग्रामीण नागरिकांसाठी अधिकृत ऑनलाइन सेवा पोर्टल.'
                : lang === 'hi'
                ? 'डिजिटल इंडिया मिशन के तहत ग्रामीण नागरिकों हेतु अधिकृत ऑनलाइन सेवा पोर्टल।'
                : 'Official digital citizen services portal providing transparent, direct civic certificates and tracking.'}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-[0.18em] text-[#f3d7a1]">
              {t.citizenServices}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#cfe0d9]">
              <li>
                <button
                  onClick={() => onOpenModal('charter')}
                  className="text-left hover:text-white hover:underline"
                >
                  {t.citizenCharter}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('hours')}
                  className="text-left hover:text-white hover:underline"
                >
                  {t.officeHours}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('contact')}
                  className="text-left hover:text-white hover:underline"
                >
                  {t.rti}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-[0.18em] text-[#f3d7a1]">
              {t.legalInfo}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#cfe0d9]">
              <li>
                <button
                  onClick={() => onOpenModal('privacy')}
                  className="text-left hover:text-white hover:underline"
                >
                  {t.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('terms')}
                  className="text-left hover:text-white hover:underline"
                >
                  {t.termsOfService}
                </button>
              </li>
              <li className="pt-1 text-[#dfe9e4]">
                <span>{t.tollFreeHelpline}: </span>
                <strong className="text-[#f4c76a]">{t.helplineNumber}</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#2f5e53] pt-4 text-center text-xs text-[#b9d0c8] sm:flex-row sm:text-left">
          <p>{t.copyright}</p>
          <p className="text-[11px] text-[#f3d7a1]">e-GramSwaraj & Digital India Compliant</p>
        </div>
      </div>
    </footer>
  );
};
