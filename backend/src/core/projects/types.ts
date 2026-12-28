// Shared project, lead, proposal, document, task, and settings types + pure helpers.
// Safe to import from client AND server code (zero node-only imports).

export type ProjectStatus = 'discovery' | 'kickoff' | 'in_progress' | 'review' | 'launched' | 'paused';
export type HealthStatus = 'on_track' | 'at_risk' | 'blocked';
export type MilestoneStatus = 'completed' | 'in_progress' | 'pending' | 'blocked';
export type ContractStatus = 'draft' | 'awaiting_signature' | 'signed' | 'declined';
export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'due' | 'paid' | 'overdue' | 'void';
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
  amount?: number;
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
  contentSha256?: string;
  sha256?: string;
  countersignedBy?: string;
  countersignedAt?: string;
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
  viewedAt?: string;
  milestoneId?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}

export interface OnboardingData {
  legalName: string;
  taxId: string;
  billingAddress: string;
  signatoryName: string;
  signatoryTitle: string;
  brandGuidelinesUrl: string;
  domainRegistrarInfo: string;
  repoOrgHandle: string;
  commsSlackEmail: string;
  targetLaunchWindow: string;
  legalBusinessName?: string;
  decisionMakerName?: string;
  decisionMakerRole?: string;
  brandGuidelinesStatus?: string;
  domainDnsAccess?: string;
  hostingCloudAccess?: string;
  analyticsAccess?: string;
  contentReadiness?: string;
  preferredCommsChannel?: string;
  additionalNotes?: string;
  completedAt?: string;
  submittedAt?: string;
  submittedBy?: string;
}

export type OnboardingSubmission = OnboardingData;

export interface Project {
  id: string;
  sourceProposalId?: string;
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
  onboarding?: OnboardingSubmission;
  createdAt: string;
  updatedAt: string;
}

/** Employee-safe project representation with all financial/commercial fields removed. */
export type RedactedProjectForEmployee = Omit<
  Project,
  'budget' | 'currency' | 'contracts' | 'invoices'
> & {
  milestones: Array<Omit<Milestone, 'amount'>>;
};

export interface CreateProjectInput {
  clientEmail: string;
  clientName?: string;
  clientId?: string;
  sourceProposalId?: string;
  title: string;
  service: string;
  description?: string;
  budget: number;
  currency: string;
  startDate: string;
  targetDate: string;
  stagingUrl?: string;
  milestones?: Array<{ title: string; dueDate?: string; amount?: number }>;
  createContract?: boolean;
  contractValue?: number;
  contractTitle?: string;
}

/* ------------------------------------------------------------------ */
/* Leads & Sheet Sync Types (F1 & F2)                                 */
/* ------------------------------------------------------------------ */

export type LeadStatus =
  | 'new'
  | 'triaged'
  | 'contacted'
  | 'qualified'
  | 'proposal_sent'
  | 'converted'
  | 'won'
  | 'lost'
  | 'archived'
  | 'spam';

export interface LeadNote {
  id: string;
  author: string;
  body: string;
  text: string;
  at: string;
  createdAt: string;
}

export interface LeadFormPayload {
  fullName: string;
  email: string;
  companyName?: string;
  phone?: string;
  country?: string;
  state?: string;
  district?: string;
  postalCode?: string;
  fullAddress?: string;
  services: string[];
  projectTitle: string;
  projectScope: string;
  targetAudience?: string;
  budgetRange: string;
  desiredTimeline: string;
  referralSource?: string;
  submittedAt: string;
}

export interface Lead {
  id: string;
  dedupeKey: string;
  source: 'web_form' | 'sheet_project' | 'sheet_call' | 'google_sheets' | 'website';
  sheetRowIndex?: number;
  form: LeadFormPayload;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  summary: string;
  budgetRange: string;
  currency: string;
  createdAt: string;
  status: LeadStatus;
  notes: LeadNote[];
  linkedUserId?: string;
  linkedProposalId?: string;
  fetchedAt: string;
  updatedAt: string;
}

export type LeadRecord = Lead;

/* ------------------------------------------------------------------ */
/* Proposals Types (F3)                                               */
/* ------------------------------------------------------------------ */

export type ProposalStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'expired';

export interface ProposalItem {
  id: string;
  title: string;
  description: string;
  qty: number;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Proposal {
  id: string;
  number: string; // PRP-YYYY-NNNN
  leadId?: string;
  userId?: string;
  clientName: string;
  clientEmail: string;
  companyName?: string;
  clientCompany?: string;
  service?: string;
  title: string;
  scopeSummary: string;
  items: ProposalItem[];
  lineItems: ProposalItem[];
  currency: string;
  subtotal: number;
  taxPct: number;
  taxRatePercent: number;
  taxAmount: number;
  total: number;
  validUntil: string;
  terms: string[];
  status: ProposalStatus;
  sentAt?: string;
  respondedAt?: string;
  projectId?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/* Templates & Documents Types (F5 & F6)                              */
/* ------------------------------------------------------------------ */

export type DocumentType =
  | 'welcome_email'
  | 'quotation'
  | 'agreement'
  | 'onboarding_form'
  | 'invoice'
  | 'pricing_chart'
  | 'deliverables'
  | 'proposal_doc';

export type DocumentStatus = 'draft' | 'sent' | 'viewed' | 'signed' | 'paid' | 'overdue' | 'void';

export interface TemplateField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'date';
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
}

export interface StudioTemplate {
  id: string;
  key: string;
  type: DocumentType;
  name: string;
  version: number;
  subject: string;
  bodyHtml: string;
  fields: TemplateField[];
  requiredFields: string[];
  updatedAt: string;
  updatedBy: string;
}

export type DocumentTemplate = StudioTemplate;

export interface StudioDocument {
  id: string;
  number: string; // QUO/AGR/ONB/INV/PRC/DLV-YYYY-NNNN
  type: DocumentType;
  category: string;
  title: string;
  projectId?: string;
  userId?: string;
  clientName: string;
  clientEmail: string;
  recipientName: string;
  recipientEmail: string;
  templateId: string;
  templateVersion: number;
  data: Record<string, string>;
  renderedHtml: string;
  status: DocumentStatus;
  signature?: ContractSignature;
  createdAt: string;
  sentAt?: string;
  viewedAt?: string;
  paidAt?: string;
  dueDate?: string;
}

export type GeneratedDocument = StudioDocument;

/* ------------------------------------------------------------------ */
/* Tasks & Employee Workbench Types (F9)                              */
/* ------------------------------------------------------------------ */

export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'done';
export type TaskPriority = 'low' | 'normal' | 'medium' | 'high' | 'urgent';

export interface TaskComment {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  text: string;
  at: string;
  createdAt: string;
}

export interface TaskTimeLog {
  id: string;
  userId: string;
  userName: string;
  minutes: number;
  note: string;
  at: string;
}

export interface Task {
  id: string;
  projectId: string;
  projectTitle: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName: string;
  assigneeEmail: string;
  createdBy: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  loggedMinutes: number;
  comments: TaskComment[];
  timeLogs: TaskTimeLog[];
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type StudioTask = Task;

export interface WorkloadSummaryItem {
  userId: string;
  name: string;
  email: string;
  role: string;
  title: string;
  capacityHoursWeek: number;
  openTasks: number;
  activeTasks: number;
  completedTasks: number;
  overdueTasks: number;
  loggedMinutesTotal: number;
  loggedMinutes: number;
}

/* ------------------------------------------------------------------ */
/* Notifications & Settings Types (F10 & F12)                         */
/* ------------------------------------------------------------------ */

export interface AppNotification {
  id: string;
  userId?: string;
  userEmail: string;
  roleTarget?: 'user' | 'employee' | 'admin';
  type: string;
  title: string;
  body: string;
  link: string;
  read: boolean;
  createdAt: string;
}

export interface StudioSettings {
  studioName: string;
  legalEntityName: string;
  studioEmail: string;
  email: string;
  studioPhone: string;
  studioAddress: string;
  gstin: string;
  upiId: string;
  bankDetails: string;
  bankName: string;
  bankAccountNumber: string;
  bankIfscOrSwift: string;
  defaultTaxPct: number;
  defaultTaxPercent: number;
  proposalValidityDays: number;
  governingLaw: string;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/* Pure Domain Helpers (Tested via node:test)                         */
/* ------------------------------------------------------------------ */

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
    const formatted = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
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

/**
 * Pure proposal totals calculator (supports both `qty` and `quantity` item keys).
 */
export function calculateProposalTotals(
  items: Array<{ qty?: number; quantity?: number; unitPrice: number }>,
  taxPct: number
): { subtotal: number; taxAmount: number; total: number } {
  const subtotal = items.reduce((sum, item) => {
    const qty = Math.max(0, Number(item.qty ?? item.quantity) || 0);
    const price = Math.max(0, Number(item.unitPrice) || 0);
    return sum + Math.round(qty * price * 100) / 100;
  }, 0);
  const cleanTaxPct = Math.max(0, Math.min(100, Number(taxPct) || 0));
  const taxAmount = Math.round(((subtotal * cleanTaxPct) / 100) * 100) / 100;
  const total = Math.round((subtotal + taxAmount) * 100) / 100;
  return { subtotal, taxAmount, total };
}

/**
 * Determines whether a lead has breached the 24-hour response SLA.
 * Only `new` leads older than 24 hours breach SLA.
 */
export function isLeadSlaBreached(
  lead: { status: LeadStatus; fetchedAt?: string; createdAt?: string; form?: { submittedAt?: string } },
  nowMs = Date.now()
): boolean {
  if (lead.status !== 'new') return false;
  const refDate = lead.form?.submittedAt || lead.createdAt || lead.fetchedAt || '';
  const ts = new Date(refDate).getTime();
  if (Number.isNaN(ts)) return false;
  return nowMs - ts > 24 * 60 * 60 * 1000;
}

/**
 * Strips all financial fields from a Project before returning to an employee.
 */
export function redactProjectForEmployee(project: Project): RedactedProjectForEmployee {
  const { budget: _b, currency: _c, contracts: _ct, invoices: _inv, ...rest } = project;
  return {
    ...rest,
    milestones: (project.milestones || []).map(({ amount: _a, ...m }) => m),
  };
}

function escapeHtmlValue(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Interpolates `{{variable_key}}` placeholders with HTML-escaped values.
 * Missing variables render as `—`.
 */
export function renderTemplateString(bodyHtml: string, data: Record<string, string>): string {
  return bodyHtml.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_match, key: string) => {
    const raw = data[key];
    if (raw === undefined || raw === null || String(raw).trim() === '') {
      return '—';
    }
    return escapeHtmlValue(String(raw));
  });
}

/**
 * Returns the labels of required template fields that are missing or empty in `data`.
 */
export function findMissingRequiredFields(
  fields: TemplateField[],
  data: Record<string, string>
): string[] {
  return fields
    .filter((f) => f.required && (!data[f.key] || String(data[f.key]).trim() === ''))
    .map((f) => f.label);
}
