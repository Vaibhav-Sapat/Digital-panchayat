import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { DeathApplicationData, ApplicationRecord, UserAccount } from '../types';
import { Language, translations } from '../translations';
import { createApplication } from '../firebase';

interface DeathCertificateFormProps {
  lang: Language;
  currentUser?: UserAccount | null;
  onOpenAuth?: () => void;
  onBack: () => void;
  onSubmitted: (applicationId: string) => void;
}

export const DeathCertificateForm: React.FC<DeathCertificateFormProps> = ({
  lang,
  currentUser,
  onOpenAuth,
  onBack,
  onSubmitted
}) => {
  const t = translations[lang];
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdAppId, setCreatedAppId] = useState<string | null>(null);

  const [formData, setFormData] = useState<DeathApplicationData>(() => ({
    deceasedFirstName: '',
    deceasedLastName: '',
    gender: 'male',
    dateOfBirth: '',
    dateOfDeath: '',
    ageAtDeath: '',
    causeOfDeath: '',
    placeOfDeath: 'hospital',
    hospitalOrAddress: '',
    villageName: currentUser?.village || 'Gram Panchayat Ward',
    district: 'Pune',
    state: 'Maharashtra',
    informantFullName: currentUser?.fullName || '',
    relationToDeceased: 'Son',
    informantMobile: currentUser?.mobileNumber || '',
    informantAadhar: '',
    informantAddress: '',
    medicalCertFileName: '',
    cremationReceiptFileName: '',
    deceasedIdFileName: '',
    informantIdFileName: ''
  }));

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        informantFullName: prev.informantFullName || currentUser.fullName || '',
        informantMobile: prev.informantMobile || currentUser.mobileNumber || ''
      }));
    }
  }, [currentUser]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [declaration, setDeclaration] = useState(false);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.deceasedFirstName.trim()) errs.deceasedFirstName = "Deceased first name is required";
    if (!formData.deceasedLastName.trim()) errs.deceasedLastName = "Deceased last name is required";
    if (!formData.gender) errs.gender = "Gender is required";
    if (!formData.dateOfDeath) errs.dateOfDeath = "Date of death is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.hospitalOrAddress.trim()) errs.hospitalOrAddress = "Hospital/Address details required";
    if (!formData.villageName.trim()) errs.villageName = "Village/Town name is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!formData.informantFullName.trim()) errs.informantFullName = "Informant full name is required";
    if (!formData.relationToDeceased.trim()) errs.relationToDeceased = "Relation to deceased is required";
    if (!formData.informantMobile.trim() || formData.informantMobile.length < 10) {
      errs.informantMobile = "Valid 10-digit mobile number required";
    }
    if (!formData.informantAadhar.trim()) errs.informantAadhar = "Informant Aadhar is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = () => {
    const errs: Record<string, string> = {};
    if (!declaration) errs.declaration = "You must accept the statutory declaration";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) setCurrentStep(2);
    else if (currentStep === 2 && validateStep2()) setCurrentStep(3);
    else if (currentStep === 3 && validateStep3()) setCurrentStep(4);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep4()) return;

    setIsSubmitting(true);
    const newId = `GP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const newRecord: ApplicationRecord = {
      id: newId,
      serviceType: 'death',
      title: 'Death Certificate Application',
      applicantName: formData.informantFullName,
      applicantContact: `+91 ${formData.informantMobile}`,
      applicantId: currentUser?.id || currentUser?.uid,
      applicantEmail: currentUser?.email,
      village: formData.villageName,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      updatedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'submitted',
      timeline: [
        {
          id: '1',
          title: 'Application Submitted',
          timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' • Just now',
          description: 'Death registration submitted online to Gram Panchayat.',
          status: 'completed'
        },
        {
          id: '2',
          title: 'Document Verification',
          timestamp: 'Pending Verification',
          description: 'Verification of medical certificate and cremation slip.',
          status: 'current'
        },
        {
          id: '3',
          title: 'Processing',
          timestamp: 'Upcoming',
          description: 'Review by Panchayat Secretary & Sarpanch.',
          status: 'pending'
        },
        {
          id: '4',
          title: 'Ready for Collection',
          timestamp: 'Upcoming',
          description: 'Digital certificate issuance and download.',
          status: 'pending'
        }
      ],
      data: formData
    };

    try {
      await createApplication(newRecord);
      confetti({ particleCount: 70, spread: 60 });
      setCreatedAppId(newId);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center text-slate-600 hover:text-blue-700 text-sm font-semibold transition-colors mb-6 group"
      >
        <span className="material-symbols-outlined mr-1 group-hover:-translate-x-1 transition-transform">
          arrow_back
        </span>
        <span>{t.backToServices}</span>
      </button>

      {/* Auth Status Notification */}
      <div className="mb-6">
        {currentUser ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-blue-600 text-xl">account_circle</span>
              <div className="text-xs">
                <span className="font-bold text-blue-900">Signed In as: </span>
                <span className="font-semibold text-slate-900">{currentUser.fullName}</span>
                <span className="text-slate-500 ml-1">({currentUser.email || currentUser.mobileNumber || 'Citizen'})</span>
              </div>
            </div>
            <span className="text-[11px] bg-blue-600 text-white px-2.5 py-0.5 rounded-full font-bold">
              Verified Session
            </span>
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-amber-700 text-2xl">lock</span>
              <div>
                <h4 className="text-xs font-bold text-amber-900">Sign-in Recommended Before Submitting</h4>
                <p className="text-[11px] text-amber-800">
                  Authenticate with Google or Citizen credentials to track your application.
                </p>
              </div>
            </div>
            {onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shadow-xs"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </div>

      {/* Stepper Header */}
      <div className="mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between max-w-xl mx-auto">
          {[
            { num: 1, label: 'Deceased' },
            { num: 2, label: 'Place of Death' },
            { num: 3, label: 'Informant' },
            { num: 4, label: 'Documents' }
          ].map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                    currentStep >= s.num ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {currentStep > s.num ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    s.num
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1 font-bold ${
                    currentStep === s.num ? 'text-blue-700' : 'text-slate-500'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < 3 && (
                <div
                  className={`flex-1 h-0.5 mx-1.5 ${
                    currentStep > idx + 1 ? 'bg-blue-600' : 'bg-slate-200'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 md:p-8 border border-slate-200 shadow-xs">
        {/* Step 1: Deceased Details */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">person_remove</span>
                <span>Deceased Details</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter legal identification details of the deceased person.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.deceasedFirstName}
                  onChange={(e) => setFormData({ ...formData, deceasedFirstName: e.target.value })}
                  placeholder="e.g., Harish"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.deceasedFirstName && <p className="text-xs text-red-600 mt-1">{errors.deceasedFirstName}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.deceasedLastName}
                  onChange={(e) => setFormData({ ...formData, deceasedLastName: e.target.value })}
                  placeholder="e.g., Patil"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.deceasedLastName && <p className="text-xs text-red-600 mt-1">{errors.deceasedLastName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Date of Death <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.dateOfDeath}
                  onChange={(e) => setFormData({ ...formData, dateOfDeath: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.dateOfDeath && <p className="text-xs text-red-600 mt-1">{errors.dateOfDeath}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Age at Death (Years)
                </label>
                <input
                  type="number"
                  value={formData.ageAtDeath}
                  onChange={(e) => setFormData({ ...formData, ageAtDeath: e.target.value })}
                  placeholder="e.g., 71"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Cause of Death <span className="text-slate-400">(Optional)</span>
              </label>
              <input
                type="text"
                value={formData.causeOfDeath}
                onChange={(e) => setFormData({ ...formData, causeOfDeath: e.target.value })}
                placeholder="e.g., Natural illness / Cardiac arrest"
                className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
              >
                <span>Save & Continue</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Place of Death */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">location_on</span>
                <span>Place of Death</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Specify location where the demise occurred.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Place of Death Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.placeOfDeath}
                onChange={(e) => setFormData({ ...formData, placeOfDeath: e.target.value as any })}
                className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
              >
                <option value="hospital">Hospital / Medical Center</option>
                <option value="residence">Village Residence / House</option>
                <option value="other">Other Location</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Hospital Name or House/Street Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.hospitalOrAddress}
                onChange={(e) => setFormData({ ...formData, hospitalOrAddress: e.target.value })}
                placeholder="e.g., Primary Health Centre / House No. 42"
                className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
              />
              {errors.hospitalOrAddress && <p className="text-xs text-red-600 mt-1">{errors.hospitalOrAddress}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Village / Ward <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.villageName}
                  onChange={(e) => setFormData({ ...formData, villageName: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.villageName && <p className="text-xs text-red-600 mt-1">{errors.villageName}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">District</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
              >
                <span>Save & Continue</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Informant Details */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">contact_page</span>
                <span>Informant Details</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter details of the family member reporting the demise.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Informant Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.informantFullName}
                  onChange={(e) => setFormData({ ...formData, informantFullName: e.target.value })}
                  placeholder="e.g., Vikram Patil"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.informantFullName && <p className="text-xs text-red-600 mt-1">{errors.informantFullName}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Relation to Deceased <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.relationToDeceased}
                  onChange={(e) => setFormData({ ...formData, relationToDeceased: e.target.value })}
                  placeholder="e.g., Son / Daughter / Spouse / Brother"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.relationToDeceased && <p className="text-xs text-red-600 mt-1">{errors.relationToDeceased}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={formData.informantMobile}
                  onChange={(e) => setFormData({ ...formData, informantMobile: e.target.value.replace(/\D/g, '') })}
                  placeholder="10-digit mobile"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.informantMobile && <p className="text-xs text-red-600 mt-1">{errors.informantMobile}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Informant Aadhar Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.informantAadhar}
                  onChange={(e) => setFormData({ ...formData, informantAadhar: e.target.value })}
                  placeholder="12-digit UIDAI number"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.informantAadhar && <p className="text-xs text-red-600 mt-1">{errors.informantAadhar}</p>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
              >
                <span>Save & Continue</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Documents & Submission */}
        {currentStep === 4 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">attach_file</span>
                <span>Verification Documents</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Attach proof of death issued by medical practitioner or crematorium.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-dashed border-slate-300 p-4 rounded-xl flex items-center justify-between bg-slate-50 hover:bg-blue-50 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-600">local_hospital</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Medical Death Slip</p>
                    <p className="text-[10px] text-slate-500">
                      {formData.medicalCertFileName || 'Doctor / Hospital memo'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, medicalCertFileName: 'hospital_death_slip.pdf' })}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  {formData.medicalCertFileName ? 'Attached ✓' : 'Upload'}
                </button>
              </div>

              <div className="border border-dashed border-slate-300 p-4 rounded-xl flex items-center justify-between bg-slate-50 hover:bg-blue-50 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-600">receipt_long</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cremation / Burial Slip</p>
                    <p className="text-[10px] text-slate-500">
                      {formData.cremationReceiptFileName || 'Smashan / Burial receipt'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, cremationReceiptFileName: 'cremation_slip.pdf' })}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  {formData.cremationReceiptFileName ? 'Attached ✓' : 'Upload'}
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={declaration}
                  onChange={(e) => setDeclaration(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span>
                  I declare that the information stated above is accurate and that I am authorized to register this demise with the Gram Panchayat registry.
                </span>
              </label>
              {errors.declaration && <p className="text-xs text-red-600 mt-1 font-semibold">{errors.declaration}</p>}
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 text-white text-sm font-bold px-8 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2 shadow-xs disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Registering Demise...</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">send</span>
                    <span>Submit Death Registration</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Success Modal */}
      {createdAppId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-center space-y-5">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full mx-auto flex items-center justify-center border border-blue-200">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">Application Submitted!</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Death registration recorded. Official certificate will be issued following document verification.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Your Tracking ID</p>
              <p className="text-2xl font-extrabold text-blue-700 tracking-wider my-1 select-all font-mono">
                {createdAppId}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onSubmitted(createdAppId)}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">search</span>
                <span>Track Status Now</span>
              </button>
              <button
                onClick={onBack}
                className="border border-slate-300 text-slate-700 py-2.5 px-4 rounded-lg font-bold text-sm hover:bg-slate-50"
              >
                Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
