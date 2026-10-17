'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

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
    if (!/[0-9]/.test(newPassword)) {
      setError('Password must contain at least one number');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to reset password');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-24 pb-12 bg-[#09090b]">
      <div className="w-full max-w-md bg-[#141519] border border-[#24262d] rounded-xl p-6 sm:p-7 shadow-none">
        {/* Header */}
        <div className="mb-5 text-center">
          <Link href="/" className="text-xs font-bold tracking-[0.2em] uppercase text-white inline-block mb-2">
            AMBER FLOW
          </Link>
          <h1 className="text-lg font-semibold text-white tracking-tight">
            Reset your password
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-1">
            Enter your work email and set a new secure password.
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

        {/* Reset form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
              className="w-full px-3.5 py-2.5 bg-[#08090b] border border-[#27272a] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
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
              placeholder="Min. 8 characters"
              className="w-full px-3.5 py-2.5 pr-12 bg-[#08090b] border border-[#27272a] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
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
              className="w-full px-3.5 py-2.5 bg-[#08090b] border border-[#27272a] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Updating password...' : 'Update password'}
          </button>
        </form>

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
