// Shared project / contract types — safe to import from client AND server code.
// (No node-only imports here: this file is used by dashboard client components.)

export type ProjectStatus = 'discovery' | 'in_progress' | 'review' | 'launched' | 'paused';
export type HealthStatus = 'on_track' | 'at_risk' | 'blocked';
export type MilestoneStatus = 'completed' | 'in_progress' | 'pending' | 'blocked';
export type ContractStatus = 'draft' | 'awaiting_signature' | 'signed' | 'declined';
export type InvoiceStatus = 'paid' | 'due' | 'overdue';
export type DeliverableStatus = 'shipped' | 'in_review' | 'building';
export type ActivityKind = 'deploy' | 'design' | 'meeting' | 'milestone' | 'payment' | 'contract' | 'message';

export interface Milestone {
  id: string;
  title: string;
  status: MilestoneStatus;
  dueDate?: string;
  completedAt?: string;
  owner?: string;
  note?: string;
}

export interface Deliverable {
  id: string;
  title: string;
  type: 'design' | 'build' | 'report' | 'asset' | 'doc';
  status: DeliverableStatus;
  url?: string;
  meta?: string;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  title: string;
  detail?: string;
  kind: ActivityKind;
  actor?: string;
  at: string;
}

export interface ContractSignature {
  method: 'draw' | 'type';
  value: string; // PNG data URL (draw) or plain text (type)
  signedBy: string;
  signedAt: string;
  ip?: string;
  userAgent?: string;
  consent: string;
}

export interface Contract {
  id: string;
  title: string;
  reference: string;
  value: number;
  currency: string;
  status: ContractStatus;
  summary: string;
  clauses: string[];
  createdAt: string;
  effectiveDate?: string;
  signedCopyUrl?: string;
  signature?: ContractSignature;
}

export interface Invoice {
  id: string;
  number: string;
  label: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}

export interface Project {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  title: string;
  service: string;
  description?: string;
  status: ProjectStatus;
  health: HealthStatus;
  progress: number;
  budget: number;
  currency: string;
  startDate: string;
  targetDate: string;
  stagingUrl?: string;
  repositoryUrl?: string;
  team: TeamMember[];
  milestones: Milestone[];
  deliverables: Deliverable[];
  activity: ActivityEvent[];
  contracts: Contract[];
  invoices: Invoice[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectInput {
  clientEmail: string;
  clientName?: string;
  /** Set when the client already has an account; resolved server-side. */
  clientId?: string;
  title: string;
  service: string;
  description?: string;
  budget: number;
  currency: string;
  startDate: string;
  targetDate: string;
  stagingUrl?: string;
  milestones?: Array<{ title: string; dueDate?: string }>;
  createContract?: boolean;
  contractValue?: number;
  contractTitle?: string;
}

export const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'AI Agents',
  'AI Automation',
  'UI/UX Design',
  'Branding',
  'Video Production',
  'SEO & Performance',
] as const;

export const CURRENCY_SYMBOL: Record<string, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AED: 'د.إ',
};

export function formatMoney(amount: number, currency = 'INR'): string {
  const symbol = CURRENCY_SYMBOL[currency] || '';
  try {
    const formatted = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(amount);
    return `${symbol}${formatted}`;
  } catch {
    return `${symbol}${amount}`;
  }
}

export function formatDate(value?: string): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function daysUntil(value?: string): number | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const diff = date.getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function timeAgo(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(value);
}
