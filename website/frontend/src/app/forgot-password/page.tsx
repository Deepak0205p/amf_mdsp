'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-sm text-[#333333] placeholder-[#333333]/50 focus:outline-none focus:border-[#FF5400] transition-colors';

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-28 pb-16 bg-[#F8EEE8] text-[#333333]">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-8 sm:p-10 shadow-sm">
        <div className="mb-7 text-center">
          <span className="two26-tag mb-3">Account Recovery</span>
          <h1 className="text-3xl font-extrabold uppercase text-[#333333] tracking-tight">
            {step === 'email' ? 'Reset Password' : 'Verify Code'}
          </h1>
          <p className="text-xs text-[#333333]/70 mt-2">
            {step === 'email'
              ? 'Enter your work email and we will send you a 6-digit verification code.'
              : notice || 'Enter the verification code and set a new secure password.'}
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
            Password reset successful! Redirecting to login...
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-2">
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
              className="two26-btn-orange w-full justify-center !py-3.5 mt-2 shadow-sm disabled:opacity-50"
            >
              <span>{loading ? 'Sending Code...' : 'Send Verification Code'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndReset} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-2">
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
                placeholder="000000"
                className={`${inputClass} tracking-[0.4em] text-center font-mono`}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80">
                  New Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs font-mono uppercase tracking-wider text-[#C83E00] hover:underline"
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
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-2">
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
              className="two26-btn-orange w-full justify-center !py-3.5 mt-2 shadow-sm disabled:opacity-50"
            >
              <span>{loading ? 'Updating Password...' : 'Verify Code & Update Password'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-7 pt-5 border-t border-[#171717]/[0.12] text-center text-xs text-[#333333]/70">
          Remember your password?{' '}
          <Link href="/login" className="font-bold text-[#C83E00] hover:underline uppercase font-mono tracking-wider">
            Back to Sign In →
          </Link>
        </div>
      </div>
    </div>
  );
}
