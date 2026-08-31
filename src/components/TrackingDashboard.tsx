import React, { useState, useEffect } from 'react';
import { ApplicationRecord } from '../types';
import { Language, translations } from '../translations';
import { getApplicationById, fetchAllApplications } from '../firebase';
import { CertificateView } from './CertificateView';

interface TrackingDashboardProps {
  lang: Language;
  initialTrackingId?: string;
  onNavigate: (view: string) => void;
  onOpenHelpModal: () => void;
}

export const TrackingDashboard: React.FC<TrackingDashboardProps> = ({
  lang,
  initialTrackingId,
  onNavigate,
  onOpenHelpModal
}) => {
  const t = translations[lang];
  const [searchId, setSearchId] = useState(initialTrackingId || 'GP-2023-492');
  const [currentApp, setCurrentApp] = useState<ApplicationRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [allApps, setAllApps] = useState<ApplicationRecord[]>([]);

  useEffect(() => {
    loadAllApps();
    if (initialTrackingId) {
      handleSearch(initialTrackingId);
    } else {
      handleSearch('GP-2023-492');
    }
  }, [initialTrackingId]);

  const loadAllApps = async () => {
    try {
      const apps = await fetchAllApplications();
      setAllApps(apps);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSearch = async (idToSearch?: string) => {
    const id = (idToSearch || searchId).trim();
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const app = await getApplicationById(id);
      if (app) {
        setCurrentApp(app);
        setSearchId(app.id);
      } else {
        setCurrentApp(null);
        setError(`No record found for Application ID "${id}". Please check the ID or try one of the samples below.`);
      }
    } catch (err) {
      setError('An error occurred while fetching tracking details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
      case 'ready':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span>{status === 'approved' ? t.statusApproved : t.statusReady}</span>
          </span>
        );
      case 'submitted':
        return (
          <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold border border-slate-200">
            <span className="material-symbols-outlined text-sm">send</span>
            <span>{t.statusSubmitted}</span>
          </span>
        );
      case 'verification':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
            <span className="material-symbols-outlined text-sm">fact_check</span>
            <span>Under Verification</span>
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span>{t.statusInProgress}</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold border border-red-200">
            <span className="material-symbols-outlined text-sm">cancel</span>
            <span>{t.statusRejected}</span>
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
      {/* Search Header Bar */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 text-2xl">track_changes</span>
              <span>Track Application Status</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter your tracking reference number (e.g. GP-2023-492)
            </p>
          </div>

          {/* Quick Switch Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500">Sample IDs:</span>
            {allApps.slice(0, 3).map(a => (
              <button
                key={a.id}
                onClick={() => handleSearch(a.id)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
                  currentApp?.id === a.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-blue-700 border-slate-200 hover:bg-blue-50'
                }`}
              >
                {a.id}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g., GP-2023-492"
              className="w-full bg-white border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-all shadow-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {loading ? (
              <span>Searching...</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">search</span>
                <span>Track</span>
              </>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-start gap-3 text-sm">
          <span className="material-symbols-outlined text-red-500">error</span>
          <div>
            <p className="font-bold">Record Not Found</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {currentApp && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden space-y-6">
          {/* Header Card */}
          <div className="bg-slate-50 border-b border-slate-200 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center border border-blue-200">
                <span className="material-symbols-outlined text-2xl">
                  {currentApp.serviceType === 'birth' ? 'child_care' : 'description'}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">{currentApp.id}</h2>
                  {getStatusBadge(currentApp.status)}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Applied on {currentApp.submittedAt} • Last updated: {currentApp.updatedAt}
                </p>
              </div>
            </div>

            {/* Certificate Action if Approved */}
            {(currentApp.status === 'approved' || currentApp.status === 'ready' || currentApp.uploadedCertificateUrl) && (
              <button
                onClick={() => setShowCertificate(true)}
                className="bg-blue-600 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-xs flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">verified_user</span>
                <span>
                  {currentApp.uploadedCertificateUrl
                    ? 'Download Official Signed Certificate'
                    : 'Download / Print Certificate'}
                </span>
              </button>
            )}
          </div>

          {/* Details Grid */}
          <div className="p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Applicant Name
              </span>
              <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                {currentApp.applicantName}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Village / Ward
              </span>
              <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                {currentApp.village}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Contact Number
              </span>
              <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                {currentApp.applicantContact}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Service Type
              </span>
              <span className="text-sm font-bold text-blue-700 mt-0.5 block">
                {currentApp.serviceType === 'birth' ? 'Birth Certificate' : 'Death Certificate'}
              </span>
            </div>
          </div>

          {/* Progress Timeline */}
          <div className="p-5 sm:p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 text-lg">timeline</span>
              <span>{t.progressTimeline}</span>
            </h3>

            <div className="relative pl-6 space-y-7 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {currentApp.timeline.map((step, idx) => {
                const isDone = step.status === 'completed';
                const isCurrent = step.status === 'current';

                return (
                  <div key={step.id || idx} className="relative flex items-start gap-4">
                    {/* Status Circle */}
                    <div
                      className={`absolute -left-[30px] top-0 w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                        isDone
                          ? 'bg-blue-600 text-white shadow-xs'
                          : isCurrent
                          ? 'bg-blue-50 text-blue-700 ring-4 ring-blue-100'
                          : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      {isDone ? (
                        <span className="material-symbols-outlined text-xs">check</span>
                      ) : isCurrent ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <h4 className={`text-sm font-bold ${isCurrent ? 'text-blue-700' : 'text-slate-900'}`}>
                          {step.title}
                        </h4>
                        <span className="text-xs text-slate-500 font-medium">
                          {step.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {step.description}
                      </p>
                      {step.officerNote && (
                        <div className="mt-2 text-xs bg-blue-50 text-blue-900 p-2.5 rounded-lg border border-blue-200">
                          <strong>Staff Note:</strong> {step.officerNote}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Help Footer inside card */}
          <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <span className="material-symbols-outlined text-blue-600 text-lg">support_agent</span>
              <span>Facing unexpected delays with your application?</span>
            </div>
            <button
              onClick={onOpenHelpModal}
              className="text-blue-700 font-bold hover:underline"
            >
              Contact Citizen Helpdesk →
            </button>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {showCertificate && currentApp && (
        <CertificateView
          application={currentApp}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};
