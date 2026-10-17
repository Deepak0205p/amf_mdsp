'use client';

import React, { useState } from 'react';
import Link from 'next/link';

type Step = 'email' | 'verify';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Step 1 — request an OTP. The response is intentionally generic so the
  // server never reveals whether the email has an account attached.
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ purpose: 'password_reset', email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send verification code');
      }

      setNotice(data.message || 'If an account exists for this email, a verification code has been sent.');
      setStep('verify');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2 — verify the code and set the new password
  const handleVerifyAndReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp.trim().length !== 6) {
      setError('Please enter the 6-digit verification code');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (!/[A-Z]/.test(newPassword)) {
      setError('Password must contain at least one uppercase letter');
      return;
    }
    if (!/[a-z]/.test(newPassword)) {
      setError('Password must contain at least one lowercase letter');
      return;
    }
    if (!/[0-9]/.test(newPassword)) {
      setError('Password must contain at least one number');
      return;
    }
    if (!/[^A-Za-z0-9]/.test(newPassword)) {
      setError('Password must contain at least one special character');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ purpose: 'password_reset', email, otp: otp.trim(), newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      setSuccess(true);
      setTimeout(() => {
        window.location.href = '/login';
      }, 1800);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 bg-[#08090b] border border-[#27272a] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors';

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-24 pb-12 bg-[#09090b]">
      <div className="w-full max-w-md bg-[#141519] border border-[#24262d] rounded-xl p-6 sm:p-7 shadow-none">
        {/* Header */}
        <div className="mb-5 text-center">
          <Link href="/" className="text-xs font-bold tracking-[0.2em] uppercase text-white inline-block mb-2">
            AMBER FLOW
          </Link>
          <h1 className="text-lg font-semibold text-white tracking-tight">
            {step === 'email' ? 'Reset your password' : 'Check your email'}
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-1">
            {step === 'email'
              ? 'Enter your work email and we will send you a verification code.'
              : notice || 'Enter the verification code and set a new secure password.'}
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-5 p-3 rounded bg-red-950/30 border border-red-900/50 text-red-300 text-xs">
            {error}
          </div>
        )}

        {/* Success notification */}
        {success && (
          <div className="mb-5 p-3 rounded bg-emerald-950/30 border border-emerald-900/50 text-emerald-300 text-xs">
            Password reset successful! Redirecting to login...
          </div>
        )}

        {step === 'email' ? (
          /* Step 1 — email form */
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#d4d4d8] mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Sending code...' : 'Send verification code'}
            </button>
          </form>
        ) : (
          /* Step 2 — OTP + new password form */
          <form onSubmit={handleVerifyAndReset} className="space-y-4" style={success ? { opacity: 0.5, pointerEvents: 'none' } : undefined}>
            <div>
              <label className="block text-xs font-medium text-[#d4d4d8] mb-1.5">
                Verification Code
              </label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="6-digit code"
                className={`${inputClass} tracking-[0.4em] text-center font-mono`}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-[#d4d4d8]">
                  New Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[11px] text-[#a1a1aa] hover:text-white transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 8 chars, upper + lower + number + symbol"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#d4d4d8] mb-1.5">
                Confirm New Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Updating password...' : 'Verify code & update password'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-[#a1a1aa]">
          Remember your password?{' '}
          <Link href="/login" className="text-white hover:underline">
            Back to log in
          </Link>
        </p>
      </div>
    </div>
  );
}
