'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [locked, setLocked] = useState<string | null>(null);
  const [staffNotice, setStaffNotice] = useState<{ message: string; redirectTo: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLocked(null);
    setStaffNotice(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data?.locked) {
          setLocked(data.error || 'Your account has been locked.');
          return;
        }
        throw new Error(data.error || 'Invalid email or password');
      }

      // Staff accounts are pointed to the team portal (no main-site session).
      if (data?.staff) {
        setStaffNotice({
          redirectTo: data.redirectTo,
          message: data.message || 'Staff accounts sign in at the Amber Flow team portal.',
        });
        return;
      }

      await refreshUser();
      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (locked) {
    return (
      <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-24 pb-12 bg-[#09090b]">
        <div className="w-full max-w-md bg-[#141519] border border-[#24262d] rounded-xl p-6 sm:p-7 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full border border-red-900/60 bg-red-950/30 flex items-center justify-center">
            <Lock className="h-5 w-5 text-red-400" />
          </div>
          <h1 className="text-lg font-semibold text-white tracking-tight mb-2">Account locked</h1>
          <p className="text-xs text-[#a1a1aa] leading-relaxed mb-6">{locked}</p>
          <a
            href="mailto:amberflow2026@gmail.com?subject=Account%20locked%20-%20support%20request"
            className="block w-full py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] transition-colors mb-3"
          >
            Contact support
          </a>
          <button
            type="button"
            onClick={() => setLocked(null)}
            className="text-xs text-[#a1a1aa] hover:text-white transition-colors"
          >
            ← Back to sign in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-24 pb-12 bg-[#09090b]">
      <div className="w-full max-w-md bg-[#141519] border border-[#24262d] rounded-xl p-6 sm:p-7 shadow-none">
        {/* Simple Brand Header */}
        <div className="mb-5 text-center">
          <Link href="/" className="text-xs font-bold tracking-[0.2em] uppercase text-white inline-block mb-2">
            AMBER FLOW
          </Link>
          <h1 className="text-lg font-semibold text-white tracking-tight">
            Log in to your account
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-1">
            Welcome back. Please enter your details.
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-5 p-3 rounded bg-red-950/30 border border-red-900/50 text-red-300 text-xs">
            {error}
          </div>
        )}

        {/* Staff redirect notice (admin/employee accounts) */}
        {staffNotice && (
          <div className="mb-5 p-3.5 rounded-lg bg-[#0d0e12] border border-[#3f3f46] text-xs text-[#d4d4d8]">
            <p className="mb-2.5">{staffNotice.message}</p>
            <a
              href={staffNotice.redirectTo}
              className="inline-block px-3 py-1.5 rounded bg-white text-black text-[11px] font-medium hover:bg-[#e4e4e7] transition-colors"
            >
              Open team portal →
            </a>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#d4d4d8] mb-1.5 text-left">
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
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-[11px] text-[#a1a1aa] hover:text-white transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 pr-12 bg-[#08090b] border border-[#27272a] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#a1a1aa] hover:text-white transition-colors"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white text-black text-xs font-medium hover:bg-[#e4e4e7] active:bg-[#d4d4d8] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#a1a1aa]">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-white hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
