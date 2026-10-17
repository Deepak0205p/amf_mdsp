'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileSignature,
  FolderGit2,
  Gauge,
  PackageCheck,
  Rocket,
  Terminal,
  Wallet,
} from 'lucide-react';
import type { Contract, Milestone, Project } from '@amberflow/core/projects/types';
import { daysUntil, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { StatStrip, type Metric } from '@/components/dashboard/StatStrip';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { ContractCenter } from '@/components/dashboard/ContractCenter';
import { ActivityFeed, type ActivityItem } from '@/components/dashboard/ActivityFeed';
import { SupportPanel } from '@/components/dashboard/SupportPanel';
import { SignatureModal } from '@/components/dashboard/SignatureModal';
import { NewProjectModal } from '@/components/dashboard/NewProjectModal';
import { Panel, Pill } from '@/components/dashboard/ui';

const POLL_INTERVAL_MS = 20000;

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [fetching, setFetching] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [signTarget, setSignTarget] = useState<{ project: Project; contract: Contract } | null>(null);
  const [showNewProject, setShowNewProject] = useState(false);
  const [busy, setBusy] = useState(false);

  const isAdmin = user?.role === 'admin';

  /* ---------------- data loading ---------------- */

  const load = useCallback(async (background = false) => {
    if (background) setRefreshing(true);
    try {
      const res = await fetch('/api/projects', { cache: 'no-store' });
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load dashboard.');

      setProjects(Array.isArray(data.projects) ? data.projects : []);
      setActivity(Array.isArray(data.activity) ? data.activity : []);
      setError(null);
      setLastSyncedAt(new Date());
    } catch (err: any) {
      setError(err?.message || 'Failed to load dashboard data.');
    } finally {
      setFetching(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  // Live refresh — keeps progress, contracts and the work log current.
  useEffect(() => {
    if (!user) return;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      load(true);
    }, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [user, load]);

  /* ---------------- actions ---------------- */

  const handleSigned = useCallback((updated: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setActivity((prev) => [
      ...(updated.activity?.slice(0, 2).map((a) => ({ ...a, projectTitle: updated.title, projectId: updated.id })) || []),
      ...prev,
    ]);
  }, []);

  const handleModalClose = useCallback(() => {
    setSignTarget(null);
    load(true);
  }, [load]);

  const handleMilestoneToggle = useCallback(
    async (project: Project, milestone: Milestone) => {
      setBusy(true);
      try {
        const nextStatus = milestone.status === 'completed' ? 'in_progress' : 'completed';
        const res = await fetch(`/api/projects/${project.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'updateMilestone',
            milestoneId: milestone.id,
            status: nextStatus,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Update failed.');
        setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
        setActivity((prev) => [
          ...(data.project.activity?.slice(0, 1).map((a: ActivityItem) => ({
            ...a,
            projectTitle: data.project.title,
            projectId: data.project.id,
          })) || []),
          ...prev,
        ]);
      } catch (err: any) {
        setError(err?.message || 'Could not update milestone.');
      } finally {
        setBusy(false);
      }
    },
    []
  );

  const handleProjectCreated = useCallback((project: Project) => {
    setShowNewProject(false);
    setProjects((prev) => [project, ...prev]);
    setExpandedId(project.id);
    setLastSyncedAt(new Date());
  }, []);

  /* ---------------- derived metrics ---------------- */

  const metrics: Metric[] = useMemo(() => {
    const active = projects.filter((p) => p.status !== 'launched' && p.status !== 'paused');
    const avgProgress = active.length
      ? Math.round(active.reduce((sum, p) => sum + p.progress, 0) / active.length)
      : 0;
    const awaiting = projects.reduce(
      (sum, p) => sum + p.contracts.filter((c) => c.status === 'awaiting_signature').length,
      0
    );
    const shipped = projects.reduce(
      (sum, p) => sum + p.deliverables.filter((d) => d.status === 'shipped').length,
      0
    );
    const milestonesDone = projects.reduce(
      (sum, p) => sum + p.milestones.filter((m) => m.status === 'completed').length,
      0
    );
    const milestonesTotal = projects.reduce((sum, p) => sum + p.milestones.length, 0);

    const dueDates = projects
      .flatMap((p) => p.milestones)
      .filter((m) => m.status !== 'completed' && m.dueDate)
      .map((m) => daysUntil(m.dueDate))
      .filter((d): d is number => d !== null)
      .sort((a, b) => a - b);
    const nextDue = dueDates.length ? dueDates[0] : null;

    const outstanding = projects.reduce(
      (sum, p) => sum + p.invoices.filter((i) => i.status !== 'paid').reduce((s, i) => s + i.amount, 0),
      0
    );
    const currency = projects.find((p) => p.invoices.some((i) => i.status !== 'paid'))?.currency || 'INR';

    const latest = activity[0];

    return [
      {
        label: 'Active engagements',
        value: String(active.length),
        sub: `${projects.length} total workspace${projects.length === 1 ? '' : 's'}`,
        icon: FolderGit2,
        tone: 'blue',
      },
      {
        label: 'Overall progress',
        value: `${avgProgress}%`,
        sub: active[0] ? `Leading: ${active[0].title.slice(0, 26)}` : 'No active project',
        icon: Gauge,
        tone: 'emerald',
      },
      {
        label: 'Contracts to sign',
        value: String(awaiting),
        sub: awaiting > 0 ? 'Action required from you' : 'Everything countersigned',
        icon: FileSignature,
        tone: awaiting > 0 ? 'amber' : 'emerald',
      },
      {
        label: 'Outstanding due',
        value: formatMoney(outstanding, currency),
        sub: outstanding > 0 ? 'Unpaid invoices' : 'Account settled',
        icon: Wallet,
        tone: outstanding > 0 ? 'amber' : 'emerald',
      },
      {
        label: 'Deliverables shipped',
        value: String(shipped),
        sub: 'Shared in your workspace',
        icon: PackageCheck,
        tone: 'violet',
      },
      {
        label: 'Milestones cleared',
        value: `${milestonesDone}/${milestonesTotal}`,
        sub: 'Across all engagements',
        icon: CheckCircle2,
        tone: 'zinc',
      },
      {
        label: 'Next deadline',
        value: nextDue === null ? '—' : nextDue >= 0 ? `${nextDue}d` : `${Math.abs(nextDue)}d late`,
        sub: nextDue !== null && nextDue < 0 ? 'Overdue — ping your lead' : 'Countdown to next milestone',
        icon: CalendarClock,
        tone: nextDue !== null && nextDue < 0 ? 'red' : 'blue',
      },
      {
        label: 'Latest update',
        value: latest ? timeAgo(latest.at) : '—',
        sub: latest ? latest.title.slice(0, 30) : 'Waiting for the team',
        icon: Rocket,
        tone: 'emerald',
      },
    ];
  }, [projects, activity]);

  /* ---------------- guards ---------------- */

  if (loading || !user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#08090b]">
        <div className="flex items-center gap-3 font-mono text-sm text-[#a1a1aa]">
          <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          <span>INITIALIZING SECURE SESSION...</span>
        </div>
      </div>
    );
  }

  /* ---------------- render ---------------- */

  return (
    <div className="pt-20 pb-14 relative bg-[#08090b] overflow-hidden min-h-[90vh]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <DashboardHeader
          user={user}
          isAdmin={isAdmin}
          refreshing={refreshing}
          lastSyncedAt={lastSyncedAt}
          onNewProject={() => setShowNewProject(true)}
          onLogout={logout}
        />

        {error && (
          <div className="rounded-xl border border-red-800/60 bg-red-950/50 px-4 py-3 text-red-300 text-[13px] flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              onClick={() => load()}
              className="font-mono text-[10px] uppercase tracking-wider underline underline-offset-4 shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {fetching ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#24262d] bg-[#141519] h-[124px] animate-pulse"
                style={{ animationDelay: `${index * 80}ms` }}
              />
            ))}
          </div>
        ) : (
          <StatStrip metrics={metrics} />
        )}

        {/* Projects + contracts */}
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">Project workspaces</h2>
                <p className="font-mono text-[11px] text-[#71717a]">
                  Live progress, milestones, deliverables and billing
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525b]">
                auto-refresh {POLL_INTERVAL_MS / 1000}s
              </span>
            </div>

            {fetching ? (
              <div className="space-y-5">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#24262d] bg-[#141519] h-[228px] animate-pulse"
                    style={{ animationDelay: `${index * 100}ms` }}
                  />
                ))}
              </div>
            ) : projects.length === 0 ? (
              <Panel className="text-center py-12">
                <FolderGit2 className="w-8 h-8 mx-auto text-[#3f3f46] mb-3" />
                <h3 className="text-base font-semibold text-white">No projects yet</h3>
                <p className="text-[13px] text-[#71717a] mt-1.5 max-w-md mx-auto leading-relaxed">
                  Once an engagement kicks off, this workspace fills with milestones, deliverables, invoices and
                  contracts ready to sign.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/start-project"
                    className="py-2.5 px-5 rounded-lg bg-white text-black font-semibold text-[11px] uppercase tracking-[0.14em] hover:bg-neutral-200 transition-all inline-flex items-center gap-2"
                  >
                    Submit a scope <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {isAdmin && (
                    <button
                      onClick={() => setShowNewProject(true)}
                      className="py-2.5 px-5 rounded-lg bg-[#08090b] border border-[#24262d] text-[#a1a1aa] hover:text-white hover:border-white/30 font-mono text-[11px] uppercase tracking-wider transition-all"
                    >
                      Create project (admin)
                    </button>
                  )}
                </div>
              </Panel>
            ) : (
              projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  expanded={expandedId === project.id}
                  isAdmin={isAdmin}
                  busy={busy}
                  onToggle={() => setExpandedId((prev) => (prev === project.id ? null : project.id))}
                  onSign={(contract) => setSignTarget({ project, contract })}
                  onMilestoneToggle={(milestone) => handleMilestoneToggle(project, milestone)}
                />
              ))
            )}
          </div>

          <div className="space-y-6">
            <ContractCenter projects={projects} onSign={(project, contract) => setSignTarget({ project, contract })} />
          </div>
        </div>

        {/* Work log + portal guide */}
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <ActivityFeed
              events={activity}
              emptyHint="Activity from your engagements will stream here."
            />
          </div>

          <div className="space-y-6">
            <SupportPanel />

            <Panel>
              <div className="flex items-center gap-3 border-b border-[#24262d] pb-4">
                <span className="w-9 h-9 rounded-lg bg-[#08090b] border border-[#24262d] flex items-center justify-center text-white">
                  <Terminal className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-[13px] font-bold text-white uppercase tracking-wider">Your portal</h3>
                  <p className="text-[11px] font-mono text-[#71717a]">Everything in one workspace</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {[
                  'Sign agreements electronically and download signed copies',
                  'Watch delivery progress update live, milestone by milestone',
                  'Open staging builds and repos the moment they ship',
                  'Grab deliverables: designs, reports, builds and assets',
                  'Track invoices, due dates and outstanding balance',
                  'Message your delivery lead directly from the portal',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#a1a1aa] leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Pill tone="emerald">encrypted session</Pill>
                <Pill tone="zinc">role: {user.role}</Pill>
              </div>
            </Panel>
          </div>
        </div>

        <p className="pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#3f3f46] text-center">
          Amber Flow client portal · signed session · {user.email}
        </p>
      </div>

      {signTarget && (
        <SignatureModal
          key={signTarget.contract.id}
          project={signTarget.project}
          contract={signTarget.contract}
          onClose={handleModalClose}
          onSigned={handleSigned}
        />
      )}

      {showNewProject && isAdmin && (
        <NewProjectModal onClose={() => setShowNewProject(false)} onCreated={handleProjectCreated} />
      )}
    </div>
  );
}
