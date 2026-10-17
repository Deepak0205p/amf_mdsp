'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, KeyRound, Loader2, Lock } from 'lucide-react';

const inputCls =
  'w-full bg-[#08090b] border border-[#24262d] rounded-lg px-3.5 py-3 text-sm text-[#fafafa] placeholder:text-[#52525b] focus:border-[#52525b] focus:outline-none transition-colors';

function Card({ children }: { children: React.ReactNode }) {
  return <div className="bg-[#0d0e12] border border-[#24262d] rounded-2xl p-7">{children}</div>;
}

export default function PortalLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [locked, setLocked] = useState<string | null>(null);
  const [clientNotice, setClientNotice] = useState<{ message: string; redirectTo: string } | null>(
    null
  );
  const [resetStep, setResetStep] = useState<{ tempPassword: string; next: string } | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function resolveDestination(role: string | undefined): string {
    const nextParam = new URLSearchParams(window.location.search).get('next');
    // Only same-origin relative paths are honoured (no open redirects).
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
        body: JSON.stringify({ email, password }),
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

      // Client accounts belong on the main site.
      if (data?.clientAccount) {
        setClientNotice({
          message: data.message || 'Client accounts sign in on amberflow.space.',
          redirectTo: data.redirectTo || 'https://amberflow.space/login',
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
    <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-[#ef4444]/30 bg-[#ef4444]/10 px-3.5 py-3">
      <AlertCircle className="w-4 h-4 text-[#ef4444] mt-0.5 shrink-0" />
      <p className="text-sm text-[#fca5a5]">{error}</p>
    </div>
  );

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-16">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px circle at 50% 0%, rgba(250, 250, 250, 0.04), transparent 60%)',
        }}
        aria-hidden
      />

      <div className="relative w-full max-w-[400px]">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-xl bg-[#fafafa] text-[#09090b] flex items-center justify-center font-mono text-sm font-semibold">
            AF
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717a]">
              Amber Flow Studio
            </p>
            <h1 className="text-lg font-medium text-[#fafafa]">Team Portal</h1>
          </div>
        </div>

        {locked ? (
          <Card>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#ef4444]/40 bg-[#ef4444]/10">
              <Lock className="w-5 h-5 text-[#ef4444]" />
            </div>
            <p className="metadata-label mb-1 text-center">Restricted Access</p>
            <h2 className="heading-3 mb-3 text-center">Account locked</h2>
            <p className="text-center text-sm text-[#a1a1aa] leading-relaxed mb-6">{locked}</p>
            <a
              href="mailto:amberflow2026@gmail.com?subject=Account%20locked%20-%20support%20request"
              className="block w-full text-center bg-[#fafafa] text-[#09090b] text-sm font-medium rounded-lg py-3 hover:bg-[#e4e4e7] transition-colors mb-3"
            >
              Contact support
            </a>
            <button
              type="button"
              onClick={() => setLocked(null)}
              className="w-full text-center text-xs text-[#71717a] hover:text-[#fafafa] transition-colors"
            >
              ← Back to sign in
            </button>
          </Card>
        ) : resetStep ? (
          <Card>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#24262d] bg-[#08090b]">
              <KeyRound className="w-5 h-5 text-[#fafafa]" />
            </div>
            <p className="metadata-label mb-1 text-center">First sign-in</p>
            <h2 className="heading-3 mb-3 text-center">Set a new password</h2>
            <p className="text-center text-xs text-[#71717a] leading-relaxed mb-6">
              Your account was created with a temporary password. Choose your own password to
              continue.
            </p>

            {errorBlock}

            <form onSubmit={onChangePassword} className="space-y-4">
              <div>
                <label htmlFor="new-password" className="block metadata-sublabel mb-2">
                  New password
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
                <label htmlFor="confirm-password" className="block metadata-sublabel mb-2">
                  Confirm password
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
                className="w-full flex items-center justify-center gap-2 bg-[#fafafa] text-[#09090b] text-sm font-medium rounded-lg py-3 hover:bg-[#e4e4e7] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Updating…
                  </>
                ) : (
                  'Save & continue'
                )}
              </button>
            </form>
          </Card>
        ) : (
          <Card>
            <p className="metadata-label mb-1">Restricted Access</p>
            <h2 className="heading-3 mb-6">Sign in</h2>

            {errorBlock}

            {clientNotice && (
              <div className="mb-5 rounded-lg border border-[#3f3f46] bg-[#08090b] px-3.5 py-3">
                <p className="mb-2.5 text-xs text-[#d4d4d8] leading-relaxed">{clientNotice.message}</p>
                <a
                  href={clientNotice.redirectTo}
                  className="inline-block rounded bg-[#fafafa] px-3 py-1.5 text-[11px] font-medium text-[#09090b] hover:bg-[#e4e4e7] transition-colors"
                >
                  Go to amberflow.space →
                </a>
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block metadata-sublabel mb-2">
                  Work email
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
                <label htmlFor="password" className="block metadata-sublabel mb-2">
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
                className="w-full flex items-center justify-center gap-2 bg-[#fafafa] text-[#09090b] text-sm font-medium rounded-lg py-3 hover:bg-[#e4e4e7] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Signing in…
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-[#52525b]">
              Admin &amp; employee accounts only. Client access lives on{' '}
              <a
                href="https://amberflow.space/login"
                className="text-[#a1a1aa] underline underline-offset-2 hover:text-[#fafafa]"
              >
                amberflow.space
              </a>
              .
            </p>
          </Card>
        )}

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#3f3f46]">
          portal.amberflow.space · secure session
        </p>
      </div>
    </main>
  );
}
