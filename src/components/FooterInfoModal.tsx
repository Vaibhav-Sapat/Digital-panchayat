import React from 'react';

interface FooterInfoModalProps {
  type: 'charter' | 'contact' | 'hours' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const FooterInfoModal: React.FC<FooterInfoModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  let title = '';
  let content = <></>;

  switch (type) {
    case 'charter':
      title = 'Citizen Charter (नागरिक अधिकार पत्र)';
      content = (
        <div className="space-y-3 text-xs leading-relaxed text-[#40493d]">
          <p>
            Under the Right to Public Services Act, the Gram Panchayat is committed to delivering civic services in a transparent, accountable, and time-bound manner:
          </p>
          <ul className="list-disc pl-4 space-y-1.5">
            <li><strong>Birth Certificate Issuance:</strong> Standard resolution within 3-5 working days from submission.</li>
            <li><strong>Death Certificate Issuance:</strong> Standard resolution within 3-5 working days from submission.</li>
            <li><strong>Online Verification:</strong> 24/7 real-time tracking with digitized QR code certification.</li>
            <li><strong>Grievance Redressal:</strong> Initial acknowledgement within 24 hours, resolution within 7 days.</li>
          </ul>
        </div>
      );
      break;
    case 'contact':
      title = 'Contact & Gram Panchayat Office';
      content = (
        <div className="space-y-3 text-xs leading-relaxed text-[#40493d]">
          <p><strong>Main Secretariat:</strong> Gram Panchayat Bhawan, Main Village Road, Pipliya Mandi, Mandsaur, Madhya Pradesh - 458664</p>
          <p><strong>Toll-Free Civic Helpline:</strong> 1800-XXX-XXXX</p>
          <p><strong>Email Address:</strong> helpdesk@grampanchayat.gov.in</p>
          <p><strong>Sarpanch Office:</strong> +91 98765 00000</p>
        </div>
      );
      break;
    case 'hours':
      title = 'Office Hours & Public Counter Timings';
      content = (
        <div className="space-y-3 text-xs leading-relaxed text-[#40493d]">
          <p><strong>Public Counter & Document Verification:</strong></p>
          <p>Monday to Friday: 10:00 AM to 05:00 PM</p>
          <p>Saturday (Public Grievance Desk): 10:00 AM to 01:30 PM</p>
          <p>Sunday & Public Holidays: Closed for in-person services (Online Portal operational 24/7)</p>
        </div>
      );
      break;
    case 'privacy':
      title = 'Privacy Policy & UIDAI Data Protection';
      content = (
        <div className="space-y-3 text-xs leading-relaxed text-[#40493d]">
          <p>
            In compliance with the Digital Personal Data Protection Act (DPDPA) and Aadhaar Regulations:
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Aadhaar numbers are masked and encrypted during transmission and storage.</li>
            <li>Uploaded supporting certificates are restricted to authorized Panchayat verification officers.</li>
            <li>No biometric or sensitive personal data is shared with unauthorized third parties.</li>
          </ul>
        </div>
      );
      break;
    case 'terms':
      title = 'Terms of Service';
      content = (
        <div className="space-y-3 text-xs leading-relaxed text-[#40493d]">
          <p>
            By using this digital Gram Panchayat portal, applicants agree that all information supplied is authentic. Providing false or fabricated documents for birth or death registration is a punishable offense under the Registration of Births and Deaths Act, 1969.
          </p>
        </div>
      );
      break;
  }

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#bfcaba] relative animate-scale-up">
        <div className="flex items-center justify-between border-b border-[#bfcaba] pb-3 mb-4">
          <h2 className="text-base sm:text-lg font-bold text-[#0d631b] flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">info</span>
            <span>{title}</span>
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1">
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {content}

        <div className="pt-4 mt-4 border-t border-[#bfcaba] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0d631b] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#1b5e20]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
