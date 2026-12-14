
import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

import { useApp } from '../context';
import { isValidEmail, isValidMobile } from '../utils';
import {
  sendOTP,
  verifyOTP,
  registerUser,
} from '../services/authService';

import {
  AuthShell,
  Field,
  FieldError,
  inputCls,
  authText,
} from './AuthShared';

export function UserRegisterPage() {
  const { navigate, showToast, lang } = useApp();

  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    mobileOtp: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [mobileVerified, setMobileVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);

  const msg = (value) => authText(lang, value);

  const set = (key, value) => {
    setForm((old) => ({
      ...old,
      [key]: value,
    }));

    setErrors((old) => ({
      ...old,
      [key]: '',
      general: '',
    }));
  };

  // STEP 1: Validate personal details and request mobile OTP
  const submitDetails = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();
    const mobile = form.mobile.trim();

    if (!fullName) {
      nextErrors.fullName = msg('Full name is required.');
    } else if (fullName.length < 3) {
      nextErrors.fullName = msg(
        'Name must contain at least 3 characters.'
      );
    }

    if (!email) {
      nextErrors.email = msg('Email is required.');
    } else if (!isValidEmail(email)) {
      nextErrors.email = msg('Enter a valid email address.');
    }

    if (!mobile) {
      nextErrors.mobile = msg('Mobile number is required.');
    } else if (!isValidMobile(mobile)) {
      nextErrors.mobile = msg('Enter a valid mobile number.');
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setOtpSending(true);

    try {
      setForm((old) => ({
        ...old,
        fullName,
        email,
        mobile,
        mobileOtp: '',
      }));

      setMobileVerified(false);

      await sendOTP(mobile);

      showToast?.(
        lang === 'te'
          ? 'మొబైల్ OTP పంపబడింది.'
          : 'Mobile OTP sent successfully.'
      );

      setStep(2);
    } catch (err) {
      console.error('Send OTP error:', err);

      setErrors({
        general:
          err.message || 'Unable to send OTP. Please try again.',
      });
    } finally {
      setOtpSending(false);
    }
  };

  // STEP 2: Verify mobile OTP with FastAPI
  const handleVerifyMobile = async () => {
    if (form.mobileOtp.length !== 6) {
      setErrors({
        mobileOtp: msg('Enter a valid 6-digit OTP.'),
      });
      return;
    }

    setOtpVerifying(true);
    setErrors({});

    try {
      const response = await verifyOTP(
        form.mobile,
        form.mobileOtp
      );

      const verificationData = response?.data ?? response;

      if (verificationData?.verified !== true) {
        throw new Error('Mobile OTP verification failed.');
      }

      setMobileVerified(true);

      showToast?.(
        lang === 'te'
          ? 'మొబైల్ నంబర్ ధృవీకరించబడింది.'
          : 'Mobile number verified successfully.'
      );
    } catch (err) {
      console.error('OTP verification error:', err);

      setMobileVerified(false);

      setErrors({
        mobileOtp:
          err.message || 'Incorrect OTP. Please try again.',
      });
    } finally {
      setOtpVerifying(false);
    }
  };

  // Resend mobile OTP
  const resendMobileOtp = async () => {
    setOtpSending(true);
    setErrors({});

    try {
      await sendOTP(form.mobile);

      setForm((old) => ({
        ...old,
        mobileOtp: '',
      }));

      setMobileVerified(false);

      showToast?.('A new OTP has been requested.');
    } catch (err) {
      setErrors({
        general:
          err.message || 'Unable to resend OTP. Please try again.',
      });
    } finally {
      setOtpSending(false);
    }
  };

  // STEP 3: Register user in PostgreSQL through FastAPI
  const submit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!mobileVerified) {
      setStep(2);
      return;
    }

    if (!form.password) {
      nextErrors.password = msg('Password is required.');
    } else if (form.password.length < 8) {
      nextErrors.password = msg(
        'Password must contain at least 8 characters.'
      );
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = msg(
        'Please confirm your password.'
      );
    } else if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = msg('Passwords do not match.');
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await registerUser({
        full_name: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        mobile_number: form.mobile.trim(),
        password: form.password,
        confirm_password: form.confirmPassword,
      });

      showToast?.(
        lang === 'te'
          ? 'ఖాతా విజయవంతంగా సృష్టించబడింది.'
          : lang === 'hi'
            ? 'खाता सफलतापूर्वक बनाया गया।'
            : 'Account created successfully.'
      );

      navigate({ name: 'login' });
    } catch (err) {
      console.error('Registration error:', err);

      setErrors({
        general:
          err.message || 'Registration failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const goBackToDetails = () => {
    setStep(1);
    setMobileVerified(false);
    setErrors({});
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Join MSR NEWS and stay updated"
      showGoogle={false}
    >
      {/* Registration progress */}
      <div className="mb-6 flex items-center justify-center gap-3">
        {[
          { number: 1, label: 'Details' },
          { number: 2, label: 'Verify' },
          { number: 3, label: 'Password' },
        ].map((item) => (
          <React.Fragment key={item.number}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  step >= item.number
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > item.number ? (
                  <CheckCircle2 size={18} />
                ) : (
                  item.number
                )}
              </div>

              <span
                className={`text-[11px] font-medium ${
                  step >= item.number
                    ? 'text-red-600'
                    : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </div>

            {item.number !== 3 && (
              <div
                className={`mb-5 h-0.5 w-9 ${
                  step > item.number
                    ? 'bg-red-600'
                    : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* STEP 1: Personal details */}
      {step === 1 && (
        <form onSubmit={submitDetails} className="space-y-4">
          <Field label="Full Name" error={errors.fullName}>
            <div className="relative">
              <User
                size={17}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={form.fullName}
                onChange={(e) => set('fullName', e.target.value)}
                placeholder={msg('Enter your name')}
                className={`${inputCls} pl-10`}
                autoComplete="name"
                required
              />
            </div>
          </Field>

          <Field label="Email" error={errors.email}>
            <div className="relative">
              <Mail
                size={17}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder={msg('Enter your email')}
                className={`${inputCls} pl-10`}
                autoComplete="email"
                required
              />
            </div>
          </Field>

          <Field label="Mobile Number" error={errors.mobile}>
            <div className="relative">
              <Phone
                size={17}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.mobile}
                onChange={(e) =>
                  set(
                    'mobile',
                    e.target.value.replace(/\D/g, '').slice(0, 10)
                  )
                }
                placeholder={msg('10-digit number')}
                className={`${inputCls} pl-10`}
                autoComplete="tel"
                required
              />
            </div>
          </Field>

          {errors.general && (
            <FieldError>{errors.general}</FieldError>
          )}

          <button
            type="submit"
            disabled={otpSending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition duration-200 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {otpSending ? 'Sending OTP...' : 'Continue to OTP Verification'}
          </button>
        </form>
      )}

      {/* STEP 2: Real mobile OTP */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Phone size={18} className="text-gray-500" />

              <div>
                <h3 className="text-sm font-bold text-[#00132F]">
                  Mobile Verification
                </h3>

                <p className="text-xs text-gray-500">
                  {form.mobile}
                </p>
              </div>
            </div>

            <p className="mb-3 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
              Enter the 6-digit OTP sent to your registered mobile
              number.
            </p>

            <Field label="Enter Mobile OTP" error={errors.mobileOtp}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={form.mobileOtp}
                onChange={(e) => {
                  set(
                    'mobileOtp',
                    e.target.value.replace(/\D/g, '').slice(0, 6)
                  );
                  setMobileVerified(false);
                }}
                placeholder="Enter 6-digit mobile OTP"
                className={`${inputCls} ${
                  mobileVerified
                    ? 'border-green-500 bg-green-50'
                    : ''
                }`}
                disabled={mobileVerified}
                autoComplete="one-time-code"
              />
            </Field>

            {mobileVerified && (
              <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-green-600">
                <CheckCircle2 size={15} />
                Mobile number verified successfully.
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={resendMobileOtp}
                disabled={otpSending || mobileVerified}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
              >
                <RefreshCw size={14} />
                {otpSending ? 'Sending...' : 'Resend OTP'}
              </button>

              {!mobileVerified && (
                <button
                  type="button"
                  onClick={handleVerifyMobile}
                  disabled={otpVerifying || form.mobileOtp.length !== 6}
                  className="rounded-lg bg-[#00132F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193768] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {otpVerifying ? 'Verifying...' : 'Verify OTP'}
                </button>
              )}
            </div>
          </div>

          {errors.general && (
            <FieldError>{errors.general}</FieldError>
          )}

          <div className="rounded-lg bg-gray-50 p-3">
            <p className="mb-2 text-xs font-semibold text-gray-700">
              Verification Status
            </p>

            <div className="flex justify-between text-sm">
              <span>Mobile OTP</span>
              <span
                className={
                  mobileVerified
                    ? 'font-semibold text-green-600'
                    : 'text-orange-600'
                }
              >
                {mobileVerified ? 'Verified ✓' : 'Pending'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (mobileVerified) {
                setStep(3);
                setErrors({});
              }
            }}
            disabled={!mobileVerified}
            className="w-full rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue to Password
          </button>

          <button
            type="button"
            onClick={goBackToDetails}
            className="w-full py-2 text-sm font-semibold text-gray-500 hover:text-red-600"
          >
            ← Back to Personal Details
          </button>
        </div>
      )}

      {/* STEP 3: Create account */}
      {step === 3 && (
        <form onSubmit={submit} className="space-y-4">
          <div className="rounded-lg border border-green-200 bg-green-50 p-3">
            <p className="text-sm font-semibold text-green-700">
              Mobile number verified ✓
            </p>

            <p className="mt-1 break-all text-xs text-green-700">
              {form.email}
            </p>

            <p className="mt-1 text-xs text-green-700">
              {form.mobile}
            </p>
          </div>

          <Field label="Password" error={errors.password}>
            <div className="relative">
              <Lock
                size={17}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => set('password', e.target.value)}
                placeholder={msg('Create password')}
                className={`${inputCls} pl-10 pr-12`}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((value) => !value)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
                aria-label={
                  showPassword ? 'Hide password' : 'Show password'
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Password must contain at least 8 characters.
            </p>
          </Field>

          <Field
            label="Confirm Password"
            error={errors.confirmPassword}
          >
            <div className="relative">
              <Lock
                size={17}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) =>
                  set('confirmPassword', e.target.value)
                }
                placeholder={msg('Confirm password')}
                className={`${inputCls} pl-10 pr-12`}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((value) => !value)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </Field>

          {errors.general && (
            <FieldError>{errors.general}</FieldError>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition duration-200 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UserPlus size={18} />
            {loading ? msg('Creating Account...') : msg('Create Account')}
          </button>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full py-2 text-sm font-semibold text-gray-500 hover:text-red-600"
          >
            ← Back to OTP Verification
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-gray-500">
        {msg('Already have an account?')}{' '}
        <button
          type="button"
          onClick={() => navigate({ name: 'login' })}
          className="font-semibold text-red-600 hover:underline"
        >
          {msg('Sign In')}
        </button>
      </p>
    </AuthShell>
  );
}

export default UserRegisterPage;
