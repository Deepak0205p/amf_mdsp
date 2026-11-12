'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowUpRight, KeyRound, Loader2, Lock, ShieldCheck } from 'lucide-react';

const inputCls =
  'w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-4 py-3 text-sm text-[#333333] placeholder:text-[#333333]/50 focus:border-[#FF5400] focus:outline-none transition-colors';

function Card({ children }: { children: React.ReactNode }) {
  return <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-8 sm:p-10 shadow-sm">{children}</div>;
}

export default function PortalLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [locked, setLocked] = useState<string | null>(null);
  const [clientNotice, setClientNotice] = useState<{ message: string; redirectTo: string } | null>(null);
  const [resetStep, setResetStep] = useState<{ tempPassword: string; next: string } | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function resolveDestination(role: string | undefined): string {
    const nextParam = new URLSearchParams(window.location.search).get('next');
    if (nextParam && nextParam.startsWith('/')) return nextParam;
    return role === 'admin' ? '/admin' : '/work';
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLocked(null);
    setClientNotice(null);
    setBusy(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, portalLogin: true }),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            user?: { role?: string };
            error?: string;
            locked?: boolean;
            clientAccount?: boolean;
            redirectTo?: string;
            message?: string;
            mustResetPassword?: boolean;
          }
        | null;

      if (!response.ok) {
        if (data?.locked) {
          setLocked(data.error || 'Your account has been locked.');
          return;
        }
        setError(data?.error || 'Unable to sign in. Please check your credentials.');
        return;
      }

      if (data?.clientAccount) {
        setClientNotice({
          message: data.message || 'Client accounts sign in at the Client Portal.',
          redirectTo: '/login',
        });
        return;
      }

      if (data?.mustResetPassword) {
        setResetStep({ tempPassword: password, next: resolveDestination(data?.user?.role) });
        return;
      }

      router.push(resolveDestination(data?.user?.role));
      router.refresh();
    } catch {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function onChangePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!resetStep) return;
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError(null);
    setBusy(true);

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: resetStep.tempPassword, newPassword }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setError(data?.error || 'Unable to update password. Please try again.');
        return;
      }

      router.push(resetStep.next);
      router.refresh();
    } catch {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const errorBlock = error && (
    <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#C92A2A]/30 bg-[#FDECEB] px-3.5 py-3">
      <AlertCircle className="w-4 h-4 text-[#C92A2A] mt-0.5 shrink-0" />
      <p className="text-xs font-medium text-[#C92A2A]">{error}</p>
    </div>
  );

  return (
    <main className="relative min-h-screen flex items-center justify-center px-5 pt-28 pb-16 bg-[#F8EEE8] text-[#333333]">
      <div className="relative w-full max-w-md">
        {locked ? (
          <Card>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C92A2A]/30 bg-[#FDECEB]">
              <Lock className="w-5 h-5 text-[#C92A2A]" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#333333]/65 mb-1 text-center">
              Restricted Access
            </p>
            <h2 className="text-2xl font-extrabold uppercase mb-3 text-center text-[#333333]">Account Locked</h2>
            <p className="text-center text-xs text-[#333333]/80 leading-relaxed mb-6">{locked}</p>
            <a
              href="mailto:amberflow2026@gmail.com?subject=Account%20locked%20-%20support%20request"
              className="two26-btn-orange w-full justify-center mb-3"
            >
              Contact Support
            </a>
            <button
              type="button"
              onClick={() => setLocked(null)}
              className="w-full text-center text-xs text-[#333333]/70 hover:text-[#333333] transition-colors cursor-pointer"
            >
              ← Back to sign in
            </button>
          </Card>
        ) : resetStep ? (
          <Card>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF5400]/30 bg-[#F9E2E1]">
              <KeyRound className="w-5 h-5 text-[#FF5400]" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#333333]/65 mb-1 text-center">
              First Sign-In Security Gate
            </p>
            <h2 className="text-2xl font-extrabold uppercase mb-2 text-center text-[#333333]">Set New Password</h2>
            <p className="text-center text-xs text-[#333333]/75 leading-relaxed mb-6">
              Your employee account was provisioned with a temporary password. Choose your permanent password to enter your workspace.
            </p>

            {errorBlock}

            <form onSubmit={onChangePassword} className="space-y-4">
              <div>
                <label htmlFor="new-password" className="block font-mono text-xs uppercase tracking-wider text-[#333333]/80 mb-2">
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="8+ chars, upper, lower, number, symbol"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="confirm-password" className="block font-mono text-xs uppercase tracking-wider text-[#333333]/80 mb-2">
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Repeat new password"
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="two26-btn-orange w-full justify-center !py-3.5 disabled:opacity-60 cursor-pointer"
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Updating…
                  </>
                ) : (
                  'Save & Enter Workspace'
                )}
              </button>
            </form>
          </Card>
        ) : (
          <Card>
            <div className="mb-7 text-center">
              <span className="two26-tag mb-3">Team &amp; Operations Portal</span>
              <h1 className="text-3xl font-extrabold uppercase text-[#333333] tracking-tight">
                Staff Sign In
              </h1>
              <p className="text-xs text-[#333333]/70 mt-2">
                Admin Control Room &amp; Employee Delivery Workbench
              </p>
            </div>

            {errorBlock}

            {clientNotice && (
              <div className="mb-5 rounded-2xl border border-[#333333]/15 bg-[#F9E2E1] p-4">
                <p className="mb-2.5 text-xs text-[#333333] font-medium leading-relaxed">{clientNotice.message}</p>
                <Link
                  href="/login"
                  className="two26-btn-orange !py-2 !px-4 text-xs inline-flex items-center gap-1.5"
                >
                  <span>Open Client Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block font-mono text-xs uppercase tracking-wider text-[#333333]/80 mb-2">
                  Studio Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@amberflow.space"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="password" className="block font-mono text-xs uppercase tracking-wider text-[#333333]/80 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="two26-btn-orange w-full justify-center !py-3.5 mt-2 disabled:opacity-60 cursor-pointer"
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Signing In…
                  </>
                ) : (
                  <>
                    <span>Sign In to Team Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials for Admin & Employee */}
            <div className="mt-6 p-3.5 rounded-2xl bg-[#F8EEE8] border border-[#333333]/12">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#333333]/70 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF5400]" />
                  Quick Demo Staff Roles
                </span>
                <Link
                  href="/login"
                  className="text-[10px] font-mono uppercase tracking-wider text-[#FF5400] font-semibold hover:underline"
                >
                  Client Portal →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@amberflow.space');
                    setPassword('Admin@2026!');
                    setError(null);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#FDF8F5] border border-[#333333]/15 text-[11px] font-mono text-[#333333] hover:border-[#FF5400] transition-colors cursor-pointer text-left"
                >
                  <span className="font-bold text-[#FF5400] block">Admin Role</span>
                  <span className="text-[10px] text-[#333333]/65">admin@amberflow.space</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('dev@amberflow.space');
                    setPassword('Employee@2026!');
                    setError(null);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#FDF8F5] border border-[#333333]/15 text-[11px] font-mono text-[#333333] hover:border-[#FF5400] transition-colors cursor-pointer text-left"
                >
                  <span className="font-bold text-[#333333] block">Employee Role</span>
                  <span className="text-[10px] text-[#333333]/65">dev@amberflow.space</span>
                </button>
              </div>
            </div>
          </Card>
        )}

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/55">
          portal.amberflow.space · RBAC Protected Session
        </p>
      </div>
    </main>
  );
}
