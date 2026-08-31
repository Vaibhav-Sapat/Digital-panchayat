import React, { useState } from 'react';
import { ApplicationRecord, BirthApplicationData, DeathApplicationData } from '../types';

interface CertificateViewProps {
  application: ApplicationRecord;
  onClose: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ application, onClose }) => {
  const isBirth = application.serviceType === 'birth';
  const birthData = isBirth ? (application.data as BirthApplicationData) : null;
  const deathData = !isBirth ? (application.data as DeathApplicationData) : null;

  const hasUploadedDoc = Boolean(application.uploadedCertificateUrl);
  const [activeTab, setActiveTab] = useState<'uploaded' | 'extract'>(hasUploadedDoc ? 'uploaded' : 'extract');

  const certNumber = application.certificateNumber || `GP-${isBirth ? 'BC' : 'DC'}-2024-90218`;
  const issueDate = application.uploadedCertificateDate || application.approvalDate || application.updatedAt || 'October 18, 2024';
  const issuingOfficer = application.uploadedCertificateOfficer || application.approvedBy || 'Gram Panchayat Registrar';

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadUploadedDoc = () => {
    if (!application.uploadedCertificateUrl) return;
    const link = document.createElement('a');
    link.href = application.uploadedCertificateUrl;
    link.download = application.uploadedCertificateFileName || `Gram_Panchayat_${application.serviceType}_Certificate_${application.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isPdf = application.uploadedCertificateUrl?.startsWith('data:application/pdf') || 
                application.uploadedCertificateFileName?.toLowerCase().endsWith('.pdf');

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 my-auto max-h-[92vh] flex flex-col">
        {/* Top Control Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between no-print shrink-0">
          <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
            <span className="material-symbols-outlined text-blue-600 text-lg">verified</span>
            <span>Official Gram Panchayat Certificate • {application.id}</span>
          </div>

          <div className="flex items-center gap-2">
            {hasUploadedDoc && (
              <div className="flex bg-white rounded-lg p-0.5 border border-slate-200 text-xs">
                <button
                  onClick={() => setActiveTab('uploaded')}
                  className={`px-3 py-1 rounded-md font-bold transition-colors ${
                    activeTab === 'uploaded' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Official Uploaded Document
                </button>
                <button
                  onClick={() => setActiveTab('extract')}
                  className={`px-3 py-1 rounded-md font-bold transition-colors ${
                    activeTab === 'extract' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Registry Extract
                </button>
              </div>
            )}

            {hasUploadedDoc && activeTab === 'uploaded' ? (
              <button
                onClick={handleDownloadUploadedDoc}
                className="bg-blue-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-blue-700 flex items-center gap-1 shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                <span>Download Document</span>
              </button>
            ) : (
              <button
                onClick={handlePrint}
                className="bg-blue-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-blue-700 flex items-center gap-1 shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                <span>Print Extract</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="overflow-y-auto p-4 sm:p-6 bg-slate-50">
          {hasUploadedDoc && activeTab === 'uploaded' ? (
            <div className="space-y-4">
              {/* Authenticity Certificate Banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-xl">verified</span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-blue-900">
                      Authentic Gram Panchayat Issued Certificate
                    </h3>
                    <p className="text-xs text-slate-700">
                      Issued & signed manually by <span className="font-semibold">{issuingOfficer}</span> • Registration No: <span className="font-semibold text-blue-700">{certNumber}</span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Issued on: {issueDate} • Gram Panchayat {application.village}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleDownloadUploadedDoc}
                  className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>Download Original</span>
                </button>
              </div>

              {/* Document Rendering */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-xs flex flex-col items-center justify-center min-h-[400px]">
                {isPdf ? (
                  <div className="w-full space-y-4">
                    <div className="w-full h-[520px] rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                      <iframe
                        src={application.uploadedCertificateUrl}
                        title="Official Certificate Document"
                        className="w-full h-full border-0"
                      />
                    </div>
                    <div className="text-center">
                      <button
                        onClick={handleDownloadUploadedDoc}
                        className="text-xs text-blue-600 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                        <span>Click here if PDF does not render inside preview</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center max-w-full">
                    <img
                      src={application.uploadedCertificateUrl}
                      alt="Official Gram Panchayat Certificate"
                      className="max-h-[600px] w-auto object-contain rounded-lg border border-slate-200 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <p className="text-xs text-slate-500 mt-3 font-semibold">
                      {application.uploadedCertificateFileName || 'Official Scanned Document'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Printable Certificate Extract */
            <div id="printable-certificate" className="p-6 sm:p-10 bg-white text-slate-900 border-8 border-double border-blue-900 rounded-lg relative shadow-md max-w-2xl mx-auto">
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[240px] text-blue-900">account_balance</span>
              </div>

              {/* Header */}
              <div className="text-center border-b-2 border-blue-900 pb-4 mb-6">
                <div className="flex justify-center items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-3xl text-blue-900">account_balance</span>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-blue-900">
                      Gram Panchayat Administration
                    </h1>
                    <p className="text-xs font-bold text-slate-500">
                      GOVERNMENT OF INDIA • PANCHAYATI RAJ DEPARTMENT
                    </p>
                  </div>
                </div>
                <div className="inline-block bg-blue-50 text-blue-800 px-4 py-1 rounded-full text-xs font-bold border border-blue-200 mt-1 uppercase tracking-wider">
                  {isBirth ? 'Certificate of Birth (Registry Record)' : 'Certificate of Death (Registry Record)'}
                </div>
                <p className="text-[10px] text-slate-500 mt-1 italic">
                  (Issued under Section 12/17 of the Registration of Births and Deaths Act, 1969)
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
                <p>
                  This is to certify that the following information has been taken from the official register of {isBirth ? 'birth' : 'death'} for Gram Panchayat <strong>{application.village}</strong> of District <strong>{birthData?.district || deathData?.district || 'Mandsaur'}</strong>, State <strong>{birthData?.state || deathData?.state || 'Maharashtra'}</strong>.
                </p>

                <div className="grid grid-cols-2 gap-x-6 gap-y-3 bg-slate-50 p-4 rounded border border-slate-200 shadow-xs my-4">
                  <div>
                    <span className="text-[11px] text-slate-500 block">Registration / Certificate No:</span>
                    <span className="font-bold text-blue-900">{certNumber}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 block">Date of Issue / Entry:</span>
                    <span className="font-bold">{issueDate}</span>
                  </div>

                  {isBirth && birthData && (
                    <>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Name of Child:</span>
                        <span className="font-bold">{birthData.childFirstName} {birthData.childLastName}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Gender:</span>
                        <span className="font-bold capitalize">{birthData.gender}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Date of Birth:</span>
                        <span className="font-bold">{birthData.dateOfBirth}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Place of Birth:</span>
                        <span className="font-bold">{birthData.hospitalName || birthData.placeOfBirth}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Name of Father:</span>
                        <span className="font-bold">{birthData.fatherFullName}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Name of Mother:</span>
                        <span className="font-bold">{birthData.motherFullName}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-[11px] text-slate-500 block">Permanent Address:</span>
                        <span className="font-bold">{birthData.permanentAddress || application.village}</span>
                      </div>
                    </>
                  )}

                  {!isBirth && deathData && (
                    <>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Name of Deceased:</span>
                        <span className="font-bold">{deathData.deceasedFirstName} {deathData.deceasedLastName}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Gender:</span>
                        <span className="font-bold capitalize">{deathData.gender}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Date of Death:</span>
                        <span className="font-bold">{deathData.dateOfDeath}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Age / Cause:</span>
                        <span className="font-bold">{deathData.ageAtDeath ? `${deathData.ageAtDeath} Yrs` : 'N/A'} • {deathData.causeOfDeath || 'Natural'}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Place of Demise:</span>
                        <span className="font-bold">{deathData.hospitalOrAddress || deathData.placeOfDeath}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Informant / Relative:</span>
                        <span className="font-bold">{deathData.informantFullName} ({deathData.relationToDeceased})</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Footer & QR Verification */}
              <div className="mt-8 pt-4 border-t border-slate-200 flex justify-between items-end">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-white p-1 border border-blue-900 rounded flex flex-col items-center justify-center">
                    <span className="material-symbols-outlined text-2xl text-blue-900">qr_code_2</span>
                    <span className="text-[8px] font-bold text-blue-900">VERIFIED</span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    <p className="font-bold text-blue-900">DIGITALLY SECURED REGISTRY</p>
                    <p>Verified at Gram Panchayat Office</p>
                    <p>Tracking ID: {application.id}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-block p-1 border-b border-dashed border-blue-900 mb-1">
                    <span className="text-xs font-serif font-bold text-blue-900 italic">
                      {issuingOfficer}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-900">Panchayat Secretary & Registrar</p>
                  <p className="text-[10px] text-slate-500">Gram Panchayat • Official Seal</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
