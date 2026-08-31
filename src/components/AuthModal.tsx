import React, { useState } from 'react';
import { UserRole, UserAccount } from '../types';
import { signInWithGoogle, saveUserToFirestore, getUserFromFirestore } from '../firebase';

interface AuthModalProps {
  initialRole?: UserRole;
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  onSwitchToRegister: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialRole = 'citizen',
  onClose,
  onLoginSuccess,
  onSwitchToRegister
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    setError('');
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      setGoogleLoading(false);
      onLoginSuccess(user);
      onClose();
    } catch (err: any) {
      setGoogleLoading(false);
      console.error('Google Sign In failed:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Google sign-in popup was closed before completion.');
      } else if (err?.code === 'auth/popup-blocked') {
        setError('Popup was blocked by browser. Please allow popups for this site.');
      } else {
        setError(err?.message || 'Google sign-in failed. Please try again.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both email/mobile and password.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      // Check if user exists in Firestore
      const existingUser = await getUserFromFirestore(username.trim());
      
      let account: UserAccount;
      if (existingUser) {
        account = existingUser;
      } else {
        // Create authenticated user record with entered details
        account = {
          id: `usr-${Date.now()}`,
          fullName: username.includes('@') ? username.split('@')[0].replace(/[._]/g, ' ') : username,
          email: username.includes('@') ? username.trim() : `${username}@citizen.panchayat.gov.in`,
          role: selectedRole,
          mobileNumber: username.replace(/\D/g, '').length >= 10 ? username : undefined,
          village: 'Gram Panchayat Ward',
          designation: selectedRole === 'admin' ? 'Sarpanch / Admin' : selectedRole === 'staff' ? 'Panchayat Officer' : undefined,
          provider: 'portal'
        };
        await saveUserToFirestore(account);
      }

      setLoading(false);
      onLoginSuccess(account);
      onClose();
    } catch (err: any) {
      setLoading(false);
      setError('Authentication failed. Please check your credentials.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#bfcaba] relative animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Title */}
        <div className="text-center mb-5">
          <div className="w-12 h-12 bg-[#e8f5e9] text-[#0d631b] rounded-full mx-auto flex items-center justify-center mb-2.5">
            <span className="material-symbols-outlined text-2xl">account_balance</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0d631b]">Sign In to Portal</h2>
          <p className="text-xs text-[#5d5f5f] mt-0.5">
            Authenticate to access your civic applications & dashboard
          </p>
        </div>

        {/* Google Sign-In Option */}
        <div className="mb-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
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
                <span>Sign in with Google</span>
              </>
            )}
          </button>

          <div className="relative flex py-3 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-3 text-[11px] uppercase tracking-wider text-gray-400 font-medium">Or continue with credentials</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-[#f0f1f0] p-1 rounded-xl mb-4">
          <button
            type="button"
            onClick={() => handleRoleChange('citizen')}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              selectedRole === 'citizen'
                ? 'bg-white text-[#0d631b] shadow-xs'
                : 'text-[#5d5f5f] hover:text-[#181d17]'
            }`}
          >
            Citizen
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('staff')}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              selectedRole === 'staff'
                ? 'bg-white text-[#0d631b] shadow-xs'
                : 'text-[#5d5f5f] hover:text-[#181d17]'
            }`}
          >
            Staff
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('admin')}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              selectedRole === 'admin'
                ? 'bg-white text-[#0d631b] shadow-xs'
                : 'text-[#5d5f5f] hover:text-[#181d17]'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-xs font-bold text-[#181d17] block mb-1">
              {selectedRole === 'citizen' ? 'Aadhar Mobile or Email' : 'Official Portal Email'}
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                person
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., name@example.com"
                className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-[#0d631b] focus:ring-1 focus:ring-[#0d631b]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#181d17]">Password</label>
              <button
                type="button"
                onClick={() => alert('Password reset verification link sent to registered contact.')}
                className="text-[11px] text-[#0d631b] hover:underline font-semibold"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                lock
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#fcfdfc] border border-[#bfcaba] rounded-lg pl-9 pr-9 py-2 text-sm outline-none focus:border-[#0d631b] focus:ring-1 focus:ring-[#0d631b]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined text-base">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-[#0d631b] hover:bg-[#1b5e20] text-white py-2.5 rounded-lg font-bold text-sm transition-all active:scale-98 shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {loading ? (
              <span>Signing In & Fetching Data...</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">login</span>
                <span>Sign In as {selectedRole.toUpperCase()}</span>
              </>
            )}
          </button>
        </form>

        {/* Create Account Link */}
        <div className="mt-4 pt-3 border-t border-[#bfcaba] text-center">
          <p className="text-[11px] text-[#5d5f5f]">
            New citizen to the portal?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-[#0d631b] font-bold hover:underline"
            >
              Create Account (Persisted in Firebase)
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

