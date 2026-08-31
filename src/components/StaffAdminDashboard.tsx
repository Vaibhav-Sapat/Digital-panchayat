import React, { useState, useEffect } from 'react';
import { ApplicationRecord, Announcement, UserAccount, ApplicationStatus } from '../types';
import { fetchAllApplications, updateApplicationStatus, fetchAnnouncements, createAnnouncement } from '../firebase';
import { CertificateView } from './CertificateView';

interface StaffAdminDashboardProps {
  currentUser: UserAccount;
  onNavigate: (view: string) => void;
}

export const StaffAdminDashboard: React.FC<StaffAdminDashboardProps> = ({
  currentUser,
  onNavigate
}) => {
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionNote, setActionNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  // Manual Certificate Upload state
  const [manualCertNumber, setManualCertNumber] = useState('');
  const [manualOfficerName, setManualOfficerName] = useState('');
  const [manualIssueDate, setManualIssueDate] = useState('');
  const [manualCertFileDataUrl, setManualCertFileDataUrl] = useState('');
  const [manualCertFileName, setManualCertFileName] = useState('');
  const [manualUploadSuccess, setManualUploadSuccess] = useState(false);
  const [manualUploadError, setManualUploadError] = useState('');

  // New Announcement Modal state
  const [showAddAnnModal, setShowAddAnnModal] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annCategory, setAnnCategory] = useState<'meeting' | 'scheme' | 'notice'>('notice');
  const [annImportant, setAnnImportant] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const handleSelectApp = (app: ApplicationRecord) => {
    setSelectedApp(app);
    setActionNote('');
    setManualUploadSuccess(false);
    setManualUploadError('');
    setManualCertNumber(
      app.certificateNumber ||
      `GP-${app.serviceType === 'birth' ? 'BC' : 'DC'}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    );
    setManualOfficerName(
      app.approvedBy ||
      app.uploadedCertificateOfficer ||
      `${currentUser.fullName} (${currentUser.designation || (currentUser.role === 'admin' ? 'Sarpanch' : 'Panchayat Secretary')})`
    );
    setManualIssueDate(
      app.approvalDate ||
      app.uploadedCertificateDate ||
      new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    );
    setManualCertFileDataUrl(app.uploadedCertificateUrl || '');
    setManualCertFileName(app.uploadedCertificateFileName || '');
  };

  const handleCertificateFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setManualUploadError('File size exceeds 2MB limit. Please upload a compressed PDF or image.');
      return;
    }

    setManualUploadError('');
    setManualCertFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setManualCertFileDataUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleIssueManualCertificate = async () => {
    if (!selectedApp) return;
    if (!manualCertNumber.trim()) {
      setManualUploadError('Please enter an official Certificate / Register Number');
      return;
    }

    setIsUpdating(true);
    setManualUploadError('');
    try {
      const updated = await updateApplicationStatus(
        selectedApp.id,
        'approved',
        {
          title: `Official Certificate Issued by Gram Panchayat`,
          description: `Manually verified & issued by ${manualOfficerName}. Document attached and made accessible to citizen.`,
          officerNote: actionNote || `Official Registration No: ${manualCertNumber}. Manually registered in Gram Panchayat records.`
        },
        {
          certificateNumber: manualCertNumber.trim(),
          uploadedCertificateUrl: manualCertFileDataUrl,
          uploadedCertificateFileName: manualCertFileName || `Gram_Panchayat_Certificate_${selectedApp.id}.pdf`,
          uploadedCertificateOfficer: manualOfficerName.trim(),
          uploadedCertificateDate: manualIssueDate.trim(),
          uploadedCertificateNote: actionNote.trim()
        }
      );

      if (updated) {
        setSelectedApp(updated);
        setApplications(prev => prev.map(a => a.id === updated.id ? updated : a));
        setManualUploadSuccess(true);
        setTimeout(() => setManualUploadSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
      setManualUploadError('Failed to save certificate to database. Please retry.');
    } finally {
      setIsUpdating(false);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [apps, anns] = await Promise.all([
        fetchAllApplications(),
        fetchAnnouncements()
      ]);
      setApplications(apps);
      setAnnouncements(anns);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: ApplicationStatus) => {
    if (!selectedApp) return;
    setIsUpdating(true);
    try {
      const updated = await updateApplicationStatus(
        selectedApp.id,
        newStatus,
        {
          title: `Updated by ${currentUser.fullName} (${currentUser.role.toUpperCase()})`,
          description: actionNote || `Status updated to ${newStatus}`,
          officerNote: actionNote
        }
      );
      if (updated) {
        setSelectedApp(updated);
        setApplications(prev => prev.map(a => a.id === updated.id ? updated : a));
        setActionNote('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim()) return;
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      category: annCategory,
      content: annContent.trim(),
      isImportant: annImportant
    };
    await createAnnouncement(newAnn);
    setAnnouncements([newAnn, ...announcements]);
    setAnnTitle('');
    setAnnContent('');
    setShowAddAnnModal(false);
  };

  const filteredApps = applications.filter(app => {
    const matchesFilter =
      statusFilter === 'all' ||
      (statusFilter === 'pending' && (app.status === 'submitted' || app.status === 'verification' || app.status === 'processing')) ||
      (statusFilter === 'approved' && (app.status === 'approved' || app.status === 'ready')) ||
      (statusFilter === 'rejected' && app.status === 'rejected');

    const matchesSearch =
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.village.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pendingCount = applications.filter(a => a.status === 'submitted' || a.status === 'verification' || a.status === 'processing').length;
  const approvedCount = applications.filter(a => a.status === 'approved' || a.status === 'ready').length;
  const rejectedCount = applications.filter(a => a.status === 'rejected').length;

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      {/* Dashboard Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#bfcaba] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#e8f5e9] text-[#0d631b] rounded-xl flex items-center justify-center font-bold">
            <span className="material-symbols-outlined text-2xl">
              {currentUser.role === 'admin' ? 'admin_panel_settings' : 'badge'}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0d631b]">
                {currentUser.role === 'admin' ? 'Gram Panchayat Admin Console' : 'Staff Operations Portal'}
              </h1>
              <span className="text-xs bg-[#0d631b] text-white px-2 py-0.5 rounded-full font-bold uppercase">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-[#5d5f5f] mt-0.5">
              Logged in as <strong>{currentUser.fullName}</strong> • {currentUser.designation || 'Civic Officer'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentUser.role === 'admin' && (
            <button
              onClick={() => setShowAddAnnModal(true)}
              className="bg-[#0d631b] text-white text-xs font-bold px-3.5 py-2 rounded-lg hover:bg-[#1b5e20] transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">campaign</span>
              <span>Post Announcement</span>
            </button>
          )}
          <button
            onClick={() => onNavigate('home')}
            className="border border-[#bfcaba] text-[#5d5f5f] text-xs font-bold px-3.5 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">visibility</span>
            <span>Public View</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#bfcaba] shadow-sm">
          <div className="flex items-center justify-between text-[#5d5f5f] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Received</span>
            <span className="material-symbols-outlined text-lg text-[#0d631b]">folder_open</span>
          </div>
          <p className="text-2xl font-extrabold text-[#0d631b]">{applications.length}</p>
          <span className="text-[11px] text-[#5d5f5f]">All services combined</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#bfcaba] shadow-sm">
          <div className="flex items-center justify-between text-[#5d5f5f] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Under Review</span>
            <span className="material-symbols-outlined text-lg text-amber-600">pending</span>
          </div>
          <p className="text-2xl font-extrabold text-amber-700">{pendingCount}</p>
          <span className="text-[11px] text-[#5d5f5f]">Requires verification / sign</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#bfcaba] shadow-sm">
          <div className="flex items-center justify-between text-[#5d5f5f] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Approved & Ready</span>
            <span className="material-symbols-outlined text-lg text-[#0d631b]">check_circle</span>
          </div>
          <p className="text-2xl font-extrabold text-[#0d631b]">{approvedCount}</p>
          <span className="text-[11px] text-[#5d5f5f]">Certificates generated</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#bfcaba] shadow-sm">
          <div className="flex items-center justify-between text-[#5d5f5f] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Rejected / Clarify</span>
            <span className="material-symbols-outlined text-lg text-red-600">cancel</span>
          </div>
          <p className="text-2xl font-extrabold text-red-700">{rejectedCount}</p>
          <span className="text-[11px] text-[#5d5f5f]">Invalid or missing docs</span>
        </div>
      </div>

      {/* Main Applications Table / List */}
      <div className="bg-white rounded-2xl border border-[#bfcaba] shadow-sm overflow-hidden">
        {/* Table Filters & Search */}
        <div className="p-4 sm:p-6 border-b border-[#bfcaba] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#fcfdfc]">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'pending', 'approved', 'rejected'].map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors capitalize ${
                  statusFilter === f
                    ? 'bg-[#0d631b] text-white'
                    : 'bg-[#f0f1f0] text-[#5d5f5f] hover:text-[#181d17]'
                }`}
              >
                {f} ({f === 'all' ? applications.length : f === 'pending' ? pendingCount : f === 'approved' ? approvedCount : rejectedCount})
              </button>
            ))}
          </div>

          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              search
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID, name, village..."
              className="bg-white border border-[#bfcaba] rounded-lg pl-9 pr-3 py-1.5 text-xs outline-none focus:border-[#0d631b] w-full sm:w-64"
            />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f1f5eb] text-[#40493d] text-xs font-bold uppercase tracking-wider border-b border-[#bfcaba]">
                <th className="py-3 px-4">Application ID</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Village</th>
                <th className="py-3 px-4">Submitted Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#bfcaba]/40 text-xs">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-[#5d5f5f]">
                    No applications match the current filter or search criteria.
                  </td>
                </tr>
              ) : (
                filteredApps.map(app => (
                  <tr
                    key={app.id}
                    className="hover:bg-[#f7fbf0] transition-colors cursor-pointer"
                    onClick={() => setSelectedApp(app)}
                  >
                    <td className="py-3 px-4 font-bold text-[#0d631b]">
                      {app.id}
                    </td>
                    <td className="py-3 px-4 capitalize">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#181d17]">
                        <span className="material-symbols-outlined text-sm text-[#0d631b]">
                          {app.serviceType === 'birth' ? 'child_care' : 'description'}
                        </span>
                        {app.serviceType} Certificate
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#181d17]">
                      {app.applicantName}
                    </td>
                    <td className="py-3 px-4 text-[#5d5f5f]">
                      {app.village}
                    </td>
                    <td className="py-3 px-4 text-[#5d5f5f]">
                      {app.submittedAt}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          app.status === 'approved' || app.status === 'ready'
                            ? 'bg-[#e8f5e9] text-[#1b5e20] border border-[#a3f69c]'
                            : app.status === 'submitted'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : app.status === 'rejected'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectApp(app);
                        }}
                        className="text-[#0d631b] font-bold hover:underline"
                      >
                        Review & Upload →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Application Review Drawer / Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-[#bfcaba] space-y-5 animate-scale-up">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#bfcaba] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-[#0d631b]">{selectedApp.id}</h2>
                  <span className="text-xs bg-[#e8f5e9] text-[#1b5e20] px-2.5 py-0.5 rounded-full font-bold border border-[#a3f69c] uppercase">
                    {selectedApp.status}
                  </span>
                </div>
                <p className="text-xs text-[#5d5f5f]">
                  {selectedApp.title} • Submitted {selectedApp.submittedAt}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Application Data Summary */}
            <div className="bg-[#f1f5eb] p-4 rounded-xl text-xs space-y-3 border border-[#bfcaba]">
              <h3 className="font-bold text-[#0d631b] uppercase tracking-wider">Submitted Form Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-gray-500 block">Applicant Name:</span>
                  <span className="font-bold">{selectedApp.applicantName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Contact Phone:</span>
                  <span className="font-bold">{selectedApp.applicantContact}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Village / Location:</span>
                  <span className="font-bold">{selectedApp.village}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Certificate No:</span>
                  <span className="font-bold text-[#0d631b]">{selectedApp.certificateNumber || 'Pending Issuance'}</span>
                </div>
              </div>
            </div>

            {/* Step 1: Officer Remarks / Milestones */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-[#181d17] block">
                Step 1: Officer Review & Verification Note
              </label>
              <textarea
                rows={2}
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                placeholder="Enter notes on verification, physical register checks, or discrepancies..."
                className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2.5 text-xs outline-none focus:border-[#0d631b]"
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleStatusUpdate('verification')}
                  className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-2 rounded-lg hover:bg-amber-200"
                >
                  Mark Under Verification
                </button>

                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleStatusUpdate('processing')}
                  className="bg-blue-100 text-blue-900 border border-blue-300 text-xs font-bold px-3 py-2 rounded-lg hover:bg-blue-200"
                >
                  Mark In Processing / Register Entry
                </button>

                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleStatusUpdate('rejected')}
                  className="bg-red-50 text-red-700 border border-red-300 text-xs font-bold px-3 py-2 rounded-lg hover:bg-red-100"
                >
                  Reject / Request Clarification
                </button>
              </div>
            </div>

            {/* Step 2: Gram Panchayat Manual Certificate Issue & Document Upload */}
            <div className="border border-[#a3f69c] bg-[#fafdf8] rounded-xl p-4.5 space-y-3.5 shadow-xs">
              <div className="flex items-center gap-2 text-[#0d631b] border-b border-[#c8e6c9] pb-2">
                <span className="material-symbols-outlined text-lg">upload_file</span>
                <h3 className="font-bold text-xs uppercase tracking-wider">
                  Step 2: Gram Panchayat Manual Certificate Issuance & Upload
                </h3>
              </div>

              <div className="bg-[#e8f5e9] p-3 rounded-lg text-[11px] text-[#1b5e20] leading-relaxed">
                <p className="font-semibold">Official Manual Issuance Workflow:</p>
                <p>
                  As mandated by state rules, birth and death certificates are manually registered and signed by the Gram Panchayat office. After entering the record into the physical registrar book and preparing the official certificate, upload the signed copy (PDF/Scan) below to issue it to the citizen.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-bold text-[#181d17] block mb-1">
                    Official Register / Certificate No. *
                  </label>
                  <input
                    type="text"
                    value={manualCertNumber}
                    onChange={(e) => setManualCertNumber(e.target.value)}
                    placeholder="e.g. GP-BC-2024-8492"
                    className="w-full bg-white border border-[#bfcaba] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#0d631b]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#181d17] block mb-1">
                    Issuing Officer Name & Seal *
                  </label>
                  <input
                    type="text"
                    value={manualOfficerName}
                    onChange={(e) => setManualOfficerName(e.target.value)}
                    placeholder="Officer Name"
                    className="w-full bg-white border border-[#bfcaba] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#0d631b]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#181d17] block mb-1">
                    Date of Registry Entry & Issue *
                  </label>
                  <input
                    type="text"
                    value={manualIssueDate}
                    onChange={(e) => setManualIssueDate(e.target.value)}
                    placeholder="e.g. October 24, 2024"
                    className="w-full bg-white border border-[#bfcaba] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#0d631b]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#181d17] block mb-1">
                    Upload Manually Signed Certificate (PDF/Image)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={handleCertificateFileChange}
                    className="w-full bg-white border border-[#bfcaba] rounded-lg p-1.5 text-xs file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-[#0d631b] file:text-white hover:file:bg-[#1b5e20]"
                  />
                </div>
              </div>

              {manualCertFileName && (
                <div className="flex items-center justify-between bg-white border border-[#c8e6c9] p-2.5 rounded-lg text-xs">
                  <div className="flex items-center gap-2 text-[#0d631b] truncate">
                    <span className="material-symbols-outlined text-base">description</span>
                    <span className="font-semibold truncate">{manualCertFileName}</span>
                  </div>
                  <span className="text-[10px] bg-[#e8f5e9] text-[#1b5e20] px-2 py-0.5 rounded font-bold">
                    Attached
                  </span>
                </div>
              )}

              {manualUploadError && (
                <p className="text-xs text-red-600 font-semibold">{manualUploadError}</p>
              )}

              {manualUploadSuccess && (
                <div className="bg-[#e8f5e9] text-[#1b5e20] p-2.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border border-[#a3f69c]">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Official Certificate issued and published to citizen portal successfully!</span>
                </div>
              )}

              <button
                type="button"
                disabled={isUpdating}
                onClick={handleIssueManualCertificate}
                className="w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-lg font-bold text-xs transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isUpdating ? (
                  <span>Saving & Issuing Certificate...</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">verified_user</span>
                    <span>Save & Officially Issue Uploaded Certificate</span>
                  </>
                )}
              </button>
            </div>

            {/* Certificate Preview button if approved or uploaded */}
            {(selectedApp.status === 'approved' || selectedApp.status === 'ready' || selectedApp.uploadedCertificateUrl) && (
              <div className="pt-3 border-t border-[#bfcaba] flex justify-between items-center bg-[#f8fcf7] p-3 rounded-xl border border-[#a3f69c]">
                <span className="text-xs text-[#2e7d32] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  <span>Official Certificate Available ({selectedApp.certificateNumber || manualCertNumber})</span>
                </span>
                <button
                  onClick={() => setShowCertificate(true)}
                  className="bg-[#0d631b] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-[#1b5e20] flex items-center gap-1 shadow-xs"
                >
                  <span className="material-symbols-outlined text-sm">preview</span>
                  <span>View / Download Issued Certificate</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Announcement Modal */}
      {showAddAnnModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#bfcaba] space-y-4 animate-scale-up">
            <div className="flex items-center justify-between border-b border-[#bfcaba] pb-2">
              <h3 className="text-lg font-bold text-[#0d631b] flex items-center gap-2">
                <span className="material-symbols-outlined">campaign</span>
                <span>Post Village Announcement</span>
              </h3>
              <button onClick={() => setShowAddAnnModal(false)} className="text-gray-400">
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handlePublishAnnouncement} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-[#181d17] block mb-1">Notice Title *</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g., Special Gram Sabha Meeting on Water Distribution"
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-[#181d17] block mb-1">Category</label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as any)}
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                >
                  <option value="meeting">Gram Sabha / Public Meeting</option>
                  <option value="scheme">Government Scheme / Subsidy</option>
                  <option value="notice">General Public Notice / Tax</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-[#181d17] block mb-1">Announcement Body</label>
                <textarea
                  rows={3}
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  placeholder="Details for village residents..."
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="ann-imp"
                  checked={annImportant}
                  onChange={(e) => setAnnImportant(e.target.checked)}
                  className="rounded text-[#0d631b]"
                />
                <label htmlFor="ann-imp" className="text-gray-700 font-semibold cursor-pointer">
                  Mark as High Priority / Urgent Alert
                </label>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddAnnModal(false)}
                  className="px-3 py-1.5 border border-[#bfcaba] rounded text-gray-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#0d631b] text-white rounded font-bold hover:bg-[#1b5e20]"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Viewer if triggered */}
      {showCertificate && selectedApp && (
        <CertificateView
          application={selectedApp}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};
