import React, { useState } from 'react';
import { Language, translations } from '../translations';

interface HelpSupportModalProps {
  lang: Language;
  onClose: () => void;
}

export const HelpSupportModal: React.FC<HelpSupportModalProps> = ({ lang, onClose }) => {
  const t = translations[lang];
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('tracking_delay');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedTicket(`GP-HLP-${Math.floor(10000 + Math.random() * 90000)}`);
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#bfcaba] relative max-h-[90vh] overflow-y-auto animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {submittedTicket ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-[#e8f5e9] text-[#0d631b] rounded-full mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h3 className="text-2xl font-bold text-[#0d631b]">Enquiry Ticket Raised</h3>
            <p className="text-xs text-[#40493d]">
              Your support query has been assigned to the Gram Panchayat Citizen Desk.
            </p>
            <div className="bg-[#f1f5eb] p-3 rounded-xl border border-[#bfcaba] inline-block">
              <span className="text-[11px] text-[#5d5f5f] block uppercase font-bold">Ticket ID</span>
              <span className="text-xl font-bold text-[#0d631b]">{submittedTicket}</span>
            </div>
            <div>
              <button
                onClick={onClose}
                className="bg-[#0d631b] text-white text-xs font-bold px-6 py-2.5 rounded-lg hover:bg-[#1b5e20]"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#e8f5e9] text-[#0d631b] rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">support_agent</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0d631b]">{t.needAssistance}</h2>
                <p className="text-xs text-[#5d5f5f]">Citizen grievance, inquiries, and application help</p>
              </div>
            </div>

            {/* Helpline Fast Card */}
            <div className="bg-[#f0f1f0] p-4 rounded-xl border border-[#bfcaba] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#5d5f5f] uppercase tracking-wider block">
                  Toll-Free Helpline
                </span>
                <span className="text-lg font-extrabold text-[#0d631b]">1800-XXX-XXXX</span>
              </div>
              <div className="text-right text-[11px] text-[#40493d]">
                <p className="font-semibold">Mon - Sat</p>
                <p>10:00 AM - 5:00 PM</p>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <h3 className="font-bold text-[#0d631b] uppercase tracking-wider text-[11px]">
                Submit Written Support Request
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#181d17] block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                    required
                  />
                </div>

                <div>
                  <label className="font-bold text-[#181d17] block mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-[#181d17] block mb-1">Issue Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                >
                  <option value="tracking_delay">Application Verification Delay</option>
                  <option value="birth_correction">Birth Record Correction</option>
                  <option value="death_registration">Death Registration Clarification</option>
                  <option value="technical_issue">Portal Technical Error / Upload Issue</option>
                  <option value="general_grievance">General Village Grievance</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-[#181d17] block mb-1">Message / Details *</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your issue or include your Tracking ID..."
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg p-2 outline-none focus:border-[#0d631b]"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-lg font-bold text-xs shadow-sm flex items-center justify-center gap-1 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Submitting Ticket...</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">send</span>
                    <span>Submit Help Request</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
