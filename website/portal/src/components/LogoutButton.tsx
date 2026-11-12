'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export function LogoutButton({ redirectTo = '/portal/login' }: { redirectTo?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onLogout() {
    setBusy(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push(redirectTo);
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={onLogout}
      disabled={busy}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#333333]/20 bg-[#F8EEE8] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#333333] hover:border-[#C92A2A] hover:text-[#C92A2A] disabled:opacity-60 transition-colors cursor-pointer"
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>{busy ? 'Signing out…' : 'Sign Out'}</span>
    </button>
  );
}
