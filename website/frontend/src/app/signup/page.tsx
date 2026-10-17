'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase/client';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';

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
        console.log('[Google Firebase] Verification email successfully sent from Google servers to:', email);
      } catch (fbError: any) {
        // If account already exists in Firebase Auth, notify or continue OTP flow
        if (fbError.code === 'auth/email-already-in-use') {
          throw new Error('An account with this email already exists in Firebase.');
        }
        console.warn('[Firebase Auth email notice]:', fbError.message || fbError);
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

      setOtpNotice(`Verification details & code sent to ${email} via Google Firebase.`);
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
      setOtpNotice('A fresh verification email was sent to your email.');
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

      // Also ensure client-side Firestore document is written with user details
      try {
        const { doc, setDoc } = await import('firebase/firestore');
        const { db } = await import('@/lib/firebase/client');
        if (data.user) {
          await setDoc(doc(db, 'users', data.user.id), {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role || 'user',
            emailVerified: true,
            createdAt: data.user.createdAt || new Date().toISOString(),
          });
          console.log('[Firestore Client] Successfully written user to Firestore users collection!');
        }
      } catch (clientErr) {
        console.warn('[Firestore Client Write Notice]:', clientErr);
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
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-16 pb-6 bg-[#09090b]">
      <div className="w-full max-w-sm sm:max-w-md bg-[#141519] border border-[#24262d] rounded-xl p-5 sm:p-6 shadow-none my-auto">
        {/* Simple Brand Header */}
        <div className="mb-3.5 text-center">
          <Link href="/" className="text-[11px] font-bold tracking-[0.2em] uppercase text-white inline-block mb-1">
            AMBER FLOW
          </Link>
          <h1 className="text-base sm:text-lg font-semibold text-white tracking-tight">
            {step === 'details' ? 'Create an account' : 'Verify your email'}
          </h1>
          <p className="text-[11px] text-[#a1a1aa] mt-0.5">
            {step === 'details'
              ? 'Get started with your client portal.'
              : `We sent a 6-digit confirmation code to ${email}`}
          </p>
        </div>

        {/* Notices */}
        {otpNotice && (
          <div className="mb-3 p-2 rounded bg-zinc-900/80 border border-zinc-700 text-zinc-300 text-xs">
            {otpNotice}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="mb-3 p-2 rounded bg-red-950/30 border border-red-900/50 text-red-300 text-xs">
            {error}
          </div>
        )}

        {step === 'details' ? (
          /* Step 1: Registration Details */
          <form onSubmit={handleSendOtp} className="space-y-3">
            <div>
              <label className="block text-[11px] font-medium text-[#d4d4d8] mb-1">
                Full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  // Only allow alphabetic letters and spaces (no numbers, symbols, etc.)
                  const cleaned = e.target.value.replace(/[^A-Za-z\s]/g, '');
                  setName(cleaned);
                }}
                pattern="^[A-Za-z\s]{2,60}$"
                title="Name must only contain alphabetic letters and spaces"
                placeholder="Your full name"
                className="w-full px-3 py-2 bg-[#08090b] border border-[#27272a] rounded-lg text-xs sm:text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#d4d4d8] mb-1">
                Work email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3 py-2 bg-[#08090b] border border-[#27272a] rounded-lg text-xs sm:text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#d4d4d8] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full px-3 py-2 pr-12 bg-[#08090b] border border-[#27272a] rounded-lg text-xs sm:text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#a1a1aa] hover:text-white transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {/* Password criteria checklist */}
              <div className="mt-1.5 p-2 bg-[#0e0f13] border border-[#24262d] rounded-lg">
                <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
                  <div className={`flex items-center gap-1 ${hasMinLength ? 'text-emerald-400' : 'text-[#71717a]'}`}>
                    <span>{hasMinLength ? '✓' : '○'}</span>
                    <span>8+ chars</span>
                  </div>
                  <div className={`flex items-center gap-1 ${hasUppercase ? 'text-emerald-400' : 'text-[#71717a]'}`}>
                    <span>{hasUppercase ? '✓' : '○'}</span>
                    <span>1 uppercase (A-Z)</span>
                  </div>
                  <div className={`flex items-center gap-1 ${hasLowercase ? 'text-emerald-400' : 'text-[#71717a]'}`}>
                    <span>{hasLowercase ? '✓' : '○'}</span>
                    <span>1 lowercase (a-z)</span>
                  </div>
                  <div className={`flex items-center gap-1 ${hasNumber ? 'text-emerald-400' : 'text-[#71717a]'}`}>
                    <span>{hasNumber ? '✓' : '○'}</span>
                    <span>1 number (0-9)</span>
                  </div>
                  <div className={`flex items-center gap-1 col-span-2 ${hasSpecial ? 'text-emerald-400' : 'text-[#71717a]'}`}>
                    <span>{hasSpecial ? '✓' : '○'}</span>
                    <span>1 special symbol (!@#$%^&*)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Separate checkboxes for Terms of Service & Privacy Policy */}
            <div className="space-y-1.5 pt-0.5">
              <label className="flex items-start gap-2 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-[#3f3f46] bg-[#08090b] text-white accent-white focus:ring-0 focus:outline-none cursor-pointer"
                />
                <span className="text-[11px] text-[#a1a1aa] leading-tight group-hover:text-[#d4d4d8] transition-colors">
                  I accept and agree to the{' '}
                  <Link
                    href="/terms"
                    target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    className="text-white underline underline-offset-2 hover:text-[#e4e4e7]"
                  >
                    Terms of Service
                  </Link>
                  .
                </span>
              </label>

              <label className="flex items-start gap-2 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  required
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-[#3f3f46] bg-[#08090b] text-white accent-white focus:ring-0 focus:outline-none cursor-pointer"
                />
                <span className="text-[11px] text-[#a1a1aa] leading-tight group-hover:text-[#d4d4d8] transition-colors">
                  I have read and acknowledge the{' '}
                  <Link
                    href="/privacy"
                    target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    className="text-white underline underline-offset-2 hover:text-[#e4e4e7]"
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
              className="w-full mt-1 py-2 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Sending verification code...' : 'Continue with Email OTP'}
            </button>
          </form>
        ) : (
          /* Step 2: Email OTP Input */
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-[#d4d4d8]">
                  6-Digit OTP Code
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setStep('details');
                    setError(null);
                    setOtpNotice(null);
                  }}
                  className="text-[11px] text-[#a1a1aa] hover:text-white transition-colors"
                >
                  Change email
                </button>
              </div>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="000000"
                className="w-full px-3.5 py-3 text-center tracking-[0.4em] font-mono text-lg bg-[#08090b] border border-[#27272a] rounded-lg text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
                autoFocus
              />
              <p className="text-[11px] text-[#71717a] mt-1.5 text-center">
                Enter the code sent to your email to verify and create your account.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Verify & Create Account'}
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                disabled={loading}
                onClick={handleResendOtp}
                className="text-xs text-[#a1a1aa] hover:text-white transition-colors underline underline-offset-4 disabled:opacity-50"
              >
                Didn't receive code? Resend OTP
              </button>
            </div>
          </form>
        )}

        <p className="mt-5 text-center text-xs text-[#a1a1aa]">
          Already have an account?{' '}
          <Link href="/login" className="text-white hover:underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
