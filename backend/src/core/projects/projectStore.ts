import { createHash, randomUUID } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';
import type { Viewer } from '../auth/guards';
import { nextSequenceNumber, readJsonStore, writeJsonStore } from '../utils/dataDir';
import { logAudit } from '../audit/auditStore';
import type {
  ActivityEvent,
  Contract,
  CreateProjectInput,
  Invoice,
  InvoiceStatus,
  Milestone,
  OnboardingSubmission,
  Project,
} from './types';

const COLLECTION = 'projects';
const PROJECTS_FILE = 'projects.json';

export type { Viewer } from '../auth/guards';

export function makeId(prefix: string): string {
  return `${prefix}_${randomUUID()}`;
}

export function computeContractSha256(params: {
  contractId: string;
  reference: string;
  clauses: string[];
  signedBy: string;
  signedAt: string;
  method: string;
}): string {
  const payload = JSON.stringify({
    contractId: params.contractId,
    reference: params.reference,
    clauses: params.clauses,
    signedBy: params.signedBy,
    signedAt: params.signedAt,
    method: params.method,
  });
  return createHash('sha256').update(payload).digest('hex');
}

function buildSeedProjects(): Project[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  return [
    {
      id: 'prj_seed_1',
      sourceProposalId: 'prp_seed_2',
      clientId: 'usr_seed_client',
      clientName: 'Vikram Singhania',
      clientEmail: 'client@acme.io',
      title: 'Acme Commerce Platform & AI Concierge',
      service: 'Website Development',
      description:
        'Full-stack Next.js 16 headless storefront with sub-second edge caching, editorial design system, and autonomous order-support AI concierge.',
      status: 'in_progress',
      health: 'on_track',
      progress: 62,
      budget: 480000,
      currency: 'INR',
      startDate: iso(-24 * 18),
      targetDate: iso(24 * 25),
      stagingUrl: 'https://staging.acme.amberflow.space',
      repositoryUrl: 'https://github.com/amberflow-studio/acme-commerce',
      team: [
        { id: 'usr_seed_admin', name: 'Aarav Mehta', role: 'Lead Architect' },
        { id: 'usr_seed_employee', name: 'Riya Sharma', role: 'Senior Full-Stack Engineer' },
        { id: 'usr_seed_employee_2', name: 'Kabir Verma', role: 'Product Designer' },
      ],
      milestones: [
        {
          id: 'ms_seed_1',
          title: '01. Architecture Blueprint & Editorial UI System',
          status: 'completed',
          dueDate: iso(-24 * 10),
          completedAt: iso(-24 * 11),
          owner: 'Kabir Verma',
          amount: 140000,
        },
        {
          id: 'ms_seed_2',
          title: '02. Storefront Engine & Edge Checkout Pipeline',
          status: 'completed',
          dueDate: iso(-24 * 2),
          completedAt: iso(-24 * 3),
          owner: 'Riya Sharma',
          amount: 180000,
        },
        {
          id: 'ms_seed_3',
          title: '03. Autonomous AI Concierge &ERP Webhook Sync',
          status: 'in_progress',
          dueDate: iso(24 * 9),
          owner: 'Riya Sharma',
          amount: 100000,
        },
        {
          id: 'ms_seed_4',
          title: '04. Load Testing, Lighthouse 99+ Audit & Production Launch',
          status: 'pending',
          dueDate: iso(24 * 22),
          owner: 'Aarav Mehta',
          amount: 60000,
        },
      ],
      deliverables: [
        {
          id: 'dlv_seed_1',
          title: 'Editorial Design System & Component Tokens (Figma + Storybook)',
          type: 'design',
          status: 'shipped',
          url: 'https://staging.acme.amberflow.space/design-system',
          meta: 'v2.4 · 42 Components',
          createdAt: iso(-24 * 11),
        },
        {
          id: 'dlv_seed_2',
          title: 'Next.js 16 Edge Storefront Staging Build',
          type: 'build',
          status: 'shipped',
          url: 'https://staging.acme.amberflow.space',
          meta: 'LCP 0.7s · CLS 0.00',
          createdAt: iso(-24 * 3),
        },
        {
          id: 'dlv_seed_3',
          title: 'AI Concierge Intent Router & Knowledge Eval Suite',
          type: 'build',
          status: 'in_review',
          url: 'https://staging.acme.amberflow.space/concierge-eval',
          meta: '98.4% grounding accuracy',
          createdAt: iso(-12),
        },
      ],
      activity: [
        {
          id: 'act_seed_1',
          title: 'AI Concierge staging build deployed',
          detail: 'Riya pushed intent router v1.3 with sub-400ms streaming response latency.',
          kind: 'deploy',
          actor: 'Riya Sharma',
          at: iso(-5),
        },
        {
          id: 'act_seed_2',
          title: 'Milestone 02 marked completed',
          detail: 'Storefront Engine & Edge Checkout Pipeline verified by QA.',
          kind: 'milestone',
          actor: 'Aarav Mehta',
          at: iso(-24 * 3),
        },
        {
          id: 'act_seed_3',
          title: 'Invoice INV-2026-0002 issued',
          detail: 'Milestone 02 settlement invoice generated for ₹1,80,000.',
          kind: 'payment',
          actor: 'Amber Flow Studio',
          at: iso(-24 * 2),
        },
      ],
      contracts: [
        {
          id: 'ctr_seed_1',
          title: 'Master Service Agreement — Acme Commerce Platform & AI Concierge',
          reference: 'AGR-2026-0001',
          value: 480000,
          currency: 'INR',
          status: 'awaiting_signature',
          summary:
            'Binding 8-clause Master Service Agreement covering custom Next.js 16 storefront engineering, AI Concierge integration, IP transfer, and milestone payment schedule.',
          clauses: [
            'Scope of Work: Amber Flow Studio shall design, engineer, test, and deploy the Acme Commerce Platform & AI Concierge according to the approved specification.',
            'Payment Schedule: Total fee of INR 4,80,000 is payable across agreed project milestones within 7 calendar days of each milestone invoice.',
            'Change Requests: Any scope addition outside the signed specification will be estimated and approved in writing prior to implementation.',
            'Intellectual Property Assignment: Upon full settlement of milestone invoices, 100% of custom source code, visual assets, and deliverables transfer exclusively to the Client.',
            'Revision Policy: Each design and engineering milestone includes up to two (2) structured revision cycles at no additional cost.',
            'Confidentiality & Data Protection: Both parties shall maintain strict confidentiality over proprietary business data, credentials, and architecture for 24 months.',
            'Termination for Cause: Either party may terminate this agreement with 14 days written notice if a material breach remains uncured; completed milestones remain payable.',
            'Warranty & Governing Law: Includes 30 days of post-launch production warranty. Governed by the laws of India (courts of Jabalpur, MP).',
          ],
          createdAt: iso(-24 * 18),
          effectiveDate: iso(-24 * 18),
        },
      ],
      invoices: [
        {
          id: 'inv_seed_1',
          number: 'INV-2026-0001',
          label: 'Milestone 01 — Architecture & Kickoff Deposit',
          amount: 140000,
          currency: 'INR',
          status: 'paid',
          issuedAt: iso(-24 * 18),
          dueAt: iso(-24 * 11),
          paidAt: iso(-24 * 15),
          milestoneId: 'ms_seed_1',
        },
        {
          id: 'inv_seed_2',
          number: 'INV-2026-0002',
          label: 'Milestone 02 — Storefront Engine & Edge Checkout',
          amount: 180000,
          currency: 'INR',
          status: 'due',
          issuedAt: iso(-24 * 2),
          dueAt: iso(24 * 5),
          milestoneId: 'ms_seed_2',
        },
      ],
      createdAt: iso(-24 * 18),
      updatedAt: iso(-5),
    },
  ];
}

function readLocal(): Project[] {
  const existing = readJsonStore<Project[]>(PROJECTS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedProjects();
    writeJsonStore(PROJECTS_FILE, seeded);
    return seeded;
  }
  return existing;
}

function writeLocal(projects: Project[]): void {
  writeJsonStore(PROJECTS_FILE, projects);
}

function mergeById(lists: Project[][]): Project[] {
  const map = new Map<string, Project>();
  for (const list of lists) {
    for (const item of list) map.set(item.id, item);
  }
  return Array.from(map.values());
}

const warned = new Set<string>();
function warnOnce(key: string, message: string, error: unknown): void {
  if (warned.has(key)) return;
  warned.add(key);
  const detail = error instanceof Error ? error.message : String(error);
  console.warn(`${message} (${detail}) — further occurrences suppressed.`);
}

export async function readAllProjects(): Promise<Project[]> {
  const results: Project[][] = [];

  try {
    const db = getFirestoreDb();
    if (db) {
      const snapshot = await db.collection(COLLECTION).get();
      if (!snapshot.empty) {
        results.push(snapshot.docs.map((doc) => doc.data() as Project));
      }
    }
  } catch (error) {
    warnOnce('projects:firestore-read', 'Firestore projects read failed (using local store):', error);
  }

  try {
    results.push(readLocal());
  } catch (error) {
    warnOnce('projects:local-read', 'Local projects read failed:', error);
  }

  return mergeById(results);
}

export function filterProjectsForViewer(projects: Project[], viewer: Viewer): Project[] {
  const visible = projects.filter((project) => {
    if (viewer.role === 'admin') return true;
    if (viewer.role === 'employee') {
      return project.team?.some(
        (m) => m.id === viewer.userId || m.name.toLowerCase() === viewer.name.toLowerCase()
      );
    }
    return (
      project.clientId === viewer.userId ||
      project.clientEmail.toLowerCase() === viewer.email.toLowerCase()
    );
  });

  return visible.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function listProjectsForViewer(
  viewer: Viewer,
  preloaded?: Project[]
): Promise<Project[]> {
  const projects = preloaded ?? (await readAllProjects());
  return filterProjectsForViewer(projects, viewer);
}

export async function getProjectForViewer(
  id: string,
  viewer: Viewer,
  preloaded?: Project[]
): Promise<Project | null> {
  const projects = preloaded ?? (await readAllProjects());
  const project = projects.find((p) => p.id === id);
  if (!project) return null;
  if (
    viewer.role !== 'admin' &&
    project.clientId !== viewer.userId &&
    project.clientEmail.toLowerCase() !== viewer.email.toLowerCase()
  ) {
    return null;
  }
  return project;
}

async function persist(project: Project, mode: 'create' | 'update'): Promise<void> {
  try {
    const db = getFirestoreDb();
    if (db) {
      if (mode === 'create') {
        await db.collection(COLLECTION).doc(project.id).set(project);
      } else {
        await db.collection(COLLECTION).doc(project.id).set(project, { merge: true });
      }
    }
  } catch {
    // Local persistence still runs
  }

  const local = readLocal();
  const index = local.findIndex((p) => p.id === project.id);
  if (index === -1) local.unshift(project);
  else local[index] = project;
  writeLocal(local);
}

export function buildContract(params: {
  title: string;
  value: number;
  currency: string;
  projectTitle: string;
  clientName: string;
  reference?: string;
}): Contract {
  const now = new Date().toISOString();
  return {
    id: makeId('ctr'),
    title: params.title,
    reference:
      params.reference ||
      `AGR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 8999))}`,
    value: params.value,
    currency: params.currency,
    status: 'awaiting_signature',
    summary: `Binding 8-clause Master Service Agreement governing scope, timeline, IP assignment, and commercial terms for ${params.projectTitle}.`,
    clauses: [
      `Scope of Work: Amber Flow Studio shall design, engineer, QA, and deliver ${params.projectTitle} for ${params.clientName} according to the agreed project specification.`,
      `Payment Schedule: Total contract value is payable against the milestone schedule within 7 calendar days of each issued invoice.`,
      `Change Requests: Any scope addition outside the signed specification is quoted and approved in writing before implementation begins.`,
      `Intellectual Property Assignment: Upon full settlement of milestone invoices, 100% of custom code, designs, and final deliverables transfer exclusively to ${params.clientName}.`,
      `Revision Policy: Each milestone includes up to two (2) structured revision cycles before sign-off.`,
      `Confidentiality & Security: Both parties agree to keep all shared commercial, technical, and customer data strictly confidential for 24 months after handover.`,
      `Termination for Cause: Either party may terminate this engagement with 14 days written notice if a material breach remains uncured; work completed to date remains payable.`,
      `Warranty & Governing Law: Includes 30 days of post-launch production support. Governed by the laws of India (courts of Jabalpur, MP).`,
    ],
    createdAt: now,
    effectiveDate: now,
  };
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const now = new Date().toISOString();
  const id = makeId('prj');
  const clientEmail = input.clientEmail.toLowerCase().trim();

  const defaultMilestones =
    input.milestones && input.milestones.length > 0
      ? input.milestones
      : [
          { title: '01. Discovery, Architecture & Visual Blueprint' },
          { title: '02. Core Engineering & Interactive Systems Build' },
          { title: '03. QA, Performance Optimization & Production Handover' },
        ];

  const milestones: Milestone[] = defaultMilestones.map((m, index) => ({
    id: makeId('ms'),
    title: m.title,
    status: index === 0 ? 'in_progress' : 'pending',
    dueDate: m.dueDate,
    amount: m.amount,
  }));

  const agrNumber = await nextSequenceNumber('AGR');

  const project: Project = {
    id,
    ...(input.sourceProposalId ? { sourceProposalId: input.sourceProposalId } : {}),
    clientId: input.clientId || '',
    clientName: input.clientName?.trim() || clientEmail.split('@')[0],
    clientEmail,
    title: input.title.trim(),
    service: input.service,
    description: input.description?.trim(),
    status: 'discovery',
    health: 'on_track',
    progress: 15,
    budget: Number(input.budget) || 0,
    currency: input.currency || 'INR',
    startDate: input.startDate,
    targetDate: input.targetDate,
    stagingUrl: input.stagingUrl,
    team: [
      { id: 'usr_seed_admin', name: 'Aarav Mehta', role: 'Lead Architect' },
      { id: 'usr_seed_employee', name: 'Riya Sharma', role: 'Senior Full-Stack Engineer' },
    ],
    milestones,
    deliverables: [],
    activity: [
      {
        id: makeId('act'),
        title: 'Project workspace created',
        detail: 'Kickoff documents and Master Service Agreement prepared for signature.',
        kind: 'milestone',
        actor: 'Amber Flow Studio',
        at: now,
      },
    ],
    contracts: [],
    invoices: [],
    createdAt: now,
    updatedAt: now,
  };

  if (input.createContract !== false) {
    project.contracts.push(
      buildContract({
        title: input.contractTitle || `Master Service Agreement — ${project.title}`,
        value: Number(input.contractValue) || Number(input.budget) || 0,
        currency: project.currency,
        projectTitle: project.title,
        clientName: project.clientName,
        reference: agrNumber,
      })
    );
  }

  await persist(project, 'create');
  return project;
}

export async function signContract(params: {
  projectId: string;
  contractId: string;
  viewer: Viewer;
  method: 'draw' | 'type';
  signatureValue: string;
  signedBy: string;
  consent: string;
  ip?: string;
  userAgent?: string;
}): Promise<{ project: Project; contract: Contract } | { error: string; status: number }> {
  const project = await getProjectForViewer(params.projectId, params.viewer);
  if (!project) return { error: 'Project not found.', status: 404 };

  const contract = project.contracts.find((c) => c.id === params.contractId);
  if (!contract) return { error: 'Contract not found.', status: 404 };
  if (contract.status === 'signed') return { error: 'This contract is already signed.', status: 409 };

  if (!params.signedBy || params.signedBy.trim().length < 2) {
    return { error: 'Please enter your full legal name to sign.', status: 400 };
  }
  if (!params.signatureValue) return { error: 'Signature is required.', status: 400 };

  const signedAt = new Date().toISOString();
  const contentSha256 = computeContractSha256({
    contractId: contract.id,
    reference: contract.reference,
    clauses: contract.clauses,
    signedBy: params.signedBy.trim(),
    signedAt,
    method: params.method,
  });

  contract.status = 'signed';
  contract.signature = {
    method: params.method,
    value: params.signatureValue,
    signedBy: params.signedBy.trim(),
    signedAt,
    ip: params.ip,
    userAgent: params.userAgent,
    consent: params.consent,
    contentSha256,
    sha256: contentSha256,
    countersignedBy: 'Amber Flow Studio — Authorized Signatory',
    countersignedAt: signedAt,
  };

  if (project.status === 'discovery') {
    project.status = 'kickoff';
  }

  project.activity.unshift({
    id: makeId('act'),
    title: `Agreement executed & countersigned — ${contract.reference}`,
    detail: `Signed by ${params.signedBy.trim()} (SHA-256: ${contentSha256.slice(0, 12)}…). Project moved to Kickoff.`,
    kind: 'contract',
    actor: params.signedBy.trim(),
    at: signedAt,
  });
  project.updatedAt = signedAt;

  await persist(project, 'update');

  await logAudit({
    actorId: params.viewer.userId,
    actorRole: params.viewer.role,
    actorName: params.viewer.name,
    action: 'contract.signed',
    entity: 'contract',
    entityId: contract.id,
    ip: params.ip,
    meta: {
      projectId: project.id,
      reference: contract.reference,
      signedBy: params.signedBy.trim(),
      contentSha256,
    },
  });

  return { project, contract };
}

export async function submitProjectOnboarding(
  projectId: string,
  viewer: Viewer,
  input: Partial<OnboardingSubmission>
): Promise<Project | { error: string; status: number }> {
  const project = await getProjectForViewer(projectId, viewer);
  if (!project) return { error: 'Project not found.', status: 404 };

  const now = new Date().toISOString();
  const legalName = (input.legalName || input.legalBusinessName || project.clientName).trim();
  const signatoryName = (input.signatoryName || input.decisionMakerName || viewer.name).trim();
  const signatoryTitle = (input.signatoryTitle || input.decisionMakerRole || 'Director').trim();
  const brandGuidelinesUrl = (input.brandGuidelinesUrl || input.brandGuidelinesStatus || '').trim();
  const domainRegistrarInfo = (input.domainRegistrarInfo || input.domainDnsAccess || '').trim();
  const repoOrgHandle = (input.repoOrgHandle || input.hostingCloudAccess || '').trim();
  const commsSlackEmail = (input.commsSlackEmail || input.preferredCommsChannel || project.clientEmail).trim();
  const targetLaunchWindow = (input.targetLaunchWindow || input.contentReadiness || project.targetDate).trim();

  project.onboarding = {
    legalName,
    taxId: (input.taxId || '27AABCA9981K1Z5').trim(),
    billingAddress: (input.billingAddress || '').trim(),
    signatoryName,
    signatoryTitle,
    brandGuidelinesUrl,
    domainRegistrarInfo,
    repoOrgHandle,
    commsSlackEmail,
    targetLaunchWindow,
    legalBusinessName: legalName,
    decisionMakerName: signatoryName,
    decisionMakerRole: signatoryTitle,
    brandGuidelinesStatus: brandGuidelinesUrl,
    domainDnsAccess: domainRegistrarInfo,
    hostingCloudAccess: repoOrgHandle,
    analyticsAccess: (input.analyticsAccess || 'Configured').trim(),
    contentReadiness: targetLaunchWindow,
    preferredCommsChannel: commsSlackEmail,
    additionalNotes: (input.additionalNotes || '').trim(),
    completedAt: now,
    submittedAt: now,
    submittedBy: viewer.name,
  };

  project.activity.unshift({
    id: makeId('act'),
    title: 'Client Onboarding Form submitted',
    detail: `Brand assets, access credentials, and stakeholder details recorded by ${viewer.name}.`,
    kind: 'message',
    actor: viewer.name,
    at: now,
  });
  project.updatedAt = now;

  await persist(project, 'update');

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    action: 'onboarding.submitted',
    entity: 'project',
    entityId: project.id,
    meta: { legalBusinessName: legalName },
  });

  return project;
}

export async function createProjectInvoice(
  projectId: string,
  viewer: Viewer,
  input: { label: string; amount: number; currency?: string; dueAt: string; milestoneId?: string }
): Promise<{ project: Project; invoice: Invoice } | { error: string; status: number }> {
  if (viewer.role !== 'admin') return { error: 'Admin access required.', status: 403 };

  const project = await getProjectForViewer(projectId, viewer);
  if (!project) return { error: 'Project not found.', status: 404 };

  const now = new Date().toISOString();
  const invNumber = await nextSequenceNumber('INV');
  const invoice: Invoice = {
    id: makeId('inv'),
    number: invNumber,
    label: input.label.trim(),
    amount: Math.max(0, Number(input.amount) || 0),
    currency: input.currency || project.currency || 'INR',
    status: 'due',
    issuedAt: now,
    dueAt: input.dueAt,
    milestoneId: input.milestoneId,
  };

  project.invoices.unshift(invoice);
  project.activity.unshift({
    id: makeId('act'),
    title: `Invoice ${invoice.number} issued`,
    detail: `${invoice.label} — ${invoice.currency} ${invoice.amount.toLocaleString('en-IN')}`,
    kind: 'payment',
    actor: viewer.name,
    at: now,
  });
  project.updatedAt = now;

  await persist(project, 'update');

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    action: 'invoice.created',
    entity: 'invoice',
    entityId: invoice.id,
    meta: { number: invoice.number, amount: invoice.amount, currency: invoice.currency },
  });

  return { project, invoice };
}

export async function updateProjectInvoiceStatus(
  projectId: string,
  viewer: Viewer,
  invoiceId: string,
  status: InvoiceStatus
): Promise<Project | { error: string; status: number }> {
  const project = await getProjectForViewer(projectId, viewer);
  if (!project) return { error: 'Project not found.', status: 404 };

  const invoice = project.invoices.find((i) => i.id === invoiceId);
  if (!invoice) return { error: 'Invoice not found.', status: 404 };

  const now = new Date().toISOString();

  if (viewer.role !== 'admin') {
    if (status === 'viewed') {
      invoice.viewedAt = now;
      await persist(project, 'update');
      return project;
    }
    return { error: 'Admin access required to change settlement status.', status: 403 };
  }

  invoice.status = status;
  if (status === 'paid') {
    invoice.paidAt = now;
  }

  project.activity.unshift({
    id: makeId('act'),
    title: `Invoice ${invoice.number} marked ${status}`,
    detail: invoice.label,
    kind: 'payment',
    actor: viewer.name,
    at: now,
  });
  project.updatedAt = now;

  await persist(project, 'update');

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    action: `invoice.${status}`,
    entity: 'invoice',
    entityId: invoice.id,
    meta: { number: invoice.number, projectId: project.id },
  });

  return project;
}

export async function updateMilestoneStatus(
  projectId: string,
  viewer: Viewer,
  milestoneId: string,
  status: Milestone['status']
): Promise<Project | { error: string; status: number }> {
  if (viewer.role !== 'admin') return { error: 'Admin access required.', status: 403 };

  const project = await getProjectForViewer(projectId, viewer);
  if (!project) return { error: 'Project not found.', status: 404 };

  const milestone = project.milestones.find((m) => m.id === milestoneId);
  if (!milestone) return { error: 'Milestone not found.', status: 404 };

  const now = new Date().toISOString();
  milestone.status = status;
  if (status === 'completed') milestone.completedAt = now;
  else delete milestone.completedAt;

  const total = project.milestones.length || 1;
  const weight: Record<Milestone['status'], number> = {
    completed: 100,
    in_progress: 50,
    blocked: 25,
    pending: 0,
  };
  const completedWeight = project.milestones.reduce((sum, m) => sum + weight[m.status], 0);
  project.progress = Math.min(100, Math.round(completedWeight / total));

  if (project.progress === 100) project.status = 'review';
  else if ((project.status === 'discovery' || project.status === 'kickoff') && project.progress > 0) {
    project.status = 'in_progress';
  }

  project.activity.unshift({
    id: makeId('act'),
    title: `Milestone moved to ${status.replace('_', ' ')}`,
    detail: milestone.title,
    kind: 'milestone',
    actor: viewer.name,
    at: now,
  });
  project.updatedAt = now;

  await persist(project, 'update');

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    action: 'milestone.updated',
    entity: 'milestone',
    entityId: milestone.id,
    meta: { projectId: project.id, title: milestone.title, status },
  });

  return project;
}

export function buildActivityFeed(
  projects: Project[],
  limit = 10
): Array<ActivityEvent & { projectTitle: string; projectId: string }> {
  return projects
    .flatMap((p) => p.activity.map((a) => ({ ...a, projectTitle: p.title, projectId: p.id })))
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, limit);
}

export async function listActivityForViewer(
  viewer: Viewer,
  limit = 10,
  preloaded?: Project[]
): Promise<Array<ActivityEvent & { projectTitle: string; projectId: string }>> {
  const projects = preloaded ?? (await listProjectsForViewer(viewer));
  return buildActivityFeed(projects, limit);
}
