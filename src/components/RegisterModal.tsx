import React, { useState } from 'react';
import { UserAccount } from '../types';
import { saveUserToFirestore, signInWithGoogle } from '../firebase';

interface RegisterModalProps {
  onClose: () => void;
  onRegisterSuccess: (user: UserAccount) => void;
  onSwitchToLogin: () => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  onClose,
  onRegisterSuccess,
  onSwitchToLogin
}) => {
  const [fullName, setFullName] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      setGoogleLoading(false);
      onRegisterSuccess(user);
      onClose();
    } catch (err: any) {
      setGoogleLoading(false);
      console.error('Google Sign Up failed:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Google signup window was closed.');
      } else {
        setError(err?.message || 'Google sign-up failed. Please use standard registration.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name as per Aadhar');
      return;
    }
    if (!aadhar.trim() || aadhar.replace(/\D/g, '').length < 12) {
      setError('Please enter a valid 12-digit Aadhar number');
      return;
    }
    if (!mobile.trim() || mobile.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (!agree) {
      setError('You must agree to the Terms of Service & Privacy Policy');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const newAccount: UserAccount = {
        id: `cit-${Date.now()}`,
        fullName: fullName.trim(),
        aadharNumber: `XXXX-XXXX-${aadhar.slice(-4)}`,
        mobileNumber: mobile.trim(),
        email: email.trim() || `${mobile.trim()}@citizen.panchayat.gov.in`,
        role: 'citizen',
        village: 'Gram Panchayat Resident',
        provider: 'password',
        createdAt: new Date().toISOString()
      };

      // Persist to Firebase Firestore
      await saveUserToFirestore(newAccount);

      setLoading(false);
      onRegisterSuccess(newAccount);
      onClose();
    } catch (err: any) {
      setLoading(false);
      console.error('Registration failed:', err);
      setError('Could not complete registration. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#bfcaba] relative animate-scale-up">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="text-center mb-4">
          <div className="w-12 h-12 bg-[#e8f5e9] text-[#0d631b] rounded-full mx-auto flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-2xl">person_add</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0d631b]">Join the Portal</h2>
          <p className="text-xs text-[#5d5f5f]">
            Register as a village resident for rapid online civic certificates
          </p>
        </div>

        {/* Google Quick Sign-Up */}
        <div className="mb-4">
          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-[#bfcaba] hover:border-[#0d631b] hover:bg-[#f8fcf8] text-[#181d17] py-2.5 px-4 rounded-xl text-sm font-semibold transition-all shadow-xs hover:shadow active:scale-98 disabled:opacity-50"
          >
            {googleLoading ? (
              <span className="text-xs text-[#0d631b] font-bold">Connecting to Google...</span>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24">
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
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <div className="relative flex py-2.5 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-3 text-[11px] uppercase tracking-wider text-gray-400 font-medium">Or fill details manually</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-[#181d17] block mb-1">
              Full Name <span className="text-gray-400 font-normal">(As per Aadhar)</span> <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Vaibhav Sapat"
              className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0d631b]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#181d17] block mb-1">
              Aadhar Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={12}
              value={aadhar}
              onChange={(e) => setAadhar(e.target.value.replace(/\D/g, ''))}
              placeholder="12-digit UIDAI number"
              className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0d631b]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#181d17] block mb-1">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-2 text-xs bg-gray-100 border border-r-0 border-[#bfcaba] rounded-l-lg text-gray-600">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  placeholder="98765 43210"
                  className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-r-lg px-2 py-2 text-xs outline-none focus:border-[#0d631b]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#181d17] block mb-1">
                Email <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@email.com"
                className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#0d631b]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#181d17] block mb-1">
              Create Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0d631b]"
            />
          </div>

          <div className="bg-[#f0f1f0] p-2.5 rounded-lg border border-[#bfcaba]">
            <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#181d17]">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 w-3.5 h-3.5 text-[#0d631b] rounded focus:ring-[#0d631b]"
              />
              <span>
                I agree to the <span className="text-[#0d631b] underline font-semibold">Terms of Service</span> and consent to sync with Firebase Firestore.
              </span>
            </label>
          </div>

          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-lg font-bold text-sm transition-all active:scale-98 shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {loading ? (
              <span>Saving to Firebase...</span>
            ) : (
              <>
                <span>Sign Up & Sync with Firebase</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-3 pt-2.5 border-t border-[#bfcaba] flex flex-col items-center gap-1.5 text-center">
          <p className="text-[11px] text-[#5d5f5f]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-[#0d631b] font-bold hover:underline"
            >
              Sign In
            </button>
          </p>

          <div className="inline-flex items-center gap-1 text-[10px] text-[#2e7d32] bg-[#e8f5e9] px-2.5 py-0.5 rounded-full">
            <span className="material-symbols-outlined text-xs">verified</span>
            <span>Real-time Firebase Cloud Firestore Persistence</span>
          </div>
        </div>
      </div>
    </div>
  );
};

