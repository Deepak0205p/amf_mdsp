'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, FolderPlus, LogOut, Radio } from 'lucide-react';
import type { AuthUser } from '@/context/AuthContext';

interface DashboardHeaderProps {
  user: AuthUser;
  isAdmin: boolean;
  refreshing: boolean;
  lastSyncedAt: Date | null;
  onNewProject: () => void;
  onLogout: () => void;
}

export function DashboardHeader({
  user,
  isAdmin,
  refreshing,
  lastSyncedAt,
  onNewProject,
  onLogout,
}: DashboardHeaderProps) {
  const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="spotlight-card specular-border-t p-6 sm:p-8 bg-[#141519] border border-[#24262d] rounded-xl"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 font-mono text-[10px] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Verified secure session
            </span>
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#a1a1aa] font-mono text-[10px] uppercase tracking-wider">
              <Radio className={`w-3 h-3 ${refreshing ? 'text-emerald-400 animate-pulse' : 'text-[#52525b]'}`} />
              {refreshing ? 'Syncing…' : 'Live portal'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-[#fafafa]">
            Welcome, {user.name}
          </h1>
          <p className="text-xs sm:text-sm text-[#a1a1aa] mt-1 font-mono">
            Account ID: {user.id} • Role: <span className="uppercase text-white font-bold">{user.role}</span> • Member
            since {joinDate}
          </p>
          <p className="text-xs text-[#71717a] mt-2 max-w-xl leading-relaxed">
            Your client workspace: track delivery in real time, review deliverables, sign contracts and download signed
            copies — all from one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <button
              onClick={onNewProject}
              className="py-2.5 px-4 rounded-lg bg-[#08090b] border border-white/25 text-white hover:bg-white/10 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span>New Project</span>
            </button>
          )}
          <Link
            href="/start-project"
            className="py-2.5 px-5 rounded-lg bg-white text-black font-semibold text-xs uppercase tracking-[0.15em] hover:bg-neutral-200 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Submit Scope</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={onLogout}
            className="py-2.5 px-4 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-red-500/40 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {lastSyncedAt && (
        <p className="mt-5 pt-4 border-t border-[#24262d] font-mono text-[10px] uppercase tracking-[0.18em] text-[#52525b]">
          Last synced {lastSyncedAt.toLocaleTimeString()}
        </p>
      )}
    </motion.header>
  );
}
