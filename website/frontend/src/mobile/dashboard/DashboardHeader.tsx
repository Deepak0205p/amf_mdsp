'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, FolderPlus, LogOut, Radio, Shield } from 'lucide-react';
import type { DashboardHeaderProps } from '@/desktop/dashboard/DashboardHeader';

export function MobileDashboardHeader({
  user,
  isAdmin,
  refreshing,
  lastSyncedAt,
  onNewProject,
  onLogout,
}: DashboardHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="p-4 bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-2xl shadow-sm space-y-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E6F4EC] border border-[#1A7F4B]/30 text-[#1A7F4B] font-mono text-xs font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F4B] animate-pulse" />
            Verified
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0E3DA] border border-[#171717]/[0.12] text-[#333333] font-mono text-xs uppercase tracking-wider">
            <Radio className={`w-2.5 h-2.5 ${refreshing ? 'text-[#C83E00] animate-pulse' : 'text-[#5C524B]'}`} />
            {refreshing ? 'Syncing…' : 'Live'}
          </span>
        </div>
        <button
          onClick={onLogout}
          aria-label="Logout"
          className="p-2 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333]/80 active:text-[#C92A2A] active:border-[#C92A2A]/40 transition-colors shrink-0 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight uppercase text-[#333333] leading-tight">
          Welcome, {user.name}
        </h1>
        <p className="text-xs text-[#333333]/70 mt-1 font-mono truncate">
          {user.email} • <span className="uppercase text-[#C83E00] font-bold">{user.role}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <Link
          href="/start-project"
          className="two26-btn-orange w-full !py-2.5 text-xs flex items-center justify-center gap-2"
        >
          <span>Submit New Scope</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {isAdmin && (
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/admin"
              className="py-2.5 px-3 rounded-full bg-[#F0E3DA] border border-[#FF5400]/40 text-[#C83E00] font-mono text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Admin</span>
            </Link>
            <button
              onClick={onNewProject}
              className="py-2.5 px-3 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">New Project</span>
            </button>
          </div>
        )}
      </div>

      {lastSyncedAt && (
        <p className="pt-2.5 border-t border-[#171717]/[0.12] font-mono text-xs uppercase tracking-[0.16em] text-[#333333]/55">
          Last synced {lastSyncedAt.toLocaleTimeString()}
        </p>
      )}
    </motion.header>
  );
}
