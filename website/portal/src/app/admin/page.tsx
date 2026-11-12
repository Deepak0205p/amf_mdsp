'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardList,
  Download,
  FileSpreadsheet,
  FileText,
  FolderGit2,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Trash2,
  Unlock,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react';
import type {
  DocumentTemplate,
  GeneratedDocument,
  LeadRecord,
  LeadStatus,
  Project,
  Proposal,
  StudioSettings,
  StudioTask,
  TaskPriority,
} from '@amberflow/core/projects/types';
import {
  calculateProposalTotals,
  formatDate,
  formatMoney,
  isLeadSlaBreached,
  timeAgo,
} from '@amberflow/core/projects/types';
import { downloadInvoiceStatement, downloadSignedContract } from '@amberflow/core/projects/signedCopy';

type AdminTab =
  | 'overview'
  | 'leads'
  | 'proposals'
  | 'documents'
  | 'projects'
  | 'team'
  | 'governance';

interface SafeUserRow {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'employee' | 'admin';
  status: 'active' | 'locked';
  mustResetPassword?: boolean;
  createdAt: string;
}

interface WorkloadRow {
  userId: string;
  name: string;
  email: string;
  role: string;
  activeTasks: number;
  completedTasks: number;
  loggedMinutes: number;
}

interface AuditRow {
  id: string;
  action: string;
  actorId: string;
  actorEmail: string;
  targetUserId?: string;
  targetEmail?: string;
  meta?: Record<string, unknown>;
  at: string;
}

export default function AdminControlRoomPage() {
  const router = useRouter();
  const [viewer, setViewer] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Core data stores
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [templates, setTemplates] = useState<DocumentTemplate[]>([]);
  const [documents, setDocuments] = useState<GeneratedDocument[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<StudioTask[]>([]);
  const [workload, setWorkload] = useState<WorkloadRow[]>([]);
  const [users, setUsers] = useState<SafeUserRow[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditRow[]>([]);
  const [settings, setSettings] = useState<StudioSettings | null>(null);

  // Leads filters
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('all');
  const [leadNoteDrafts, setLeadNoteDrafts] = useState<Record<string, string>>({});

  // Proposal builder state
  const [propClientName, setPropClientName] = useState('');
  const [propClientEmail, setPropClientEmail] = useState('client@acme.io');
  const [propClientCompany, setPropClientCompany] = useState('');
  const [propTitle, setPropTitle] = useState('');
  const [propService, setPropService] = useState('Full-Stack Web Platform');
  const [propScopeSummary, setPropScopeSummary] = useState('');
  const [propLeadId, setPropLeadId] = useState<string | undefined>(undefined);
  const [propCurrency, setPropCurrency] = useState('INR');
  const [propTaxRate, setPropTaxRate] = useState(18);
  const [propItems, setPropItems] = useState<
    { id: string; description: string; quantity: number; unitPrice: number }[]
  >([
    { id: 'item-1', description: 'Discovery, System Architecture & Editorial UI Design', quantity: 1, unitPrice: 85000 },
    { id: 'item-2', description: 'Next.js 16 Frontend & API Engineering', quantity: 1, unitPrice: 140000 },
  ]);

  // Document & Template Studio state
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('sow');
  const [templateBodyDraft, setTemplateBodyDraft] = useState<string>('');
  const [docProjectId, setDocProjectId] = useState<string>('');
  const [docRecipientName, setDocRecipientName] = useState('Rohan Mehta');
  const [docRecipientEmail, setDocRecipientEmail] = useState('client@acme.io');
  const [docTitle, setDocTitle] = useState('Statement of Work — Phase 2');
  const [previewDoc, setPreviewDoc] = useState<GeneratedDocument | null>(null);

  // Invoice creator state
  const [invProjectId, setInvProjectId] = useState<string>('');
  const [invLabel, setInvLabel] = useState('');
  const [invAmount, setInvAmount] = useState('');
  const [invDueAt, setInvDueAt] = useState(new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10));

  // Task creator state
  const [taskProjectId, setTaskProjectId] = useState<string>('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssigneeEmail, setTaskAssigneeEmail] = useState('dev@amberflow.space');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('high');
  const [taskDueDate, setTaskDueDate] = useState(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));

  // Employee provisioning state
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empPassword, setEmpPassword] = useState('');

  // Audit filter
  const [auditFilter, setAuditFilter] = useState('');

  const loadAll = useCallback(async () => {
    try {
      const meRes = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!meRes.ok) {
        router.push('/portal/login?next=/admin');
        return;
      }
      const meData = await meRes.json();
      if (!meData.user || meData.user.role !== 'admin') {
        router.push(meData.user?.role === 'employee' ? '/work' : '/portal/login?next=/admin');
        return;
      }
      setViewer(meData.user);

      const [
        leadsRes,
        propRes,
        tplRes,
        docRes,
        projRes,
        taskRes,
        usersRes,
        auditRes,
        settingsRes,
      ] = await Promise.all([
        fetch('/api/leads', { cache: 'no-store' }),
        fetch('/api/proposals', { cache: 'no-store' }),
        fetch('/api/templates', { cache: 'no-store' }),
        fetch('/api/documents', { cache: 'no-store' }),
        fetch('/api/projects', { cache: 'no-store' }),
        fetch('/api/tasks', { cache: 'no-store' }),
        fetch('/api/admin/employees', { cache: 'no-store' }),
        fetch('/api/admin/audit?limit=100', { cache: 'no-store' }),
        fetch('/api/admin/settings', { cache: 'no-store' }),
      ]);

      if (leadsRes.ok) {
        const d = await leadsRes.json();
        setLeads(Array.isArray(d.leads) ? d.leads : []);
      }
      if (propRes.ok) {
        const d = await propRes.json();
        setProposals(Array.isArray(d.proposals) ? d.proposals : []);
      }
      if (tplRes.ok) {
        const d = await tplRes.json();
        const tpls: DocumentTemplate[] = Array.isArray(d.templates) ? d.templates : [];
        setTemplates(tpls);
        const current = tpls.find((t) => t.key === 'sow') || tpls[0];
        if (current) {
          setSelectedTemplateKey(current.key);
          setTemplateBodyDraft(current.bodyHtml);
        }
      }
      if (docRes.ok) {
        const d = await docRes.json();
        setDocuments(Array.isArray(d.documents) ? d.documents : []);
      }
      if (projRes.ok) {
        const d = await projRes.json();
        const projs: Project[] = Array.isArray(d.projects) ? d.projects : [];
        setProjects(projs);
        if (projs[0]) {
          setDocProjectId((prev) => prev || projs[0].id);
          setInvProjectId((prev) => prev || projs[0].id);
          setTaskProjectId((prev) => prev || projs[0].id);
        }
      }
      if (taskRes.ok) {
        const d = await taskRes.json();
        setTasks(Array.isArray(d.tasks) ? d.tasks : []);
        setWorkload(Array.isArray(d.workload) ? d.workload : []);
      }
      if (usersRes.ok) {
        const d = await usersRes.json();
        setUsers(Array.isArray(d.users) ? d.users : []);
      }
      if (auditRes.ok) {
        const d = await auditRes.json();
        setAuditLogs(Array.isArray(d.logs) ? d.logs : []);
      }
      if (settingsRes.ok) {
        const d = await settingsRes.json();
        if (d.settings) setSettings(d.settings);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to load control room data.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/portal/login');
  };

  /* ---------------- Leads Actions ---------------- */
  const handleSyncSheets = async () => {
    setBusy(true);
    setBanner(null);
    setError(null);
    try {
      const res = await fetch('/api/sync/sheet', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sheet sync failed.');
      setLeads(Array.isArray(data.leads) ? data.leads : []);
      setBanner(`Google Sheets synced: ${data.imported} new lead(s) imported, ${data.updated} updated.`);
    } catch (err: any) {
      setError(err?.message || 'Sheet sync failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleLeadUpdate = async (id: string, status?: LeadStatus, note?: string) => {
    setBusy(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, note }),
      });
      const data = await res.json();
      if (res.ok && data.lead) {
        setLeads((prev) => prev.map((l) => (l.id === data.lead.id ? data.lead : l)));
        setLeadNoteDrafts((prev) => ({ ...prev, [id]: '' }));
        setBanner(`Lead ${data.lead.name} updated.`);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleConvertLeadToProposal = (lead: LeadRecord) => {
    setPropLeadId(lead.id);
    setPropClientName(lead.name);
    setPropClientEmail(lead.email);
    setPropClientCompany(lead.company);
    setPropTitle(`${lead.service} — ${lead.company || lead.name}`);
    setPropService(lead.service);
    setPropScopeSummary(lead.summary);
    setPropCurrency(lead.currency || 'INR');
    setActiveTab('proposals');
    setBanner(`Pre-filled Proposal Builder from lead: ${lead.name}`);
  };

  /* ---------------- Proposal Actions ---------------- */
  const proposalTotals = useMemo(
    () => calculateProposalTotals(propItems, propTaxRate),
    [propItems, propTaxRate]
  );

  const handleCreateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setBanner(null);
    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: propLeadId,
          clientName: propClientName,
          clientEmail: propClientEmail,
          clientCompany: propClientCompany,
          title: propTitle,
          service: propService,
          scopeSummary: propScopeSummary,
          currency: propCurrency,
          taxRatePercent: propTaxRate,
          lineItems: propItems.map((i) => ({
            description: i.description,
            quantity: Number(i.quantity) || 1,
            unitPrice: Number(i.unitPrice) || 0,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create proposal.');
      setProposals((prev) => [data.proposal, ...prev]);
      setPropTitle('');
      setPropScopeSummary('');
      setPropLeadId(undefined);
      setBanner(`Proposal ${data.proposal.number} created & sent to ${data.proposal.clientEmail}.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.message || 'Failed to create proposal.');
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Templates & Documents Actions ---------------- */
  const handleSelectTemplate = (key: string) => {
    setSelectedTemplateKey(key);
    const found = templates.find((t) => t.key === key);
    if (found) setTemplateBodyDraft(found.bodyHtml);
  };

  const handleSaveTemplate = async () => {
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch('/api/templates', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: selectedTemplateKey,
          bodyHtml: templateBodyDraft,
        }),
      });
      const data = await res.json();
      if (res.ok && data.template) {
        setTemplates((prev) => prev.map((t) => (t.key === data.template.key ? data.template : t)));
        setBanner(`Template "${data.template.name}" saved (v${data.template.version}).`);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleGenerateDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setBanner(null);
    try {
      const proj = projects.find((p) => p.id === docProjectId);
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateKey: selectedTemplateKey,
          projectId: docProjectId || undefined,
          recipientName: docRecipientName || proj?.clientName || 'Client',
          recipientEmail: docRecipientEmail || proj?.clientEmail || 'client@acme.io',
          title: docTitle,
          variables: {
            effectiveDate: new Date().toISOString().slice(0, 10),
            clientName: docRecipientName || proj?.clientName || 'Client',
            clientCompany: proj?.onboarding?.legalName || docRecipientName || 'Client Organization',
            projectTitle: proj?.title || docTitle,
            service: proj?.service || 'Full-Stack Web Platform',
            budget: String(proj?.budget || 320000),
            currency: proj?.currency || 'INR',
            startDate: proj?.startDate || new Date().toISOString().slice(0, 10),
            targetDate: proj?.targetDate || '2026-12-15',
            scopeSummary: proj?.description || 'End-to-end architecture, UI engineering, and deployment.',
            governingLaw: settings?.governingLaw || 'Mumbai, Maharashtra, India',
            proposalNumber: 'PRP-2026-0001',
            validUntil: '2026-12-01',
            totalAmount: `${proj?.currency || 'INR'} ${proj?.budget || 320000}`,
            changeDescription: 'Additional real-time analytics module',
            scheduleImpact: '+5 business days',
            costDelta: 'INR 45,000',
            invoiceNumber: 'INV-2026-0042',
            dueDate: '2026-11-30',
            amount: `${proj?.currency || 'INR'} 95,000`,
            upiId: settings?.upiId || 'amberflow@hdfcbank',
            bankDetails: `${settings?.bankName || 'HDFC Bank'} A/C ${settings?.bankAccountNumber || '50200078419201'}`,
            stagingUrl: proj?.stagingUrl || 'https://staging.amberflow.space',
            repositoryUrl: proj?.repositoryUrl || 'https://github.com/amberflow',
            launchDate: new Date().toISOString().slice(0, 10),
            supportEmail: settings?.email || 'amberflow2026@gmail.com',
          },
          sendImmediately: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.document) {
        setDocuments((prev) => [data.document, ...prev]);
        setPreviewDoc(data.document);
        setBanner(`Document ${data.document.number} generated & sent to ${data.document.recipientEmail}.`);
      }
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Projects & Invoices Actions ---------------- */
  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invProjectId || !invLabel.trim() || !Number(invAmount)) return;
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch(`/api/projects/${invProjectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'createInvoice',
          label: invLabel.trim(),
          amount: Number(invAmount),
          dueAt: invDueAt,
        }),
      });
      const data = await res.json();
      if (res.ok && data.project) {
        setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
        setInvLabel('');
        setInvAmount('');
        setBanner(`Issued Invoice ${data.invoice?.number || ''} for ${data.project.title}.`);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleInvoiceStatus = async (projectId: string, invoiceId: string, status: 'paid' | 'due' | 'overdue' | 'void') => {
    setBusy(true);
    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'updateInvoiceStatus',
          invoiceId,
          status,
        }),
      });
      const data = await res.json();
      if (res.ok && data.project) {
        setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
        setBanner(`Invoice status updated to ${status.toUpperCase()}.`);
      }
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Tasks & Team Governance Actions ---------------- */
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskProjectId || !taskTitle.trim()) return;
    setBusy(true);
    setBanner(null);
    try {
      const proj = projects.find((p) => p.id === taskProjectId);
      const assignee = users.find((u) => u.email.toLowerCase() === taskAssigneeEmail.toLowerCase());
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: taskProjectId,
          projectTitle: proj?.title || 'Studio Engagement',
          title: taskTitle.trim(),
          description: taskDesc.trim(),
          assigneeId: assignee?.id || 'emp-dev-01',
          assigneeName: assignee?.name || 'Aarav Sharma',
          assigneeEmail: taskAssigneeEmail,
          priority: taskPriority,
          dueDate: taskDueDate,
        }),
      });
      const data = await res.json();
      if (res.ok && data.task) {
        setTasks((prev) => [data.task, ...prev]);
        setTaskTitle('');
        setTaskDesc('');
        setBanner(`Task "${data.task.title}" assigned to ${data.task.assigneeName}.`);
        await loadAll();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleProvisionEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setBanner(null);
    try {
      const res = await fetch('/api/admin/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: empName.trim(),
          email: empEmail.trim(),
          tempPassword: empPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to provision employee.');
      setUsers((prev) => [data.user, ...prev]);
      setEmpName('');
      setEmpEmail('');
      setEmpPassword('');
      setBanner(`Provisioned employee ${data.user.email} (temporary password active).`);
      await loadAll();
    } catch (err: any) {
      setError(err?.message || 'Could not create employee.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleUserLock = async (u: SafeUserRow) => {
    setBusy(true);
    setError(null);
    setBanner(null);
    try {
      const action = u.status === 'locked' ? 'unlock' : 'lock';
      const res = await fetch(`/api/admin/users/${u.id}/${action}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Failed to ${action} user.`);
      setUsers((prev) => prev.map((item) => (item.id === data.user.id ? data.user : item)));
      setBanner(`User ${data.user.email} is now ${data.user.status.toUpperCase()}.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.message || 'User lock update failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings(data.settings);
        setBanner('Studio Settings saved and applied across all templates & invoices.');
      }
    } finally {
      setBusy(false);
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (leadStatusFilter !== 'all' && lead.status !== leadStatusFilter) return false;
      if (leadSearch.trim()) {
        const q = leadSearch.toLowerCase();
        return (
          lead.name.toLowerCase().includes(q) ||
          lead.email.toLowerCase().includes(q) ||
          lead.company.toLowerCase().includes(q) ||
          lead.service.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leads, leadStatusFilter, leadSearch]);

  const slaBreachCount = useMemo(
    () => leads.filter((l) => isLeadSlaBreached(l)).length,
    [leads]
  );

  if (loading || !viewer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8EEE8] text-[#333333]">
        <div className="flex items-center gap-3 font-mono text-sm">
          <span className="w-5 h-5 border-2 border-[#333333]/20 border-t-[#FF5400] rounded-full animate-spin" />
          <span>LOADING STUDIO CONTROL ROOM...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8EEE8] text-[#333333] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        {/* Top Control Room Header */}
        <header className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="two26-tag">Admin Control Room</span>
              {slaBreachCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDECEB] border border-[#C92A2A]/30 text-[#C92A2A] font-mono text-[10px] font-bold uppercase tracking-wider">
                  <AlertTriangle className="w-3 h-3" />
                  {slaBreachCount} Lead SLA Breach (&gt;24h)
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#333333]">
              Amber Flow Studio Operations
            </h1>
            <p className="text-xs font-mono text-[#333333]/70 mt-1">
              Operator: {viewer.name} ({viewer.email}) · Full Administrative Authority
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Employee Workbench</span>
            </Link>
            <Link
              href="/dashboard"
              className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#FF5400] hover:text-[#FF5400] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Client Portal View</span>
            </Link>
            <button
              onClick={handleLogout}
              className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#333333]/20 text-[#333333] hover:border-[#C92A2A] hover:text-[#C92A2A] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-2 shadow-sm">
          {[
            { id: 'overview', label: 'Control Room', icon: LayoutDashboard },
            { id: 'leads', label: `Leads Inbox (${leads.length})`, icon: Inbox, alert: slaBreachCount > 0 },
            { id: 'proposals', label: `Proposals (${proposals.length})`, icon: Sparkles },
            { id: 'documents', label: `Docs & Templates (${templates.length})`, icon: FileText },
            { id: 'projects', label: `Projects & Billing (${projects.length})`, icon: Receipt },
            { id: 'team', label: `Tasks & Team (${users.length})`, icon: Users },
            { id: 'governance', label: 'Audit & Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FF5400] text-white font-bold shadow-sm'
                    : 'text-[#333333]/80 hover:bg-[#F8EEE8] hover:text-[#333333]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.alert && (
                  <span className="w-2 h-2 rounded-full bg-[#C92A2A] animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {banner && (
          <div className="rounded-2xl border border-[#1A7F4B]/30 bg-[#E6F4EC] px-4 py-3 text-xs font-semibold text-[#1A7F4B] flex items-center justify-between gap-4">
            <span>{banner}</span>
            <button onClick={() => setBanner(null)} className="font-mono text-[10px] uppercase underline">
              Dismiss
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-[#C92A2A]/30 bg-[#FDECEB] px-4 py-3 text-xs font-semibold text-[#C92A2A] flex items-center justify-between gap-4">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-mono text-[10px] uppercase underline">
              Dismiss
            </button>
          </div>
        )}

        {/* MODULE 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">Leads Pipeline</span>
                <p className="text-3xl font-extrabold tabular-nums text-[#333333] mt-1">{leads.length}</p>
                <span className="text-xs text-[#C92A2A] font-semibold">
                  {slaBreachCount} SLA breach (&gt;24h uncontacted)
                </span>
              </div>
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">Proposals Sent</span>
                <p className="text-3xl font-extrabold tabular-nums text-[#FF5400] mt-1">{proposals.length}</p>
                <span className="text-xs text-[#333333]/65">
                  {proposals.filter((p) => p.status === 'sent').length} awaiting client acceptance
                </span>
              </div>
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">Active Projects</span>
                <p className="text-3xl font-extrabold tabular-nums text-[#1A7F4B] mt-1">{projects.length}</p>
                <span className="text-xs text-[#333333]/65">
                  {projects.reduce((s, p) => s + p.contracts.filter((c) => c.status === 'awaiting_signature').length, 0)} contracts awaiting e-sign
                </span>
              </div>
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#333333]/65">Team &amp; Users</span>
                <p className="text-3xl font-extrabold tabular-nums text-[#333333] mt-1">{users.length}</p>
                <span className="text-xs text-[#333333]/65">
                  {tasks.filter((t) => t.status !== 'done').length} open tasks in sprint
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  tab: 'leads' as AdminTab,
                  phase: 'Module 01 · F1 & F2',
                  title: 'Leads Inbox & Sheets Sync',
                  desc: 'Triage public website leads, sync Google Sheets rows idempotently, track 24h SLA breaches, and convert leads to proposals in 1 click.',
                },
                {
                  tab: 'proposals' as AdminTab,
                  phase: 'Module 02 · F3',
                  title: 'Proposal Builder & Loop',
                  desc: 'Build itemized commercial scopes with automatic GST/tax totals. Client acceptance automatically provisions a Project + MSA Contract.',
                },
                {
                  tab: 'documents' as AdminTab,
                  phase: 'Module 03 · F5 & F6',
                  title: 'Document Engine & 8 Templates',
                  desc: 'Customize all 8 studio legal/commercial templates (NDA, MSA, SOW, Proposal, Change Request, Invoice, Handover, Warranty) and issue sequential PDFs.',
                },
                {
                  tab: 'projects' as AdminTab,
                  phase: 'Module 04 · F7 & F8',
                  title: 'Projects, E-Sign & Invoices',
                  desc: 'Manage project milestones, review client 10-field onboarding, download SHA-256 signed contracts, and issue sequential milestone invoices.',
                },
                {
                  tab: 'team' as AdminTab,
                  phase: 'Module 05 · F4 & F9',
                  title: 'Tasks, Workload & User Lock',
                  desc: 'Assign tasks to employees, monitor team capacity & logged hours, provision employee accounts, and lock/unlock any account immediately.',
                },
                {
                  tab: 'governance' as AdminTab,
                  phase: 'Module 06 · F11 & F12',
                  title: 'Audit Trail & Studio Settings',
                  desc: 'Inspect the immutable security audit log and configure studio GSTIN, UPI ID, bank wire instructions, and default tax rates.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  onClick={() => setActiveTab(card.tab)}
                  className="bg-[#FDF8F5] border border-[#333333]/15 hover:border-[#FF5400] rounded-3xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF5400]">
                      {card.phase}
                    </span>
                    <h2 className="text-xl font-extrabold uppercase text-[#333333] mt-1">{card.title}</h2>
                    <p className="text-xs text-[#333333]/75 leading-relaxed mt-2">{card.desc}</p>
                  </div>
                  <span className="font-mono text-xs font-bold uppercase text-[#333333] hover:text-[#FF5400]">
                    Open Module →
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 2: LEADS INBOX (F1 & F2) */}
        {activeTab === 'leads' && (
          <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#333333]/12 pb-4">
              <div>
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Leads Inbox &amp; 24h SLA Monitor</h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Public website intake + idempotent Google Sheets synchronization
                </p>
              </div>
              <button
                disabled={busy}
                onClick={handleSyncSheets}
                className="two26-btn-orange !py-2.5 !px-5 text-xs flex items-center gap-2 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
                <span>Sync Google Sheets</span>
              </button>
            </div>

            {/* Search & Status Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-[#333333]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search leads by name, email, company, or service..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F8EEE8] border border-[#333333]/20 text-xs text-[#333333]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['all', 'new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setLeadStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider cursor-pointer ${
                      leadStatusFilter === st
                        ? 'bg-[#333333] text-[#FDF8F5] font-bold'
                        : 'bg-[#F8EEE8] text-[#333333]/75'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredLeads.map((lead) => {
                const breached = isLeadSlaBreached(lead);
                return (
                  <div
                    key={lead.id}
                    className={`rounded-3xl border p-5 space-y-4 ${
                      breached
                        ? 'bg-[#FDECEB]/45 border-[#C92A2A]/40'
                        : 'bg-[#F8EEE8] border-[#333333]/15'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FDF8F5] border border-[#333333]/15 font-mono text-[10px] font-bold uppercase">
                            {lead.source === 'google_sheets' ? 'Google Sheets' : 'Website Form'}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F9E2E1] text-[#FF5400] font-mono text-[10px] font-bold uppercase">
                            {lead.status.replace('_', ' ')}
                          </span>
                          {breached && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C92A2A] text-white font-mono text-[10px] font-bold uppercase">
                              <AlertTriangle className="w-3 h-3" />
                              SLA Breach (&gt;24h Uncontacted)
                            </span>
                          )}
                          <span className="font-mono text-[10px] text-[#333333]/60">
                            Received {timeAgo(lead.createdAt)}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold uppercase text-[#333333]">
                          {lead.name} · <span className="text-[#FF5400]">{lead.company || 'Independent'}</span>
                        </h3>
                        <p className="font-mono text-xs text-[#333333]/75">
                          {lead.email} · {lead.phone} · Service: <strong>{lead.service}</strong> · Budget:{' '}
                          <strong>{lead.budgetRange}</strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) => handleLeadUpdate(lead.id, e.target.value as LeadStatus)}
                          className="bg-[#FDF8F5] border border-[#333333]/20 rounded-full px-3.5 py-2 font-mono text-xs uppercase text-[#333333]"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="proposal_sent">Proposal Sent</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                        </select>
                        <button
                          onClick={() => handleConvertLeadToProposal(lead)}
                          className="two26-btn-orange !py-2 !px-4 text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Create Proposal</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#333333]/85 bg-[#FDF8F5] border border-[#333333]/10 rounded-2xl p-3.5">
                      {lead.summary}
                    </p>

                    {/* Notes & Triage Input */}
                    <div className="space-y-2">
                      {lead.notes.map((n) => (
                        <div key={n.id} className="text-xs font-mono text-[#333333]/75 flex items-center gap-2">
                          <span className="text-[#FF5400] font-bold">[{n.author}]</span>
                          <span>{n.text}</span>
                          <span className="text-[10px] text-[#333333]/50">({timeAgo(n.createdAt)})</span>
                        </div>
                      ))}
                      <div className="flex gap-2">
                        <input
                          value={leadNoteDrafts[lead.id] || ''}
                          onChange={(e) => setLeadNoteDrafts({ ...leadNoteDrafts, [lead.id]: e.target.value })}
                          placeholder="Add triage note (marks lead as contacted if new)..."
                          className="flex-1 bg-[#FDF8F5] border border-[#333333]/20 rounded-full px-4 py-2 text-xs text-[#333333]"
                        />
                        <button
                          disabled={busy || !(leadNoteDrafts[lead.id] || '').trim()}
                          onClick={() =>
                            handleLeadUpdate(
                              lead.id,
                              lead.status === 'new' ? 'contacted' : lead.status,
                              leadNoteDrafts[lead.id]
                            )
                          }
                          className="px-4 py-2 rounded-full bg-[#333333] text-[#FDF8F5] font-mono text-xs uppercase cursor-pointer disabled:opacity-40"
                        >
                          Add Note
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MODULE 3: PROPOSAL BUILDER (F3) */}
        {activeTab === 'proposals' && (
          <div className="grid lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-3 bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-5 shadow-sm">
              <div className="border-b border-[#333333]/12 pb-4">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Proposal Builder (F3)</h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Build itemized proposals with live tax calculation and dispatch to client portal
                </p>
              </div>

              <form onSubmit={handleCreateProposal} className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Client Name *</span>
                    <input
                      required
                      value={propClientName}
                      onChange={(e) => setPropClientName(e.target.value)}
                      placeholder="Rohan Mehta"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Client Email *</span>
                    <input
                      required
                      type="email"
                      value={propClientEmail}
                      onChange={(e) => setPropClientEmail(e.target.value)}
                      placeholder="client@acme.io"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Company</span>
                    <input
                      value={propClientCompany}
                      onChange={(e) => setPropClientCompany(e.target.value)}
                      placeholder="Acme Retail Pvt Ltd"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="block sm:col-span-2">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Proposal Title *</span>
                    <input
                      required
                      value={propTitle}
                      onChange={(e) => setPropTitle(e.target.value)}
                      placeholder="Acme Omnichannel Storefront & ERP Bridge"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Currency</span>
                      <select
                        value={propCurrency}
                        onChange={(e) => setPropCurrency(e.target.value)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      >
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Tax %</span>
                      <input
                        type="number"
                        value={propTaxRate}
                        onChange={(e) => setPropTaxRate(Number(e.target.value) || 0)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      />
                    </label>
                  </div>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase text-[#333333]/70">Executive Scope Summary *</span>
                  <textarea
                    required
                    rows={2}
                    value={propScopeSummary}
                    onChange={(e) => setPropScopeSummary(e.target.value)}
                    placeholder="End-to-end architecture, bespoke UI system, and automated warehouse sync..."
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                  />
                </label>

                {/* Line Items */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#333333]">Line Items</span>
                    <button
                      type="button"
                      onClick={() =>
                        setPropItems([
                          ...propItems,
                          { id: `item-${Date.now()}`, description: '', quantity: 1, unitPrice: 50000 },
                        ])
                      }
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-[#FF5400] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add Item
                    </button>
                  </div>

                  {propItems.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        required
                        value={item.description}
                        onChange={(e) => {
                          const next = [...propItems];
                          next[idx] = { ...item, description: e.target.value };
                          setPropItems(next);
                        }}
                        placeholder="Deliverable description"
                        className="col-span-6 bg-[#F8EEE8] border border-[#333333]/20 rounded-xl px-3 py-2 text-xs text-[#333333]"
                      />
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => {
                          const next = [...propItems];
                          next[idx] = { ...item, quantity: Number(e.target.value) || 1 };
                          setPropItems(next);
                        }}
                        className="col-span-2 bg-[#F8EEE8] border border-[#333333]/20 rounded-xl px-2.5 py-2 text-xs text-right font-mono"
                      />
                      <input
                        type="number"
                        min={0}
                        value={item.unitPrice}
                        onChange={(e) => {
                          const next = [...propItems];
                          next[idx] = { ...item, unitPrice: Number(e.target.value) || 0 };
                          setPropItems(next);
                        }}
                        className="col-span-3 bg-[#F8EEE8] border border-[#333333]/20 rounded-xl px-2.5 py-2 text-xs text-right font-mono"
                      />
                      <button
                        type="button"
                        disabled={propItems.length <= 1}
                        onClick={() => setPropItems(propItems.filter((_, i) => i !== idx))}
                        className="col-span-1 flex justify-center text-[#333333]/50 hover:text-[#C92A2A] disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Live Totals Box */}
                <div className="rounded-2xl bg-[#F8EEE8] border border-[#333333]/15 p-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div>
                    <span className="text-[10px] uppercase text-[#333333]/65 block">Subtotal</span>
                    <span className="font-bold">{formatMoney(proposalTotals.subtotal, propCurrency)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#333333]/65 block">Tax ({propTaxRate}%)</span>
                    <span className="font-bold">{formatMoney(proposalTotals.taxAmount, propCurrency)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#333333]/65 block">Grand Total</span>
                    <span className="text-lg font-extrabold text-[#FF5400]">
                      {formatMoney(proposalTotals.total, propCurrency)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="two26-btn-orange !py-2.5 !px-6 text-xs cursor-pointer"
                  >
                    Send Proposal to Client
                  </button>
                </div>
              </form>
            </div>

            {/* Issued Proposals List */}
            <div className="lg:col-span-2 bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-extrabold uppercase text-[#333333]">Issued Proposals ({proposals.length})</h3>
              <div className="space-y-3">
                {proposals.map((p) => (
                  <div key={p.id} className="rounded-2xl border border-[#333333]/15 bg-[#F8EEE8] p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#FF5400]">{p.number}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase ${
                          p.status === 'accepted'
                            ? 'bg-[#E6F4EC] text-[#1A7F4B]'
                            : p.status === 'declined'
                              ? 'bg-[#FDECEB] text-[#C92A2A]'
                              : 'bg-[#FEF3E2] text-[#C96A00]'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#333333]">{p.title}</h4>
                    <p className="font-mono text-[11px] text-[#333333]/70">
                      {p.clientName} ({p.clientEmail})
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#333333]/10 font-mono text-xs">
                      <span className="font-extrabold text-[#333333]">{formatMoney(p.total, p.currency)}</span>
                      <span className="text-[10px] text-[#333333]/60">Valid until {formatDate(p.validUntil)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 4: DOCUMENTS & 8 TEMPLATES STUDIO (F5 & F6) */}
        {activeTab === 'documents' && (
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* Template Studio */}
            <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="border-b border-[#333333]/12 pb-4">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">8 Studio Templates Editor (F5)</h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Select any of the 8 studio templates, edit placeholders, and save versioned HTML
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {templates.map((tpl) => (
                  <button
                    key={tpl.key}
                    onClick={() => handleSelectTemplate(tpl.key)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider cursor-pointer ${
                      selectedTemplateKey === tpl.key
                        ? 'bg-[#FF5400] text-white font-bold'
                        : 'bg-[#F8EEE8] text-[#333333]'
                    }`}
                  >
                    {tpl.key.replace('_', ' ')} (v{tpl.version})
                  </button>
                ))}
              </div>

              <textarea
                rows={8}
                value={templateBodyDraft}
                onChange={(e) => setTemplateBodyDraft(e.target.value)}
                className="w-full rounded-2xl bg-[#F8EEE8] border border-[#333333]/20 p-3.5 font-mono text-xs text-[#333333]"
              />

              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#333333]/65">
                  Required variables:{' '}
                  {templates
                    .find((t) => t.key === selectedTemplateKey)
                    ?.requiredFields.map((f) => `{{${f}}}`)
                    .join(', ')}
                </span>
                <button
                  disabled={busy}
                  onClick={handleSaveTemplate}
                  className="px-4 py-2 rounded-full bg-[#333333] text-[#FDF8F5] font-mono text-xs uppercase cursor-pointer"
                >
                  Save Template Version
                </button>
              </div>
            </div>

            {/* Generate & Issue Document */}
            <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-5 shadow-sm">
              <div className="border-b border-[#333333]/12 pb-4">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Generate &amp; Issue Document (F6)</h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Auto-fills variables from the selected project and dispatches to the client workspace
                </p>
              </div>

              <form onSubmit={handleGenerateDocument} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Linked Project</span>
                    <select
                      value={docProjectId}
                      onChange={(e) => setDocProjectId(e.target.value)}
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Document Title *</span>
                    <input
                      required
                      value={docTitle}
                      onChange={(e) => setDocTitle(e.target.value)}
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Recipient Name *</span>
                    <input
                      required
                      value={docRecipientName}
                      onChange={(e) => setDocRecipientName(e.target.value)}
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Recipient Email *</span>
                    <input
                      required
                      type="email"
                      value={docRecipientEmail}
                      onChange={(e) => setDocRecipientEmail(e.target.value)}
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="two26-btn-orange w-full justify-center !py-3 text-xs cursor-pointer"
                >
                  Generate &amp; Dispatch {selectedTemplateKey.toUpperCase()} Document
                </button>
              </form>

              <div className="pt-4 border-t border-[#333333]/12 space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase text-[#333333]">
                  Generated Studio Documents ({documents.length})
                </h3>
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-2xl border border-[#333333]/15 bg-[#F8EEE8] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold text-[#FF5400]">{doc.number}</span>
                      <p className="text-xs font-bold text-[#333333]">{doc.title}</p>
                      <span className="font-mono text-[10px] text-[#333333]/65">
                        To: {doc.recipientEmail} · {formatDate(doc.createdAt)}
                      </span>
                    </div>
                    <button
                      onClick={() => setPreviewDoc(doc)}
                      className="px-3 py-1.5 rounded-full bg-[#FDF8F5] border border-[#333333]/20 font-mono text-[10px] uppercase hover:border-[#FF5400] cursor-pointer"
                    >
                      Preview
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 5: PROJECTS & INVOICES (F7 & F8) */}
        {activeTab === 'projects' && (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-5">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#333333]/12 pb-4">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#FF5400]">
                        {proj.service} · Status: {proj.status.toUpperCase()}
                      </span>
                      <h3 className="text-2xl font-extrabold uppercase text-[#333333]">{proj.title}</h3>
                      <p className="font-mono text-xs text-[#333333]/70">
                        Client: {proj.clientName} ({proj.clientEmail}) · Budget: {formatMoney(proj.budget, proj.currency)}
                      </p>
                    </div>
                    <span className="text-3xl font-extrabold tabular-nums text-[#FF5400]">{proj.progress}%</span>
                  </div>

                  {/* Client Onboarding Snapshot */}
                  {proj.onboarding?.completedAt && (
                    <div className="rounded-2xl bg-[#E6F4EC]/60 border border-[#1A7F4B]/30 p-3.5 text-xs">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#1A7F4B] block mb-1">
                        ✓ Client 10-Field Onboarding Verified
                      </span>
                      <p className="text-[#333333]/85">
                        Entity: <strong>{proj.onboarding.legalName}</strong> · Tax ID: <strong>{proj.onboarding.taxId}</strong> · Signatory:{' '}
                        <strong>{proj.onboarding.signatoryName}</strong> ({proj.onboarding.signatoryTitle})
                      </p>
                    </div>
                  )}

                  {/* Contracts */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#333333]/70">Contracts</span>
                    {proj.contracts.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-2xl bg-[#F8EEE8] border border-[#333333]/15 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="font-mono font-bold text-[#333333]">{c.reference}</span> — {c.title}
                          {c.signature?.sha256 && (
                            <span className="block font-mono text-[10px] text-[#1A7F4B]">
                              Signed by {c.signature.signedBy} · SHA-256: {c.signature.sha256.slice(0, 20)}…
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FDF8F5] border border-[#333333]/15 font-mono text-[10px] uppercase font-bold">
                            {c.status.replace('_', ' ')}
                          </span>
                          {c.signature && (
                            <button
                              onClick={() => downloadSignedContract(proj, c)}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF8F5] border border-[#333333]/20 font-mono text-[10px] uppercase text-[#FF5400] cursor-pointer"
                            >
                              <Download className="w-3 h-3" /> PDF
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Invoices */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#333333]/70">
                      Milestone Invoices ({proj.invoices.length})
                    </span>
                    <div className="overflow-x-auto bg-[#F8EEE8] border border-[#333333]/12 rounded-2xl p-3">
                      <table className="w-full text-left font-mono text-xs">
                        <thead>
                          <tr className="text-[10px] uppercase text-[#333333]/60 border-b border-[#333333]/10">
                            <th className="pb-2">Number</th>
                            <th className="pb-2">Milestone</th>
                            <th className="pb-2 text-right">Amount</th>
                            <th className="pb-2 text-right">Status</th>
                            <th className="pb-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {proj.invoices.map((inv) => (
                            <tr key={inv.id} className="border-b border-[#333333]/8">
                              <td className="py-2.5 pr-2 font-bold">{inv.number}</td>
                              <td className="py-2.5 pr-2 font-sans">{inv.label}</td>
                              <td className="py-2.5 pr-2 text-right font-bold tabular-nums">
                                {formatMoney(inv.amount, inv.currency)}
                              </td>
                              <td className="py-2.5 pr-2 text-right uppercase font-bold text-[#FF5400]">
                                {inv.status}
                              </td>
                              <td className="py-2.5 text-right space-x-1.5">
                                {inv.status !== 'paid' && (
                                  <button
                                    onClick={() => handleInvoiceStatus(proj.id, inv.id, 'paid')}
                                    className="px-2.5 py-1 rounded-full bg-[#E6F4EC] text-[#1A7F4B] text-[10px] font-bold uppercase cursor-pointer"
                                  >
                                    Mark Paid
                                  </button>
                                )}
                                <button
                                  onClick={() => downloadInvoiceStatement(proj, inv)}
                                  className="px-2.5 py-1 rounded-full bg-[#FDF8F5] border border-[#333333]/20 text-[10px] uppercase cursor-pointer"
                                >
                                  PDF
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Issue Sequential Invoice Form */}
            <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-extrabold uppercase text-[#333333]">Issue Milestone Invoice (F8)</h3>
              <p className="font-mono text-xs text-[#333333]/65">
                Generates next sequential invoice number (INV-YYYY-NNNN) and notifies client
              </p>
              <form onSubmit={handleCreateInvoice} className="space-y-3">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase text-[#333333]/70">Project</span>
                  <select
                    value={invProjectId}
                    onChange={(e) => setInvProjectId(e.target.value)}
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase text-[#333333]/70">Milestone Label *</span>
                  <input
                    required
                    value={invLabel}
                    onChange={(e) => setInvLabel(e.target.value)}
                    placeholder="Milestone 3 — Final Production Handover (20%)"
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase text-[#333333]/70">Amount *</span>
                  <input
                    required
                    type="number"
                    min={1}
                    value={invAmount}
                    onChange={(e) => setInvAmount(e.target.value)}
                    placeholder="64000"
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase text-[#333333]/70">Due Date *</span>
                  <input
                    required
                    type="date"
                    value={invDueAt}
                    onChange={(e) => setInvDueAt(e.target.value)}
                    className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                  />
                </label>
                <button
                  type="submit"
                  disabled={busy}
                  className="two26-btn-orange w-full justify-center !py-3 text-xs cursor-pointer"
                >
                  Issue Sequential Invoice
                </button>
              </form>
            </div>
          </div>
        )}

        {/* MODULE 6: TASKS, TEAM WORKLOAD & USER GOVERNANCE (F4 & F9) */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* Assign Task */}
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Assign Studio Task (F9)</h2>
                <form onSubmit={handleCreateTask} className="space-y-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Project</span>
                      <select
                        value={taskProjectId}
                        onChange={(e) => setTaskProjectId(e.target.value)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      >
                        {projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Assignee (Team Member)</span>
                      <select
                        value={taskAssigneeEmail}
                        onChange={(e) => setTaskAssigneeEmail(e.target.value)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      >
                        {users
                          .filter((u) => u.role === 'employee' || u.role === 'admin')
                          .map((u) => (
                            <option key={u.id} value={u.email}>
                              {u.name} ({u.role})
                            </option>
                          ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Task Title *</span>
                    <input
                      required
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      placeholder="Implement Razorpay / Stripe webhook reconciliation"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Acceptance Criteria / Spec</span>
                    <textarea
                      rows={2}
                      value={taskDesc}
                      onChange={(e) => setTaskDesc(e.target.value)}
                      placeholder="Verify signature header and idempotent invoice status transition..."
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Priority</span>
                      <select
                        value={taskPriority}
                        onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Due Date</span>
                      <input
                        type="date"
                        value={taskDueDate}
                        onChange={(e) => setTaskDueDate(e.target.value)}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3 py-2.5 text-xs text-[#333333]"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="two26-btn-orange w-full justify-center !py-3 text-xs cursor-pointer"
                  >
                    Assign Task to Workbench
                  </button>
                </form>
              </div>

              {/* Provision Employee Account */}
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Provision Employee Account (F4)</h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Creates a staff account with a temporary password (`mustResetPassword = true`)
                </p>
                <form onSubmit={handleProvisionEmployee} className="space-y-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Employee Full Name *</span>
                    <input
                      required
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      placeholder="Kabir Verma"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Studio Email *</span>
                    <input
                      required
                      type="email"
                      value={empEmail}
                      onChange={(e) => setEmpEmail(e.target.value)}
                      placeholder="kabir@amberflow.space"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Temporary Password *</span>
                    <input
                      required
                      value={empPassword}
                      onChange={(e) => setEmpPassword(e.target.value)}
                      placeholder="TempPass@2026!"
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="two26-btn w-full justify-center !py-3 text-xs cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Provision Employee</span>
                  </button>
                </form>

                {/* Team Workload Table */}
                <div className="pt-4 border-t border-[#333333]/12">
                  <h3 className="font-mono text-xs font-bold uppercase text-[#333333] mb-2">
                    Team Capacity &amp; Logged Effort
                  </h3>
                  <div className="space-y-2">
                    {workload.map((w) => (
                      <div
                        key={w.userId}
                        className="rounded-2xl bg-[#F8EEE8] border border-[#333333]/12 p-3 flex items-center justify-between font-mono text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#333333] block">{w.name}</span>
                          <span className="text-[10px] text-[#333333]/65">{w.email}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[#FF5400] font-bold">{w.activeTasks} active</span> ·{' '}
                          <span className="text-[#1A7F4B]">{w.completedTasks} done</span> ·{' '}
                          <span>{(w.loggedMinutes / 60).toFixed(1)}h</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* User Directory & Instant Lock/Unlock (F4) */}
            <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
              <div>
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">
                  User Directory &amp; Instant Session Lock (F4)
                </h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Locking an account immediately blocks all API and page requests on the very next call
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#333333]/60 border-b border-[#333333]/15">
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Governance Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-[#333333]/10">
                        <td className="py-3 pr-3 font-sans font-bold text-[#333333]">{u.name}</td>
                        <td className="py-3 pr-3 text-[#333333]/80">{u.email}</td>
                        <td className="py-3 pr-3 uppercase font-bold text-[#FF5400]">{u.role}</td>
                        <td className="py-3 pr-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              u.status === 'locked'
                                ? 'bg-[#FDECEB] text-[#C92A2A]'
                                : 'bg-[#E6F4EC] text-[#1A7F4B]'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          {u.id !== viewer.id && (
                            <button
                              disabled={busy}
                              onClick={() => handleToggleUserLock(u)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase cursor-pointer ${
                                u.status === 'locked'
                                  ? 'bg-[#E6F4EC] text-[#1A7F4B] border border-[#1A7F4B]/30'
                                  : 'bg-[#FDECEB] text-[#C92A2A] border border-[#C92A2A]/30'
                              }`}
                            >
                              {u.status === 'locked' ? (
                                <>
                                  <Unlock className="w-3 h-3" /> Unlock User
                                </>
                              ) : (
                                <>
                                  <Lock className="w-3 h-3" /> Lock User
                                </>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 7: AUDIT LOG & STUDIO SETTINGS (F11 & F12) */}
        {activeTab === 'governance' && (
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* Studio Settings */}
            {settings && (
              <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
                <h2 className="text-xl font-extrabold uppercase text-[#333333]">Studio Settings (F12)</h2>
                <form onSubmit={handleSaveSettings} className="space-y-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Legal Entity Name</span>
                      <input
                        value={settings.legalEntityName}
                        onChange={(e) => setSettings({ ...settings, legalEntityName: e.target.value })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">GSTIN / Tax ID</span>
                      <input
                        value={settings.gstin}
                        onChange={(e) => setSettings({ ...settings, gstin: e.target.value })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Studio UPI ID</span>
                      <input
                        value={settings.upiId}
                        onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Default Tax %</span>
                      <input
                        type="number"
                        value={settings.defaultTaxPercent}
                        onChange={(e) => setSettings({ ...settings, defaultTaxPercent: Number(e.target.value) || 0 })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">Bank Account Number</span>
                      <input
                        value={settings.bankAccountNumber}
                        onChange={(e) => setSettings({ ...settings, bankAccountNumber: e.target.value })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase text-[#333333]/70">IFSC / SWIFT</span>
                      <input
                        value={settings.bankIfscOrSwift}
                        onChange={(e) => setSettings({ ...settings, bankIfscOrSwift: e.target.value })}
                        className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase text-[#333333]/70">Governing Law</span>
                    <input
                      value={settings.governingLaw}
                      onChange={(e) => setSettings({ ...settings, governingLaw: e.target.value })}
                      className="mt-1 w-full bg-[#F8EEE8] border border-[#333333]/20 rounded-2xl px-3.5 py-2 text-xs text-[#333333]"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="two26-btn-orange w-full justify-center !py-3 text-xs cursor-pointer"
                  >
                    Save Studio Settings
                  </button>
                </form>
              </div>
            )}

            {/* Immutable Audit Log */}
            <div className="bg-[#FDF8F5] border border-[#333333]/15 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold uppercase text-[#333333]">Immutable Audit Trail (F11)</h2>
                  <p className="font-mono text-xs text-[#333333]/65">Append-only security &amp; operational events</p>
                </div>
                <input
                  value={auditFilter}
                  onChange={(e) => setAuditFilter(e.target.value)}
                  placeholder="Filter action..."
                  className="bg-[#F8EEE8] border border-[#333333]/20 rounded-full px-3.5 py-1.5 font-mono text-xs"
                />
              </div>

              <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
                {auditLogs
                  .filter((a) => !auditFilter || a.action.toLowerCase().includes(auditFilter.toLowerCase()))
                  .map((log) => (
                    <div
                      key={log.id}
                      className="rounded-2xl bg-[#F8EEE8] border border-[#333333]/12 p-3.5 font-mono text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#FF5400] uppercase">{log.action}</span>
                        <span className="text-[10px] text-[#333333]/60">{timeAgo(log.at)}</span>
                      </div>
                      <p className="text-[11px] text-[#333333]/80">
                        Actor: <strong>{log.actorEmail}</strong>
                        {log.targetEmail ? ` → Target: ${log.targetEmail}` : ''}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Document HTML Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#333333]/60 backdrop-blur-sm px-4 py-8"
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
    </main>
  );
}
