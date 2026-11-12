'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  ArrowRight,
  Bell,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileSignature,
  FileText,
  FolderGit2,
  Gauge,
  PackageCheck,
  Receipt,
  Rocket,
  Sparkles,
  Wallet,
  XCircle,
} from 'lucide-react';
import type {
  AppNotification,
  Contract,
  GeneratedDocument,
  Milestone,
  OnboardingData,
  Project,
  Proposal,
} from '@amberflow/core/projects/types';
import { daysUntil, formatDate, formatMoney, timeAgo } from '@amberflow/core/projects/types';
import { downloadInvoiceStatement } from '@amberflow/core/projects/signedCopy';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { StatStrip, type Metric } from '@/components/dashboard/StatStrip';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { ContractCenter } from '@/components/dashboard/ContractCenter';
import { ActivityFeed, type ActivityItem } from '@/components/dashboard/ActivityFeed';
import { SupportPanel } from '@/components/dashboard/SupportPanel';
import { SignatureModal } from '@/components/dashboard/SignatureModal';
import { NewProjectModal } from '@/components/dashboard/NewProjectModal';
import { Panel, Pill, SectionHeading } from '@/components/dashboard/ui';

const POLL_INTERVAL_MS = 20000;

type ClientTab = 'overview' | 'proposals' | 'onboarding' | 'invoices' | 'notifications';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<ClientTab>('overview');
  const [projects, setProjects] = useState<Project[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [documents, setDocuments] = useState<GeneratedDocument[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [fetching, setFetching] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [signTarget, setSignTarget] = useState<{ project: Project; contract: Contract } | null>(null);
  const [showNewProject, setShowNewProject] = useState(false);
  const [busy, setBusy] = useState(false);

  // Onboarding form state
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [onboardingForm, setOnboardingForm] = useState<OnboardingData>({
    legalName: '',
    taxId: '',
    billingAddress: '',
    signatoryName: '',
    signatoryTitle: '',
    brandGuidelinesUrl: '',
    domainRegistrarInfo: '',
    repoOrgHandle: '',
    commsSlackEmail: '',
    targetLaunchWindow: '',
  });
  const [previewDoc, setPreviewDoc] = useState<GeneratedDocument | null>(null);

  const isAdmin = user?.role === 'admin';

  const load = useCallback(async (background = false) => {
    if (background) setRefreshing(true);
    try {
      const [projRes, propRes, docRes, notifRes] = await Promise.all([
        fetch('/api/projects', { cache: 'no-store' }),
        fetch('/api/proposals', { cache: 'no-store' }),
        fetch('/api/documents', { cache: 'no-store' }),
        fetch('/api/notifications', { cache: 'no-store' }),
      ]);

      if (projRes.status === 401) {
        router.push('/login');
        return;
      }

      const projData = await projRes.json();
      if (!projRes.ok) throw new Error(projData.error || 'Failed to load dashboard.');

      const loadedProjects: Project[] = Array.isArray(projData.projects) ? projData.projects : [];
      setProjects(loadedProjects);
      setActivity(Array.isArray(projData.activity) ? projData.activity : []);

      if (propRes.ok) {
        const propData = await propRes.json();
        setProposals(Array.isArray(propData.proposals) ? propData.proposals : []);
      }
      if (docRes.ok) {
        const docData = await docRes.json();
        setDocuments(Array.isArray(docData.documents) ? docData.documents : []);
      }
      if (notifRes.ok) {
        const notifData = await notifRes.json();
        setNotifications(Array.isArray(notifData.notifications) ? notifData.notifications : []);
      }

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

  useEffect(() => {
    if (!selectedProjectId && projects.length > 0) {
      const first = projects[0];
      setSelectedProjectId(first.id);
      if (first.onboarding) {
        setOnboardingForm({
          legalName: first.onboarding.legalName || '',
          taxId: first.onboarding.taxId || '',
          billingAddress: first.onboarding.billingAddress || '',
          signatoryName: first.onboarding.signatoryName || '',
          signatoryTitle: first.onboarding.signatoryTitle || '',
          brandGuidelinesUrl: first.onboarding.brandGuidelinesUrl || '',
          domainRegistrarInfo: first.onboarding.domainRegistrarInfo || '',
          repoOrgHandle: first.onboarding.repoOrgHandle || '',
          commsSlackEmail: first.onboarding.commsSlackEmail || '',
          targetLaunchWindow: first.onboarding.targetLaunchWindow || '',
        });
      }
    }
  }, [projects, selectedProjectId]);

  useEffect(() => {
    if (!user) return;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      load(true);
    }, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [user, load]);

  const handleSelectOnboardingProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const found = projects.find((p) => p.id === projectId);
    if (found?.onboarding) {
      setOnboardingForm({
        legalName: found.onboarding.legalName || '',
        taxId: found.onboarding.taxId || '',
        billingAddress: found.onboarding.billingAddress || '',
        signatoryName: found.onboarding.signatoryName || '',
        signatoryTitle: found.onboarding.signatoryTitle || '',
        brandGuidelinesUrl: found.onboarding.brandGuidelinesUrl || '',
        domainRegistrarInfo: found.onboarding.domainRegistrarInfo || '',
        repoOrgHandle: found.onboarding.repoOrgHandle || '',
        commsSlackEmail: found.onboarding.commsSlackEmail || '',
        targetLaunchWindow: found.onboarding.targetLaunchWindow || '',
      });
    } else if (found) {
      setOnboardingForm({
        legalName: found.clientName,
        taxId: '',
        billingAddress: '',
        signatoryName: found.clientName,
        signatoryTitle: 'Founder / Director',
        brandGuidelinesUrl: '',
        domainRegistrarInfo: '',
        repoOrgHandle: '',
        commsSlackEmail: found.clientEmail,
        targetLaunchWindow: found.targetDate || 'Q4 2026',
      });
    }
  };

  const handleSubmitOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    setBusy(true);
    setError(null);
    setBanner(null);
    try {
      const res = await fetch(`/api/projects/${selectedProjectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submitOnboarding',
          ...onboardingForm,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save onboarding.');
      setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
      setBanner('Client onboarding profile saved and verified.');
    } catch (err: any) {
      setError(err?.message || 'Could not save onboarding profile.');
    } finally {
      setBusy(false);
    }
  };

  const handleProposalAction = async (proposalId: string, action: 'accept' | 'decline') => {
    setBusy(true);
    setError(null);
    setBanner(null);
    try {
      const res = await fetch(`/api/proposals/${proposalId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update proposal.');
      setProposals((prev) => prev.map((p) => (p.id === data.proposal.id ? data.proposal : p)));
      if (action === 'accept') {
        setBanner('Proposal accepted! Your Project Workspace & Master Service Agreement have been provisioned.');
        await load(true);
      } else {
        setBanner('Proposal marked as declined.');
      }
    } catch (err: any) {
      setError(err?.message || 'Proposal action failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleMarkNotificationsRead = async () => {
    try {
      await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAll: true }),
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch {
      // ignore
    }
  };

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
      (sum, p) => sum + p.invoices.filter((i) => i.status !== 'paid' && i.status !== 'void').reduce((s, i) => s + i.amount, 0),
      0
    );
    const currency = projects.find((p) => p.invoices.some((i) => i.status !== 'paid'))?.currency || 'INR';

    const latest = activity[0];

    return [
      {
        label: 'Active Engagements',
        value: String(active.length),
        sub: `${projects.length} total workspace${projects.length === 1 ? '' : 's'}`,
        icon: FolderGit2,
        tone: 'blue',
      },
      {
        label: 'Overall Progress',
        value: `${avgProgress}%`,
        sub: active[0] ? `Leading: ${active[0].title.slice(0, 26)}` : 'No active project',
        icon: Gauge,
        tone: 'emerald',
      },
      {
        label: 'Contracts to Sign',
        value: String(awaiting),
        sub: awaiting > 0 ? 'Action required from you' : 'Everything countersigned',
        icon: FileSignature,
        tone: awaiting > 0 ? 'amber' : 'emerald',
      },
      {
        label: 'Outstanding Due',
        value: formatMoney(outstanding, currency),
        sub: outstanding > 0 ? 'Unpaid milestone invoices' : 'Account settled',
        icon: Wallet,
        tone: outstanding > 0 ? 'amber' : 'emerald',
      },
      {
        label: 'Deliverables Shipped',
        value: String(shipped),
        sub: 'Shared in your workspace',
        icon: PackageCheck,
        tone: 'violet',
      },
      {
        label: 'Milestones Cleared',
        value: `${milestonesDone}/${milestonesTotal}`,
        sub: 'Across all engagements',
        icon: CheckCircle2,
        tone: 'zinc',
      },
      {
        label: 'Next Deadline',
        value: nextDue === null ? '—' : nextDue >= 0 ? `${nextDue}d` : `${Math.abs(nextDue)}d late`,
        sub: nextDue !== null && nextDue < 0 ? 'Overdue — ping your lead' : 'Countdown to next milestone',
        icon: CalendarClock,
        tone: nextDue !== null && nextDue < 0 ? 'red' : 'blue',
      },
      {
        label: 'Latest Update',
        value: latest ? timeAgo(latest.at) : '—',
        sub: latest ? latest.title.slice(0, 30) : 'Waiting for the team',
        icon: Rocket,
        tone: 'emerald',
      },
    ];
  }, [projects, activity]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const openProposalsCount = proposals.filter((p) => p.status === 'sent').length;
  const pendingContractsCount = projects.reduce(
    (sum, p) => sum + p.contracts.filter((c) => c.status === 'awaiting_signature').length,
    0
  );

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8EEE8] text-[#333333]">
        <div className="flex items-center gap-3 font-mono text-sm text-[#333333]">
          <span className="w-5 h-5 border-2 border-[#333333]/20 border-t-[#FF5400] rounded-full animate-spin" />
          <span>INITIALIZING SECURE CLIENT WORKSPACE...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 relative bg-[#F8EEE8] text-[#333333] overflow-hidden min-h-screen">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <DashboardHeader
          user={user}
          isAdmin={isAdmin}
          refreshing={refreshing}
          lastSyncedAt={lastSyncedAt}
          onNewProject={() => setShowNewProject(true)}
          onLogout={logout}
        />

        {/* Workspace Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-2 shadow-sm">
          {[
            { id: 'overview', label: 'Overview & Projects', icon: FolderGit2 },
            {
              id: 'proposals',
              label: 'Proposals',
              icon: Sparkles,
              badge: openProposalsCount > 0 ? openProposalsCount : undefined,
            },
            {
              id: 'onboarding',
              label: 'Onboarding & Contracts',
              icon: ClipboardCheck,
              badge: pendingContractsCount > 0 ? pendingContractsCount : undefined,
            },
            { id: 'invoices', label: 'Invoices & Billing', icon: Receipt },
            {
              id: 'notifications',
              label: 'Notifications',
              icon: Bell,
              badge: unreadCount > 0 ? unreadCount : undefined,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ClientTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FF5400] text-white font-bold shadow-sm'
                    : 'text-[#333333]/80 hover:bg-[#F8EEE8] hover:text-[#333333]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? 'bg-white text-[#FF5400]' : 'bg-[#F9E2E1] text-[#FF5400]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {banner && (
          <div className="rounded-2xl border border-[#1A7F4B]/30 bg-[#E6F4EC] px-4 py-3 text-[#1A7F4B] text-[13px] font-medium flex items-center justify-between gap-4">
            <span>{banner}</span>
            <button
              onClick={() => setBanner(null)}
              className="font-mono text-[10px] uppercase tracking-wider underline underline-offset-4"
            >
              Dismiss
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-[#C92A2A]/30 bg-[#FDECEB] px-4 py-3 text-[#C92A2A] text-[13px] flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              onClick={() => load()}
              className="font-mono text-[10px] uppercase tracking-wider underline underline-offset-4 shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* TAB 1: OVERVIEW & PROJECTS */}
        {activeTab === 'overview' && (
          <>
            {fetching ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-3xl border border-[#333333]/12 bg-[#FDF8F5] h-[120px] animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <StatStrip metrics={metrics} />
            )}

            <div className="grid lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold uppercase tracking-tight text-[#333333]">Project Workspaces</h2>
                    <p className="font-mono text-[11px] text-[#333333]/65">
                      Live progress, milestones, deliverables, and billing
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#333333]/55">
                    auto-refresh {POLL_INTERVAL_MS / 1000}s
                  </span>
                </div>

                {projects.length === 0 ? (
                  <Panel className="text-center py-12">
                    <FolderGit2 className="w-8 h-8 mx-auto text-[#FF5400] mb-3" />
                    <h3 className="text-lg font-extrabold uppercase text-[#333333]">No Projects Yet</h3>
                    <p className="text-[13px] text-[#333333]/75 mt-1.5 max-w-md mx-auto leading-relaxed">
                      Once a proposal is accepted or an engagement kicks off, this workspace fills with milestones, deliverables, invoices, and contracts ready to sign.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <Link
                        href="/start-project"
                        className="two26-btn-orange !py-2.5 !px-5 text-xs inline-flex items-center gap-2"
                      >
                        <span>Submit a Scope</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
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
                <SupportPanel />
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2">
                <ActivityFeed
                  events={activity}
                  emptyHint="Activity from your engagements will stream here."
                />
              </div>
              <div>
                <Panel>
                  <SectionHeading
                    icon={<CheckCircle2 className="w-4 h-4" />}
                    title="Client Portal Guarantees"
                    subtitle="Amber Flow Studio SLA"
                  />
                  <ul className="mt-4 space-y-2.5">
                    {[
                      'Accept proposals in 1 click to auto-provision your project & MSA',
                      'E-sign agreements with SHA-256 cryptographic verification',
                      'Watch milestone delivery progress update in real time',
                      'Download official GST / tax invoice statements anytime',
                      '30-day post-launch warranty on every production build',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#333333]/80 leading-snug">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#1A7F4B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: PROPOSALS (F3) */}
        {activeTab === 'proposals' && (
          <div className="space-y-5">
            <Panel>
              <SectionHeading
                icon={<Sparkles className="w-4 h-4" />}
                title="Commercial Proposals & Scopes"
                subtitle="Accepting a proposal automatically provisions your project workspace and Master Service Agreement"
              />

              <div className="mt-5 space-y-4">
                {proposals.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#333333]/20 bg-[#F8EEE8] p-8 text-center">
                    <p className="text-sm text-[#333333]/75">No proposals issued for your account yet.</p>
                  </div>
                ) : (
                  proposals.map((prop) => (
                    <div
                      key={prop.id}
                      className="rounded-3xl border border-[#333333]/15 bg-[#F8EEE8] p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="font-mono text-xs font-bold uppercase text-[#FF5400]">{prop.number}</span>
                            <Pill
                              tone={
                                prop.status === 'accepted'
                                  ? 'emerald'
                                  : prop.status === 'declined'
                                    ? 'red'
                                    : 'amber'
                              }
                            >
                              {prop.status}
                            </Pill>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">
                              Valid until {formatDate(prop.validUntil)}
                            </span>
                          </div>
                          <h3 className="text-xl font-extrabold uppercase text-[#333333]">{prop.title}</h3>
                          <p className="text-xs text-[#333333]/75 mt-1">{prop.scopeSummary}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/60">Total (Incl. Tax)</p>
                          <p className="text-2xl font-extrabold tabular-nums text-[#333333]">
                            {formatMoney(prop.total, prop.currency)}
                          </p>
                        </div>
                      </div>

                      {/* Line Items Table */}
                      <div className="overflow-x-auto bg-[#FDF8F5] border border-[#333333]/12 rounded-2xl p-4">
                        <table className="w-full text-left font-mono text-xs">
                          <thead>
                            <tr className="text-[10px] uppercase tracking-wider text-[#333333]/60 border-b border-[#333333]/10">
                              <th className="pb-2">Deliverable / Line Item</th>
                              <th className="pb-2 text-right">Qty</th>
                              <th className="pb-2 text-right">Unit Price</th>
                              <th className="pb-2 text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {prop.lineItems.map((item) => (
                              <tr key={item.id} className="border-b border-[#333333]/8">
                                <td className="py-2.5 pr-3 text-[#333333] font-sans font-medium">{item.description}</td>
                                <td className="py-2.5 px-2 text-right tabular-nums">{item.quantity}</td>
                                <td className="py-2.5 px-2 text-right tabular-nums">
                                  {formatMoney(item.unitPrice, prop.currency)}
                                </td>
                                <td className="py-2.5 pl-2 text-right font-bold tabular-nums">
                                  {formatMoney(item.amount, prop.currency)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className="mt-3 pt-2 flex flex-col items-end gap-1 font-mono text-xs">
                          <div className="flex justify-between w-56 text-[#333333]/75">
                            <span>Subtotal:</span>
                            <span className="tabular-nums">{formatMoney(prop.subtotal, prop.currency)}</span>
                          </div>
                          <div className="flex justify-between w-56 text-[#333333]/75">
                            <span>Tax ({prop.taxRatePercent}%):</span>
                            <span className="tabular-nums">{formatMoney(prop.taxAmount, prop.currency)}</span>
                          </div>
                          <div className="flex justify-between w-56 text-sm font-extrabold text-[#333333] pt-1 border-t border-[#333333]/15">
                            <span>Total:</span>
                            <span className="tabular-nums text-[#FF5400]">{formatMoney(prop.total, prop.currency)}</span>
                          </div>
                        </div>
                      </div>

                      {prop.status === 'sent' && (
                        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                          <button
                            disabled={busy}
                            onClick={() => handleProposalAction(prop.id, 'decline')}
                            className="py-2.5 px-5 rounded-full bg-[#FDF8F5] border border-[#C92A2A]/30 text-[#C92A2A] hover:bg-[#FDECEB] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>Decline</span>
                          </button>
                          <button
                            disabled={busy}
                            onClick={() => handleProposalAction(prop.id, 'accept')}
                            className="two26-btn-orange !py-2.5 !px-6 text-xs flex items-center gap-2 cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                            <span>Accept Proposal &amp; Launch Workspace</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </Panel>
          </div>
        )}

        {/* TAB 3: ONBOARDING & CONTRACTS (F7) */}
        {activeTab === 'onboarding' && (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-6">
              <Panel>
                <SectionHeading
                  icon={<Building2 className="w-4 h-4" />}
                  title="Client Onboarding & Technical Intake (10-Field Profile)"
                  subtitle="Complete your legal, billing, and repository details for project kickoff"
                  action={
                    projects.find((p) => p.id === selectedProjectId)?.onboarding?.completedAt ? (
                      <Pill tone="emerald">Completed ✓</Pill>
                    ) : (
                      <Pill tone="amber">Action Required</Pill>
                    )
                  }
                />

                {projects.length > 1 && (
                  <div className="mt-4">
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#333333]/70 mb-1.5">
                      Select Engagement Workspace
                    </label>
                    <select
                      value={selectedProjectId}
                      onChange={(e) => handleSelectOnboardingProject(e.target.value)}
                      className="w-full sm:w-80 bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <form onSubmit={handleSubmitOnboarding} className="mt-5 grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      1. Legal Entity Name *
                    </span>
                    <input
                      required
                      value={onboardingForm.legalName}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, legalName: e.target.value })}
                      placeholder="Acme Retail Pvt Ltd"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      2. Tax ID / GSTIN / VAT *
                    </span>
                    <input
                      required
                      value={onboardingForm.taxId}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, taxId: e.target.value })}
                      placeholder="27AABCA9981K1Z5"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      3. Registered Billing Address *
                    </span>
                    <input
                      required
                      value={onboardingForm.billingAddress}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, billingAddress: e.target.value })}
                      placeholder="42 Maker Chambers, Nariman Point, Mumbai 400021"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      4. Authorized Signatory Name *
                    </span>
                    <input
                      required
                      value={onboardingForm.signatoryName}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, signatoryName: e.target.value })}
                      placeholder="Rohan Mehta"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      5. Signatory Designation *
                    </span>
                    <input
                      required
                      value={onboardingForm.signatoryTitle}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, signatoryTitle: e.target.value })}
                      placeholder="Chief Executive Officer"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      6. Brand Guidelines / Figma URL
                    </span>
                    <input
                      value={onboardingForm.brandGuidelinesUrl}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, brandGuidelinesUrl: e.target.value })}
                      placeholder="https://figma.com/file/..."
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      7. Domain &amp; DNS Provider
                    </span>
                    <input
                      value={onboardingForm.domainRegistrarInfo}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, domainRegistrarInfo: e.target.value })}
                      placeholder="Cloudflare / AWS Route53"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      8. GitHub / GitLab Org Handle
                    </span>
                    <input
                      value={onboardingForm.repoOrgHandle}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, repoOrgHandle: e.target.value })}
                      placeholder="github.com/acme-retail"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      9. Primary Slack / Comms Email *
                    </span>
                    <input
                      required
                      value={onboardingForm.commsSlackEmail}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, commsSlackEmail: e.target.value })}
                      placeholder="ops@acme.io"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/75">
                      10. Target Go-Live Window *
                    </span>
                    <input
                      required
                      value={onboardingForm.targetLaunchWindow}
                      onChange={(e) => setOnboardingForm({ ...onboardingForm, targetLaunchWindow: e.target.value })}
                      placeholder="November 2026 — Pre-Holiday Release"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-sm text-[#333333]"
                    />
                  </label>

                  <div className="sm:col-span-2 flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={busy || !selectedProjectId}
                      className="two26-btn-orange !py-3 !px-6 text-xs flex items-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{busy ? 'Saving Profile...' : 'Save & Verify Onboarding Profile'}</span>
                    </button>
                  </div>
                </form>
              </Panel>

              {/* Studio Documents List */}
              <Panel>
                <SectionHeading
                  icon={<FileText className="w-4 h-4" />}
                  title="Official Studio Documents"
                  subtitle="NDAs, Statements of Work, Handover Checklists, and Warranty Certificates"
                />
                <div className="mt-4 space-y-3">
                  {documents.length === 0 ? (
                    <p className="text-xs text-[#333333]/70 font-mono uppercase">No additional documents issued yet.</p>
                  ) : (
                    documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#333333]/15 bg-[#F8EEE8] p-4"
                      >
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#FF5400]">{doc.number}</span>
                          <h4 className="text-sm font-bold text-[#333333]">{doc.title}</h4>
                          <p className="font-mono text-[10px] uppercase text-[#333333]/60">
                            {doc.category} · Issued {formatDate(doc.createdAt)}
                          </p>
                        </div>
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          className="py-2 px-4 rounded-full bg-[#FDF8F5] border border-[#333333]/20 text-xs font-mono uppercase tracking-wider hover:border-[#FF5400] hover:text-[#FF5400] transition-colors cursor-pointer"
                        >
                          Read Document
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </Panel>
            </div>

            <div>
              <ContractCenter projects={projects} onSign={(project, contract) => setSignTarget({ project, contract })} />
            </div>
          </div>
        )}

        {/* TAB 4: INVOICES & BILLING (F8) */}
        {activeTab === 'invoices' && (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2">
              <Panel>
                <SectionHeading
                  icon={<Receipt className="w-4 h-4" />}
                  title="Milestone Invoices & Statements"
                  subtitle="Download official tax invoices and track milestone settlements"
                />
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-wider text-[#333333]/60 border-b border-[#333333]/15">
                        <th className="pb-3">Invoice #</th>
                        <th className="pb-3">Project / Milestone</th>
                        <th className="pb-3">Due Date</th>
                        <th className="pb-3 text-right">Amount</th>
                        <th className="pb-3 text-right">Status</th>
                        <th className="pb-3 text-right">Statement</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.flatMap((project) =>
                        project.invoices.map((invoice) => ({ project, invoice }))
                      ).length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-6 text-center text-[#333333]/60">
                            No invoices issued yet.
                          </td>
                        </tr>
                      ) : (
                        projects
                          .flatMap((project) => project.invoices.map((invoice) => ({ project, invoice })))
                          .map(({ project, invoice }) => (
                            <tr key={invoice.id} className="border-b border-[#333333]/10">
                              <td className="py-3.5 pr-3 font-bold text-[#333333]">{invoice.number}</td>
                              <td className="py-3.5 pr-3 font-sans">
                                <span className="font-semibold text-[#333333] block">{invoice.label}</span>
                                <span className="text-[11px] text-[#333333]/65">{project.title}</span>
                              </td>
                              <td className="py-3.5 pr-3 text-[#333333]/75">{formatDate(invoice.dueAt)}</td>
                              <td className="py-3.5 pr-3 text-right font-bold tabular-nums text-[#333333]">
                                {formatMoney(invoice.amount, invoice.currency)}
                              </td>
                              <td className="py-3.5 pr-3 text-right">
                                <Pill
                                  tone={
                                    invoice.status === 'paid'
                                      ? 'emerald'
                                      : invoice.status === 'overdue'
                                        ? 'red'
                                        : 'amber'
                                  }
                                >
                                  {invoice.status}
                                </Pill>
                              </td>
                              <td className="py-3.5 text-right">
                                <button
                                  onClick={() => {
                                    downloadInvoiceStatement(project, invoice);
                                    if (!invoice.viewedAt) {
                                      fetch(`/api/projects/${project.id}`, {
                                        method: 'PATCH',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({
                                          action: 'updateInvoiceStatus',
                                          invoiceId: invoice.id,
                                          status: 'viewed',
                                        }),
                                      }).catch(() => {});
                                    }
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[10px] font-mono uppercase tracking-wider text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] transition-colors cursor-pointer"
                                >
                                  <Download className="w-3 h-3" />
                                  <span>PDF</span>
                                </button>
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Panel>
            </div>

            <div>
              <Panel>
                <SectionHeading
                  icon={<Wallet className="w-4 h-4" />}
                  title="Studio Payment Instructions"
                  subtitle="Instant UPI & NEFT / Wire Settlement"
                />
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="p-3.5 rounded-2xl bg-[#F8EEE8] border border-[#333333]/12">
                    <span className="text-[10px] uppercase tracking-wider text-[#333333]/60 block">UPI ID</span>
                    <span className="text-sm font-bold text-[#FF5400]">amberflow@hdfcbank</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F8EEE8] border border-[#333333]/12 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-wider text-[#333333]/60 block">Bank Wire / NEFT / RTGS</span>
                    <p className="text-[#333333] font-semibold">Amber Flow Digital Studio LLP</p>
                    <p className="text-[#333333]/75">Bank: HDFC Bank — Fort Corporate Branch</p>
                    <p className="text-[#333333]/75">A/C: 50200078419201</p>
                    <p className="text-[#333333]/75">IFSC: HDFC0000060 · SWIFT: HDFCINBB</p>
                    <p className="text-[#333333]/75">GSTIN: 27AAJFA4821C1Z9</p>
                  </div>
                  <p className="text-[11px] font-sans text-[#333333]/70 leading-relaxed">
                    Please include your Invoice Number (e.g., INV-2026-0041) in the transfer reference remark.
                  </p>
                </div>
              </Panel>
            </div>
          </div>
        )}

        {/* TAB 5: NOTIFICATIONS (F10) */}
        {activeTab === 'notifications' && (
          <Panel>
            <SectionHeading
              icon={<Bell className="w-4 h-4" />}
              title="In-App Notifications"
              subtitle={`${unreadCount} unread notification${unreadCount === 1 ? '' : 's'}`}
              action={
                unreadCount > 0 ? (
                  <button
                    onClick={handleMarkNotificationsRead}
                    className="py-1.5 px-3.5 rounded-full bg-[#F8EEE8] border border-[#333333]/20 font-mono text-[10px] uppercase tracking-wider text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] cursor-pointer"
                  >
                    Mark All Read
                  </button>
                ) : undefined
              }
            />
            <div className="mt-4 space-y-3">
              {notifications.length === 0 ? (
                <p className="text-xs font-mono uppercase text-[#333333]/60 py-4">No notifications yet.</p>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`rounded-2xl border p-4 flex items-start justify-between gap-4 ${
                      notif.read
                        ? 'bg-[#F8EEE8]/60 border-[#333333]/12'
                        : 'bg-[#F9E2E1]/65 border-[#FF5400]/35'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        {!notif.read && <span className="w-2 h-2 rounded-full bg-[#FF5400]" />}
                        <h4 className="text-sm font-bold text-[#333333]">{notif.title}</h4>
                      </div>
                      <p className="text-xs text-[#333333]/80 mt-1">{notif.body}</p>
                      <span className="font-mono text-[10px] uppercase text-[#333333]/55 mt-1.5 block">
                        {timeAgo(notif.createdAt)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Panel>
        )}

        <p className="pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#333333]/55 text-center">
          Amber Flow Client Portal · SHA-256 Verified Session · {user.email}
        </p>
      </div>

      {/* Document HTML Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#333333]/60 backdrop-blur-sm px-4 py-8"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#FDF8F5] border border-[#333333]/20 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#333333]/12">
              <div>
                <span className="font-mono text-xs font-bold uppercase text-[#FF5400]">{previewDoc.number}</span>
                <h3 className="text-xl font-extrabold uppercase text-[#333333]">{previewDoc.title}</h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-3 py-1 rounded-full bg-[#F8EEE8] border border-[#333333]/20 font-mono text-xs uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
            <div
              className="mt-5 prose max-w-none text-sm text-[#333333] space-y-3"
              dangerouslySetInnerHTML={{ __html: previewDoc.renderedHtml }}
            />
          </div>
        </div>
      )}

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
