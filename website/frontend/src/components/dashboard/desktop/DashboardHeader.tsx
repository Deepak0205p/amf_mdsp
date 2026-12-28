'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, FolderPlus, LogOut, Radio, Shield } from 'lucide-react';
import type { AuthUser } from '@/context/AuthContext';

export interface DashboardHeaderProps {
  user: AuthUser;
  isAdmin: boolean;
  refreshing: boolean;
  lastSyncedAt: Date | null;
  onNewProject: () => void;
  onLogout: () => void;
}

export function DesktopDashboardHeader({
  user,
  isAdmin,
  refreshing,
  lastSyncedAt,
  onNewProject,
  onLogout,
}: DashboardHeaderProps) {
  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '2026';

  return (
    <motion.header
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="p-8 bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#1A7F4B]/30 text-[#1A7F4B] font-mono text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F4B] animate-pulse" />
              Verified Secure Session
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0E3DA] border border-[#171717]/[0.12] text-[#333333] font-mono text-xs uppercase tracking-wider">
              <Radio className={`w-3 h-3 ${refreshing ? 'text-[#C83E00] animate-pulse' : 'text-[#5C524B]'}`} />
              {refreshing ? 'Syncing…' : 'Live Client Portal'}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight uppercase text-[#333333]">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-[#333333]/75 mt-1 font-mono">
            Account: {user.email} • Role: <span className="uppercase text-[#C83E00] font-bold">{user.role}</span> • Member
            since {joinDate}
          </p>
          <p className="text-sm text-[#333333]/75 mt-2 max-w-2xl leading-relaxed">
            Your Amber Flow client workspace: review proposals, complete project onboarding, e-sign agreements with SHA-256 verification, and track live milestone delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isAdmin && (
            <>
              <Link
                href="/admin"
                className="py-2.5 px-4 rounded-full bg-[#F0E3DA] border border-[#FF5400]/40 text-[#C83E00] hover:bg-[#FF5400] hover:text-[#171717] font-mono text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Control Room</span>
              </Link>
              <button
                onClick={onNewProject}
                className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] hover:border-[#333333] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <FolderPlus className="w-3.5 h-3.5" />
                <span>New Project</span>
              </button>
            </>
          )}
          <Link
            href="/start-project"
            className="two26-btn-orange !py-2.5 !px-5 text-xs flex items-center gap-2"
          >
            <span>Submit New Scope</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={onLogout}
            className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333]/80 hover:text-[#C92A2A] hover:border-[#C92A2A]/40 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {lastSyncedAt && (
        <p className="mt-5 pt-4 border-t border-[#171717]/[0.12] font-mono text-xs uppercase tracking-[0.18em] text-[#333333]/55">
          Last synced {lastSyncedAt.toLocaleTimeString()}
        </p>
      )}
    </motion.header>
  );
}
