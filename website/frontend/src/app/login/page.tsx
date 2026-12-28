'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Lock, ArrowUpRight, ShieldCheck } from 'lucide-react';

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

      if (data?.staff) {
        setStaffNotice({
          redirectTo: '/portal/login',
          message: data.message || 'Staff accounts sign in at the Amber Flow Team Portal.',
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
      <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-24 pb-12 bg-[#F8EEE8]">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full border border-red-200 bg-red-100 flex items-center justify-center">
            <Lock className="h-5 w-5 text-red-600" />
          </div>
          <h1 className="text-xl font-bold uppercase text-[#333333] tracking-tight mb-2">Account Locked</h1>
          <p className="text-xs text-[#333333]/80 leading-relaxed mb-6">{locked}</p>
          <a
            href="mailto:hello@amberflow.space?subject=Account%20locked%20-%20support%20request"
            className="two26-btn-orange w-full justify-center mb-3"
          >
            Contact Support
          </a>
          <button
            type="button"
            onClick={() => setLocked(null)}
            className="text-xs text-[#333333]/70 hover:text-[#333333] transition-colors"
          >
            ← Back to sign in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full min-h-screen flex items-center justify-center px-4 pt-28 pb-16 bg-[#F8EEE8] text-[#333333]">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-8 sm:p-10 shadow-sm">
        <div className="mb-7 text-center">
          <span className="two26-tag mb-3">Client Portal</span>
          <h1 className="text-3xl font-extrabold uppercase text-[#333333] tracking-tight">
            Sign In
          </h1>
          <p className="text-xs text-[#333333]/70 mt-2 font-normal">
            Access your active projects, proposals, onboarding, contracts, and invoices.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        {staffNotice && (
          <div className="mb-6 p-4 rounded-2xl bg-[#F0E3DA] border border-[#171717]/[0.12] text-xs text-[#333333]">
            <p className="mb-3 font-medium">{staffNotice.message}</p>
            <Link
              href="/portal/login"
              className="two26-btn-orange !py-2 !px-4 text-xs inline-flex items-center gap-1.5"
            >
              <span>Open Team Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 mb-2 text-left">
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
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono uppercase tracking-wider text-[#333333]/80 text-left">
                Password
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs font-mono uppercase tracking-wider text-[#333333]/65 hover:text-[#333333]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
                <Link
                  href="/forgot-password"
                  className="text-xs font-mono uppercase tracking-wider text-[#C83E00] hover:underline"
                >
                  Forgot?
                </Link>
              </div>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl text-sm text-[#333333] placeholder-[#333333]/50 focus:outline-none focus:border-[#FF5400] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="two26-btn-orange w-full justify-center !py-3.5 mt-2 shadow-sm disabled:opacity-50"
          >
            <span>{loading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Access Bar */}
        <div className="mt-6 p-3.5 rounded-2xl bg-[#F8EEE8] border border-[#171717]/[0.12]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#333333]/70 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C83E00]" />
              Quick Demo Credentials
            </span>
            <Link
              href="/portal/login"
              className="text-xs font-mono uppercase tracking-wider text-[#C83E00] font-semibold hover:underline"
            >
              Staff / Admin Portal →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setEmail('client@acme.io');
                setPassword('Client@2026!');
                setError(null);
                setStaffNotice(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#171717]/[0.12] text-xs font-mono text-[#333333] hover:border-[#FF5400] transition-colors cursor-pointer"
            >
              Fill Client (client@acme.io)
            </button>
            <Link
              href="/signup"
              className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#171717]/[0.12] text-xs font-mono text-[#333333] hover:border-[#FF5400] transition-colors"
            >
              Create New Account
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#171717]/[0.12] text-center text-xs text-[#333333]/70">
          <span>Don&apos;t have a project yet? </span>
          <Link href="/start-project" className="font-bold text-[#C83E00] hover:underline uppercase font-mono tracking-wider">
            Start Here →
          </Link>
        </div>
      </div>
    </div>
  );
}
