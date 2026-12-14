
import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
} from 'lucide-react';

import { useApp } from '../context';
import { loadUsers, saveUsers, saveSession } from '../storage';
import { loginUser } from '../services/authService';
import { getUserProfile } from '../services/userService';

import {
  AuthShell,
  Field,
  FieldError,
  inputCls,
  authText,
} from './AuthShared';

export function UserLoginPage() {
  const { navigate, showToast, lang, refreshSession } = useApp();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    const entered = identifier.trim();

    if (!entered || !password) {
      setError('Please complete all fields.');
      return;
    }

    try {
      setLoading(true);

      // Authenticate with FastAPI
      const loginResponse = await loginUser(entered, password);

      if (!loginResponse?.access_token) {
        throw new Error('Login succeeded but no access token was returned.');
      }

      // Store JWT before requesting the protected profile endpoint
      localStorage.setItem(
        'msr_access_token',
        loginResponse.access_token
      );

      // Fetch the authenticated user's database profile
      const profile = await getUserProfile();

      if (!profile?.id) {
        throw new Error('Unable to load your user profile.');
      }

      // Keep the existing frontend session structure working.
      // Never save the password.
      const existingUsers = loadUsers() || [];

      const frontendUser = {
        id: profile.id,
        fullName: profile.full_name,
        email: profile.email,
        mobile: profile.mobile_number,
      };

      const updatedUsers = [
        ...existingUsers.filter(
          (user) => String(user.id) !== String(profile.id)
        ),
        frontendUser,
      ];

      saveUsers(updatedUsers);

      saveSession({
        type: 'user',
        id: profile.id,
      });

      refreshSession?.();

      showToast?.(
        `${lang === 'te' ? 'స్వాగతం' : 'Welcome'}, ${profile.full_name}!`
      );

      navigate({ name: 'home' });
    } catch (err) {
      console.error('Login error:', err);

      // Do not leave a token behind if profile loading or login fails.
      localStorage.removeItem('msr_access_token');

      setError(
        err.message || 'Login failed. Please check your details and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const googleDemo = () => {
    showToast?.(
      lang === 'te'
        ? 'Google సైన్ ఇన్ డెమో మాత్రమే.'
        : 'Google sign-in is a demo button.'
    );
  };

  const forgotPassword = () => {
    showToast?.(
      lang === 'te'
        ? 'పాస్‌వర్డ్ రీసెట్ కోసం మీ ఇమెయిల్ నమోదు చేసి సపోర్ట్‌ను సంప్రదించండి.'
        : 'Please use the password reset option when it is configured.'
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={() => navigate({ name: 'home' })}
        className="fixed left-3 top-3 z-[100] inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium text-[#193768] shadow-sm transition hover:bg-[#193768] hover:text-white"
      >
        <ArrowLeft size={11} />
        Back to Home
      </button>

      <AuthShell
        title="User Login"
        subtitle="Login to your MSR NEWS Account"
        onGoogleClick={googleDemo}
      >
        <form onSubmit={submit} className="w-full space-y-3">
          <Field label="Email or Mobile Number">
            <div className="relative w-full">
              <Mail
                size={15}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-2 top-1/2 z-10 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setError('');
                }}
                placeholder={authText(
                  lang,
                  'Enter registered email or mobile'
                )}
                className={`${inputCls} box-border !h-[46px] !w-full !rounded-lg !py-2 !pl-[50px] !pr-4 text-sm`}
                autoComplete="username"
                required
              />
            </div>
          </Field>

          <Field label="Password">
            <div className="relative w-full">
              <Lock
                size={15}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-2 top-1/2 z-10 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder={authText(lang, 'Enter your password')}
                className={`${inputCls} box-border !h-[46px] !w-full !rounded-lg !py-2 !pl-[50px] !pr-12 text-sm`}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition hover:text-[#193768]"
                aria-label={authText(
                  lang,
                  showPassword ? 'Hide password' : 'Show password'
                )}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </Field>

          <div className="flex items-center justify-between gap-2 py-1">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#193768]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#193768]"
              />
              {authText(lang, 'Remember me')}
            </label>

            <button
              type="button"
              onClick={forgotPassword}
              className="text-xs font-semibold text-[#193768] transition hover:text-red-600 hover:underline"
            >
              {authText(lang, 'Forgot Password?')}
            </button>
          </div>

          <FieldError>{error}</FieldError>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#e31e26] to-[#ff6548] py-3 font-bold text-white shadow-md shadow-red-200/50 transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogIn size={17} />
            {loading ? 'Logging in...' : authText(lang, 'Login')}
          </button>
        </form>

        <p className="mt-5 text-center text-sm font-medium text-[#193768]">
          {authText(lang, "Don't have an account?")}{' '}
          <button
            type="button"
            onClick={() => navigate({ name: 'userRegister' })}
            className="font-bold text-[#193768] hover:text-red-600 hover:underline"
          >
            {authText(lang, 'Register')}
          </button>
        </p>
      </AuthShell>
    </>
  );
}

export default UserLoginPage;
