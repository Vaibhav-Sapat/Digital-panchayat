import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { BirthApplicationData, ApplicationRecord, UserAccount } from '../types';
import { Language, translations } from '../translations';
import { createApplication } from '../firebase';

interface BirthCertificateFormProps {
  lang: Language;
  currentUser?: UserAccount | null;
  onOpenAuth?: () => void;
  onBack: () => void;
  onSubmitted: (applicationId: string) => void;
}

export const BirthCertificateForm: React.FC<BirthCertificateFormProps> = ({
  lang,
  currentUser,
  onOpenAuth,
  onBack,
  onSubmitted
}) => {
  const t = translations[lang];
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [createdAppId, setCreatedAppId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<BirthApplicationData>(() => {
    const names = currentUser?.fullName ? currentUser.fullName.split(' ') : ['', ''];
    return {
      informantFirstName: names[0] || '',
      informantLastName: names.slice(1).join(' ') || '',
      relationToChild: 'father',
      mobileNumber: currentUser?.mobileNumber || '',
      emailAddress: currentUser?.email || '',
      childFirstName: '',
      childLastName: '',
      gender: 'male',
      dateOfBirth: '',
      timeOfBirth: '',
      placeOfBirth: 'hospital',
      hospitalName: '',
      villageName: currentUser?.village || 'Gram Panchayat Ward',
      district: 'Pune',
      state: 'Maharashtra',
      fatherFullName: '',
      fatherAadhar: '',
      motherFullName: '',
      motherAadhar: '',
      permanentAddress: '',
      birthProofFileName: '',
      fatherAadharFileName: '',
      motherAadharFileName: ''
    };
  });

  useEffect(() => {
    if (currentUser) {
      const names = currentUser.fullName ? currentUser.fullName.split(' ') : ['', ''];
      setFormData(prev => ({
        ...prev,
        informantFirstName: prev.informantFirstName || names[0] || '',
        informantLastName: prev.informantLastName || names.slice(1).join(' ') || '',
        mobileNumber: prev.mobileNumber || currentUser.mobileNumber || '',
        emailAddress: prev.emailAddress || currentUser.email || ''
      }));
    }
  }, [currentUser]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.informantFirstName.trim()) errs.informantFirstName = 'Informant first name is required';
    if (!formData.informantLastName.trim()) errs.informantLastName = 'Informant last name is required';
    if (!formData.relationToChild) errs.relationToChild = 'Please select relation';
    if (!formData.mobileNumber.trim() || formData.mobileNumber.replace(/\D/g, '').length < 10) {
      errs.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.childFirstName.trim()) errs.childFirstName = "Child's first name is required";
    if (!formData.childLastName.trim()) errs.childLastName = "Child's last name is required";
    if (!formData.gender) errs.gender = 'Please select gender';
    if (!formData.dateOfBirth) errs.dateOfBirth = 'Date of birth is required';
    if (!formData.villageName.trim()) errs.villageName = 'Village/Town name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!formData.fatherFullName.trim()) errs.fatherFullName = "Father's full name is required";
    if (!formData.fatherAadhar.trim()) errs.fatherAadhar = "Father's Aadhar is required";
    if (!formData.motherFullName.trim()) errs.motherFullName = "Mother's full name is required";
    if (!formData.motherAadhar.trim()) errs.motherAadhar = "Mother's Aadhar is required";
    if (!formData.permanentAddress.trim()) errs.permanentAddress = 'Permanent address is required';
    if (!declarationAccepted) errs.declaration = 'You must accept the legal declaration to submit';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    }
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem('gp_birth_draft', JSON.stringify(formData));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);
    const newId = `GP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const newRecord: ApplicationRecord = {
      id: newId,
      serviceType: 'birth',
      title: 'Birth Certificate Application',
      applicantName: `${formData.informantFirstName} ${formData.informantLastName}`,
      applicantContact: `+91 ${formData.mobileNumber}`,
      applicantId: currentUser?.id || currentUser?.uid,
      applicantEmail: currentUser?.email,
      village: formData.villageName || 'Gram Panchayat Ward',
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      updatedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'submitted',
      timeline: [
        {
          id: '1',
          title: 'Application Submitted',
          timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' • Just now',
          description: 'Application successfully received by the Gram Panchayat digital portal.',
          status: 'completed'
        },
        {
          id: '2',
          title: 'Document Verification',
          timestamp: 'Pending Staff Verification',
          description: 'Gram Panchayat Secretary will review submitted proofs.',
          status: 'current'
        },
        {
          id: '3',
          title: 'Processing',
          timestamp: 'Upcoming',
          description: 'Sarpanch approval and official digital signing.',
          status: 'pending'
        },
        {
          id: '4',
          title: 'Ready for Collection',
          timestamp: 'Upcoming',
          description: 'Official digital certificate generation.',
          status: 'pending'
        }
      ],
      data: formData
    };

    try {
      await createApplication(newRecord);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      setCreatedAppId(newId);
    } catch (err) {
      console.error('Error creating application:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-6 py-6 md:py-10">
      {/* Back to Services Link */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center text-slate-600 hover:text-blue-700 text-sm font-semibold transition-colors group"
        >
          <span className="material-symbols-outlined mr-1 group-hover:-translate-x-1 transition-transform">
            arrow_back
          </span>
          <span>{t.backToServices}</span>
        </button>

        {draftSaved && (
          <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 border border-blue-200 animate-fadeIn">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span>Draft saved locally!</span>
          </div>
        )}
      </div>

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
                  Authenticate with Google or Citizen credentials so your application can be tracked across devices.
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
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {currentStep > 1 ? (
                <span className="material-symbols-outlined text-base">check</span>
              ) : (
                '1'
              )}
            </div>
            <span className={`text-xs mt-1.5 font-bold ${currentStep === 1 ? 'text-blue-700' : 'text-slate-500'}`}>
              {t.stepApplicant}
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-2 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`} />

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {currentStep > 2 ? (
                <span className="material-symbols-outlined text-base">check</span>
              ) : (
                '2'
              )}
            </div>
            <span className={`text-xs mt-1.5 font-bold ${currentStep === 2 ? 'text-blue-700' : 'text-slate-500'}`}>
              {t.stepBirthDetails}
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-2 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`} />

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              3
            </div>
            <span className={`text-xs mt-1.5 font-bold ${currentStep === 3 ? 'text-blue-700' : 'text-slate-500'}`}>
              {t.stepParentsDocs}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Form */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 md:p-8 border border-slate-200 shadow-xs">
          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-2xl text-blue-600">person</span>
                  <span>{t.applicantDetails}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Enter information about the parent or informant submitting this birth record.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    First Name (Informant) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.informantFirstName}
                    onChange={(e) => setFormData({ ...formData, informantFirstName: e.target.value })}
                    placeholder="e.g., Rajesh"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.informantFirstName && (
                    <p className="text-xs text-red-600 mt-1">{errors.informantFirstName}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Last Name (Informant) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.informantLastName}
                    onChange={(e) => setFormData({ ...formData, informantLastName: e.target.value })}
                    placeholder="e.g., Patil"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.informantLastName && (
                    <p className="text-xs text-red-600 mt-1">{errors.informantLastName}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Relation to Child <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.relationToChild}
                  onChange={(e) => setFormData({ ...formData, relationToChild: e.target.value as any })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="father">Father</option>
                  <option value="mother">Mother</option>
                  <option value="other">Legal Guardian / Other Relative</option>
                </select>
                {errors.relationToChild && (
                  <p className="text-xs text-red-600 mt-1">{errors.relationToChild}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 text-xs font-bold bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg text-slate-600">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value.replace(/\D/g, '') })}
                      placeholder="98765 43210"
                      className="w-full bg-white border border-slate-300 rounded-r-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Email Address <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={formData.emailAddress}
                    onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {t.saveAsDraft}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
                >
                  <span>{t.nextStep}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-2xl text-blue-600">child_care</span>
                  <span>{t.stepBirthDetails}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Specify details regarding the newborn child and location of birth.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Child's First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.childFirstName}
                    onChange={(e) => setFormData({ ...formData, childFirstName: e.target.value })}
                    placeholder="e.g., Aarav"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.childFirstName && (
                    <p className="text-xs text-red-600 mt-1">{errors.childFirstName}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Child's Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.childLastName}
                    onChange={(e) => setFormData({ ...formData, childLastName: e.target.value })}
                    placeholder="e.g., Patil"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.childLastName && (
                    <p className="text-xs text-red-600 mt-1">{errors.childLastName}</p>
                  )}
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
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                  {errors.dateOfBirth && (
                    <p className="text-xs text-red-600 mt-1">{errors.dateOfBirth}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Time of Birth <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="time"
                    value={formData.timeOfBirth}
                    onChange={(e) => setFormData({ ...formData, timeOfBirth: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Place of Birth <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.placeOfBirth}
                    onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value as any })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  >
                    <option value="hospital">Hospital / Community Health Centre</option>
                    <option value="home">Home / Village Residence</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Hospital / Institution Name
                  </label>
                  <input
                    type="text"
                    value={formData.hospitalName}
                    onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                    placeholder="e.g., Primary Health Centre"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Village / Ward Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.villageName}
                    onChange={(e) => setFormData({ ...formData, villageName: e.target.value })}
                    placeholder="e.g., Gram Panchayat Ward"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">District</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50"
                >
                  {t.previousStep}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
                >
                  <span>{t.nextStep}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-2xl text-blue-600">family_restroom</span>
                  <span>{t.stepParentsDocs}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Enter parents identification and attach verifiable document proofs.
                </p>
              </div>

              {/* Father Details */}
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                  Father's Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Father's Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fatherFullName}
                      onChange={(e) => setFormData({ ...formData, fatherFullName: e.target.value })}
                      placeholder="e.g., Rajesh Patil"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                    {errors.fatherFullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fatherFullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Father's Aadhar Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fatherAadhar}
                      onChange={(e) => setFormData({ ...formData, fatherAadhar: e.target.value })}
                      placeholder="12-digit UIDAI number"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                    {errors.fatherAadhar && (
                      <p className="text-xs text-red-600 mt-1">{errors.fatherAadhar}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Mother Details */}
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                  Mother's Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Mother's Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.motherFullName}
                      onChange={(e) => setFormData({ ...formData, motherFullName: e.target.value })}
                      placeholder="e.g., Sunita Patil"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                    {errors.motherFullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.motherFullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Mother's Aadhar Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.motherAadhar}
                      onChange={(e) => setFormData({ ...formData, motherAadhar: e.target.value })}
                      placeholder="12-digit UIDAI number"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                    {errors.motherAadhar && (
                      <p className="text-xs text-red-600 mt-1">{errors.motherAadhar}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Permanent Residential Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={formData.permanentAddress}
                  onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
                  placeholder="House Number, Street/Ward, Village Name, Post Office, Pin Code"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
                {errors.permanentAddress && (
                  <p className="text-xs text-red-600 mt-1">{errors.permanentAddress}</p>
                )}
              </div>

              {/* Document Uploads */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">
                  Supporting Documents Upload (PDF, JPG, PNG)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="border border-dashed border-slate-300 p-3 rounded-lg flex items-center justify-between bg-slate-50 hover:bg-blue-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-blue-600">upload_file</span>
                      <div className="text-left">
                        <p className="text-xs font-bold text-slate-900">Proof of Birth</p>
                        <p className="text-[10px] text-slate-500">
                          {formData.birthProofFileName || 'Select or attach file'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, birthProofFileName: 'hospital_discharge_cert.pdf' })}
                      className="text-xs text-blue-600 font-bold hover:underline"
                    >
                      {formData.birthProofFileName ? 'Attached ✓' : 'Upload'}
                    </button>
                  </div>

                  <div className="border border-dashed border-slate-300 p-3 rounded-lg flex items-center justify-between bg-slate-50 hover:bg-blue-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-blue-600">badge</span>
                      <div className="text-left">
                        <p className="text-xs font-bold text-slate-900">Parent Aadhar Card</p>
                        <p className="text-[10px] text-slate-500">
                          {formData.fatherAadharFileName || 'Select or attach file'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, fatherAadharFileName: 'parent_aadhar_proof.pdf' })}
                      className="text-xs text-blue-600 font-bold hover:underline"
                    >
                      {formData.fatherAadharFileName ? 'Attached ✓' : 'Upload'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Declaration Checkbox */}
              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={declarationAccepted}
                    onChange={(e) => setDeclarationAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span>
                    I hereby solemnly declare that all statements made in this birth registration application are true, complete, and correct to the best of my knowledge under the Registration of Births and Deaths Act.
                  </span>
                </label>
                {errors.declaration && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{errors.declaration}</p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="text-xs font-bold text-slate-600 hover:text-blue-700 border border-slate-300 px-4 py-2.5 rounded-lg hover:bg-slate-50"
                >
                  {t.previousStep}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 text-white text-sm font-bold px-8 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2 shadow-xs disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting to Portal...</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-base">send</span>
                      <span>{t.submitApplication}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right 1 Col: Instructions Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-blue-900 mb-3">
              <span className="material-symbols-outlined text-2xl text-blue-600">info</span>
              <h3 className="text-base font-bold">{t.instructions}</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {t.instructionsDesc}
            </p>

            <div className="border-t border-slate-200 pt-4">
              <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-wider">
                {t.requiredDocsHeader}
              </h4>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Proof of Birth (Hospital discharge slip / Doctor's certificate)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span>Father's Aadhar Card (Scanned copy)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span>Mother's Aadhar Card (Scanned copy)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">4.</span>
                  <span>Address Proof if residence differs from Aadhar</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 text-center flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-blue-600 text-3xl">phone_in_talk</span>
            <h4 className="text-sm font-bold text-blue-950">Application Support Desk</h4>
            <p className="text-xs text-blue-900/80">
              Need help filling out the details? Call toll-free 1800-XXX-XXXX or visit the Gram Panchayat Help Desk.
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {createdAppId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full mx-auto flex items-center justify-center border border-blue-200">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">Application Submitted!</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Your birth registration request has been securely recorded on the Gram Panchayat cloud registry.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Your Tracking ID</p>
              <p className="text-2xl font-extrabold text-blue-700 tracking-wider my-1 select-all font-mono">
                {createdAppId}
              </p>
              <p className="text-[11px] text-slate-500">
                Save this ID to track document verification, review status, and download your certificate.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onSubmitted(createdAppId)}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">search</span>
                <span>Track Application Now</span>
              </button>
              <button
                onClick={onBack}
                className="border border-slate-300 text-slate-700 py-2.5 px-4 rounded-lg font-bold text-sm hover:bg-slate-50"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
