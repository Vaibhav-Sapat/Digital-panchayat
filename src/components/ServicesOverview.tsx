import React from 'react';
import { Language, translations } from '../translations';

interface ServicesOverviewProps {
  lang: Language;
  onSelectService: (service: 'birth' | 'death') => void;
  onOpenHelp: () => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  lang,
  onSelectService,
  onOpenHelp
}) => {
  const t = translations[lang];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-6 py-8 space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 uppercase tracking-wider">
          Citizen Services
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Civic Services & Online Applications
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Apply online with instant verification, status tracking, and digital certificate downloads.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Birth Certificate Card */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-500 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">child_care</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-900">{t.birthCertTitle}</h2>
              <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-200">
                Online Portal
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {t.birthCertDesc}
            </p>

            <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
              <p className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-blue-600">check_circle</span>
                <span>Hospital Discharge / Birth Proof</span>
              </p>
              <p className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-blue-600">schedule</span>
                <span>Estimated Processing Time: 3-5 Working Days</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectService('birth')}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <span>{t.applyNow}</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Death Certificate Card */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-500 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">description</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-900">{t.deathCertTitle}</h2>
              <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-200">
                Digitized
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {t.deathCertDesc}
            </p>

            <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
              <p className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-blue-600">check_circle</span>
                <span>Medical Death Slip / Cremation Receipt</span>
              </p>
              <p className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-blue-600">schedule</span>
                <span>Estimated Processing Time: 3-5 Working Days</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectService('death')}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <span>{t.applyNow}</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Help Banner */}
      <div className="bg-slate-100 rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-600 border border-slate-200">
            <span className="material-symbols-outlined text-xl">contact_support</span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Have questions regarding required documents?</h3>
            <p className="text-xs text-slate-500">Contact the Gram Panchayat Citizen Helpdesk directly.</p>
          </div>
        </div>

        <button
          onClick={onOpenHelp}
          className="border border-blue-600 text-blue-600 font-bold px-4 py-2 rounded-lg text-xs hover:bg-blue-50 transition-colors"
        >
          Citizen Helpdesk
        </button>
      </div>
    </div>
  );
};
