import React, { useState } from 'react';
import { UserRole, UserAccount } from '../types';
import { signInWithGoogle } from '../firebase';

interface AuthGatewayProps {
  onSelectRole: (role: UserRole) => void;
  onBack: () => void;
  onGoogleSuccess?: (user: UserAccount) => void;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({ onSelectRole, onBack, onGoogleSuccess }) => {
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleClick = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      setGoogleLoading(false);
      if (onGoogleSuccess) {
        onGoogleSuccess(user);
      }
    } catch (err: any) {
      setGoogleLoading(false);
      console.error('Google Sign In failed:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Google sign-in popup closed.');
      } else {
        setError(err?.message || 'Google sign-in failed. Please try again.');
      }
    }
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 md:px-6 py-8 md:py-14">
      <button
        onClick={onBack}
        className="inline-flex items-center text-[#5d5f5f] hover:text-[#0d631b] text-sm font-semibold transition-colors mb-6 group"
      >
        <span className="material-symbols-outlined mr-1 group-hover:-translate-x-1 transition-transform">
          arrow_back
        </span>
        <span>Back to Portal Home</span>
      </button>

      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e8f5e9] text-[#1b5e20] rounded-full text-xs font-bold border border-[#a3f69c] mb-3">
          <span className="material-symbols-outlined text-sm">shield</span>
          <span>Single Sign-On & Verification Gateway</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0d631b] tracking-tight">
          Welcome to Digital Civic Services
        </h1>
        <p className="text-sm sm:text-base text-[#40493d] mt-2">
          Select your designated portal or authenticate instantly with Google to access services and records.
        </p>

        {/* Quick Google Sign In */}
        <div className="mt-6 max-w-sm mx-auto">
          <button
            onClick={handleGoogleClick}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-[#f8fcf8] text-[#181d17] border border-[#bfcaba] hover:border-[#0d631b] py-3 px-5 rounded-xl font-bold text-sm shadow-xs hover:shadow transition-all disabled:opacity-50"
          >
            {googleLoading ? (
              <span className="text-xs text-[#0d631b]">Authenticating with Google...</span>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3h3.86c2.26-2.09 3.685-5.17 3.685-9.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.37 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span>Instant Sign In with Google</span>
              </>
            )}
          </button>
          {error && <p className="text-xs text-red-600 font-semibold mt-2">{error}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Citizen Portal Card */}
        <div className="bg-white rounded-2xl p-6 border-2 border-[#bfcaba] hover:border-[#0d631b] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#e8f5e9] text-[#0d631b] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-3xl">person</span>
            </div>
            <h2 className="text-xl font-bold text-[#0d631b] mb-2">
              Citizen Login
            </h2>
            <p className="text-xs sm:text-sm text-[#40493d] leading-relaxed">
              Apply for birth and death registrations, track pending applications, and download certified official copies.
            </p>
          </div>

          <button
            onClick={() => onSelectRole('citizen')}
            className="mt-6 w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Login as Citizen</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Staff Portal Card */}
        <div className="bg-white rounded-2xl p-6 border-2 border-[#bfcaba] hover:border-[#0d631b] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#e8f5e9] text-[#0d631b] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-3xl">badge</span>
            </div>
            <h2 className="text-xl font-bold text-[#0d631b] mb-2">
              Staff Portal
            </h2>
            <p className="text-xs sm:text-sm text-[#40493d] leading-relaxed">
              For Panchayat Secretaries and desk officers to verify citizen documents, update progress milestones, and manage inquiries.
            </p>
          </div>

          <button
            onClick={() => onSelectRole('staff')}
            className="mt-6 w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Staff Portal Access</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Admin Console Card */}
        <div className="bg-white rounded-2xl p-6 border-2 border-[#bfcaba] hover:border-[#0d631b] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#e8f5e9] text-[#0d631b] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
            </div>
            <h2 className="text-xl font-bold text-[#0d631b] mb-2">
              Admin Console
            </h2>
            <p className="text-xs sm:text-sm text-[#40493d] leading-relaxed">
              For Sarpanch & Administrative Heads to grant official digital approvals, publish village announcements, and monitor analytics.
            </p>
          </div>

          <button
            onClick={() => onSelectRole('admin')}
            className="mt-6 w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Admin Console Access</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
