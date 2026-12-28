'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase/client';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { ArrowUpRight } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  // Step 1: User details, Step 2: Email OTP verification
  const [step, setStep] = useState<'details' | 'otp'>('details');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // OTP State
  const [otp, setOtp] = useState('');
  const [otpNotice, setOtpNotice] = useState<string | null>(null);

  // Separate checkboxes for Terms and Privacy Policy
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password criteria check helpers
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;

  // Send OTP
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!agreeTerms) {
      setError('Please accept the Terms of Service to continue');
      return;
    }
    if (!agreePrivacy) {
      setError('Please accept the Privacy Policy to continue');
      return;
    }

    if (!isPasswordValid) {
      setError('Please satisfy all password criteria requirements below');
      return;
    }

    setLoading(true);

    try {
      // 1. Trigger Google Firebase Native Email Verification to user's real email inbox
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(userCredential.user, { displayName: name.trim() });
        await sendEmailVerification(userCredential.user);
      } catch (fbError: any) {
        if (fbError.code === 'auth/email-already-in-use') {
          throw new Error('An account with this email already exists in Firebase.');
        }
      }

      // 2. Also register verification session in backend
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send verification code');
      }

      setOtpNotice(`Verification code sent to ${email}.`);
      setStep('otp');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setError(null);
    setLoading(true);
    try {
      if (auth.currentUser) {
        await sendEmailVerification(auth.currentUser);
      }
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to resend verification');
      }
      setOtpNotice('A fresh verification email was sent to your inbox.');
    } catch (err: any) {
      setError(err.message || 'Failed to resend code.');
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP & finalize registration
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp.trim().length !== 6) {
      setError('Please enter the 6-digit verification code');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otp.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      await refreshUser();
      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Verification failed. Please check the code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-28 pb-16 bg-[#F8EEE8] text-[#333333]">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-8 sm:p-10 shadow-sm my-auto">
        <div className="mb-6 text-center">
          <span className="two26-tag mb-3">Client Registration</span>
          <h1 className="text-3xl font-extrabold uppercase text-[#333333] tracking-tight">
            {step === 'details' ? 'Create Account' : 'Verify Email'}
          </h1>
          <p className="text-xs text-[#333333]/70 mt-2">
            {step === 'details'
              ? 'Get started with your Amber Flow client workspace.'
              : `We sent a 6-digit confirmation code to ${email}`}
          </p>
        </div>

        {otpNotice && (
          <div className="mb-4 p-3 rounded-2xl bg-[#F0E3DA] border border-[#171717]/[0.12] text-[#333333] text-xs font-medium">
            {otpNotice}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        {step === 'details' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^A-Za-z\s]/g, '');
                  setName(cleaned);
                }}
                pattern="^[A-Za-z\s]{2,60}$"
                title="Name must only contain alphabetic letters and spaces"
                placeholder="Your full name"
                className="w-full px-4 py-3 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-sm text-[#333333] placeholder-[#333333]/50 focus:outline-none focus:border-[#FF5400] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-sm text-[#333333] placeholder-[#333333]/50 focus:outline-none focus:border-[#FF5400] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full px-4 py-3 pr-14 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-sm text-[#333333] placeholder-[#333333]/50 focus:outline-none focus:border-[#FF5400] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono uppercase tracking-wider text-[#333333]/70 hover:text-[#C83E00] transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="mt-2 p-3 bg-[#F8EEE8] border border-[#171717]/[0.12] rounded-2xl">
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs font-mono">
                  <div className={`flex items-center gap-1.5 ${hasMinLength ? 'text-emerald-700 font-semibold' : 'text-[#5C524B]'}`}>
                    <span>{hasMinLength ? '✓' : '○'}</span>
                    <span>8+ chars</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasUppercase ? 'text-emerald-700 font-semibold' : 'text-[#5C524B]'}`}>
                    <span>{hasUppercase ? '✓' : '○'}</span>
                    <span>1 uppercase (A-Z)</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasLowercase ? 'text-emerald-700 font-semibold' : 'text-[#5C524B]'}`}>
                    <span>{hasLowercase ? '✓' : '○'}</span>
                    <span>1 lowercase (a-z)</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-emerald-700 font-semibold' : 'text-[#5C524B]'}`}>
                    <span>{hasNumber ? '✓' : '○'}</span>
                    <span>1 number (0-9)</span>
                  </div>
                  <div className={`flex items-center gap-1.5 col-span-2 ${hasSpecial ? 'text-emerald-700 font-semibold' : 'text-[#5C524B]'}`}>
                    <span>{hasSpecial ? '✓' : '○'}</span>
                    <span>1 special symbol (!@#$%^&*)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#333333]/30 accent-[#FF5400] cursor-pointer"
                />
                <span className="text-xs text-[#333333]/80 leading-snug">
                  I accept and agree to the{' '}
                  <Link
                    href="/terms"
                    target="_blank"
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
                    className="text-[#C83E00] font-semibold underline underline-offset-2"
                  >
                    Terms of Service
                  </Link>
                  .
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#333333]/30 accent-[#FF5400] cursor-pointer"
                />
                <span className="text-xs text-[#333333]/80 leading-snug">
                  I have read and acknowledge the{' '}
                  <Link
                    href="/privacy"
                    target="_blank"
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
                    className="text-[#C83E00] font-semibold underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading || !agreeTerms || !agreePrivacy || !isPasswordValid}
              className="two26-btn-orange w-full justify-center !py-3.5 mt-2 shadow-sm disabled:opacity-50"
            >
              <span>{loading ? 'Sending Verification Code...' : 'Continue with Email OTP'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80">
                  6-Digit OTP Code
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setStep('details');
                    setError(null);
                    setOtpNotice(null);
                  }}
                  className="text-xs font-mono uppercase tracking-wider text-[#C83E00] hover:underline"
                >
                  Change Email
                </button>
              </div>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="000000"
                className="w-full px-4 py-3.5 text-center tracking-[0.4em] font-mono text-lg bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-[#333333] placeholder-[#333333]/40 focus:outline-none focus:border-[#FF5400] transition-colors"
                autoFocus
              />
              <p className="text-xs text-[#333333]/70 mt-2 text-center">
                Enter the code sent to your email to verify and create your account.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="two26-btn-orange w-full justify-center !py-3.5 mt-2 shadow-sm disabled:opacity-50"
            >
              <span>{loading ? 'Verifying...' : 'Verify & Create Account'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                disabled={loading}
                onClick={handleResendOtp}
                className="text-xs font-mono uppercase tracking-wider text-[#333333]/75 hover:text-[#C83E00] transition-colors underline underline-offset-4 disabled:opacity-50"
              >
                Didn&apos;t receive code? Resend OTP
              </button>
            </div>
          </form>
        )}

        <div className="mt-7 pt-5 border-t border-[#171717]/[0.12] text-center text-xs text-[#333333]/70">
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-[#C83E00] hover:underline uppercase font-mono tracking-wider">
            Sign In →
          </Link>
        </div>
      </div>
    </div>
  );
}
