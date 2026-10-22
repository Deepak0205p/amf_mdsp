import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';
import type { Viewer } from '../auth/guards';
import type {
  ActivityEvent,
  Contract,
  CreateProjectInput,
  Milestone,
  Project,
} from './types';

const COLLECTION = 'projects';
const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR || '.data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

export type { Viewer } from '../auth/guards';

export function makeId(prefix: string): string {
  return `${prefix}_${randomUUID()}`;
}

/* ------------------------------------------------------------------ */
/* Local JSON fallback store (mirrors lib/auth/userStore.ts pattern)   */
/* ------------------------------------------------------------------ */

function ensureDataFile() {
  if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readLocal(): Project[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(PROJECTS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (error) {
    console.error('Error reading projects store:', error);
    return [];
  }
}

function writeLocal(projects: Project[]): void {
  ensureDataFile();
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

function mergeById(lists: Project[][]): Project[] {
  const map = new Map<string, Project>();
  for (const list of lists) {
    for (const item of list) map.set(item.id, item);
  }
  return Array.from(map.values());
}

/* ------------------------------------------------------------------ */
/* Reads                                                               */
/* ------------------------------------------------------------------ */

// Firestore may be unconfigured locally; warn once instead of on every poll.
const warned = new Set<string>();
function warnOnce(key: string, message: string, error: unknown): void {
  if (warned.has(key)) return;
  warned.add(key);
  const detail = error instanceof Error ? error.message : String(error);
  console.warn(`${message} (${detail}) — further occurrences suppressed.`);
}

/**
 * Single source read: Firestore + local JSON fallback merged by id.
 * Callers should fetch once per request and reuse the result.
 */
export async function readAllProjects(): Promise<Project[]> {
  const results: Project[][] = [];

  try {
    const db = getFirestoreDb();
    if (db) {
      const snapshot = await db.collection(COLLECTION).get();
      results.push(snapshot.docs.map((doc) => doc.data() as Project));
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

/** Applies environment, role and ownership rules, then sorts newest-first. */
export function filterProjectsForViewer(projects: Project[], viewer: Viewer): Project[] {
  const visible = projects.filter((project) => {
    if (viewer.role === 'admin') return true;
    return (
      project.clientId === viewer.userId ||
      project.clientEmail.toLowerCase() === viewer.email.toLowerCase()
    );
  });

  return visible.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/** Admins see everything, clients only see projects assigned to them. */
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

/* ------------------------------------------------------------------ */
/* Writes                                                              */
/* ------------------------------------------------------------------ */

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
  } catch (error) {
    console.warn('[Firebase Firestore] Failed to write project:', error instanceof Error ? error.message : error);
  }

  const local = readLocal();
  const index = local.findIndex((p) => p.id === project.id);
  if (index === -1) local.push(project);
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
    reference: params.reference || `AF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`,
    value: params.value,
    currency: params.currency,
    status: 'awaiting_signature',
    summary: `Scope, timeline and commercial terms for ${params.projectTitle}.`,
    clauses: [
      `Scope of work covers the agreed deliverables for ${params.projectTitle}, including design, build, QA and handover.`,
      `Total contract value is payable against the milestone schedule; 50% on signing, the remainder on delivery milestones.`,
      `Both parties agree to a change-request process: any scope change is quoted and approved in writing before work begins.`,
      `Amber Flow retains ownership of intermediate tooling; the client receives full rights to final delivered assets on final payment.`,
      `Either party may end the engagement with 14 days written notice; work completed up to that point remains payable.`,
      `Confidentiality: both parties keep shared commercial and technical information private for 24 months after handover.`,
    ],
    createdAt: now,
    effectiveDate: now,
  };
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const now = new Date().toISOString();
  const id = makeId('prj');
  const clientEmail = input.clientEmail.toLowerCase().trim();

  const milestones: Milestone[] = (input.milestones || []).map((m, index) => ({
    id: makeId('ms'),
    title: m.title,
    status: index === 0 ? 'in_progress' : 'pending',
    dueDate: m.dueDate,
  }));

  const project: Project = {
    id,
    clientId: input.clientId || '',
    clientName: input.clientName?.trim() || clientEmail.split('@')[0],
    clientEmail,
    title: input.title.trim(),
    service: input.service,
    description: input.description?.trim(),
    status: 'discovery',
    health: 'on_track',
    progress: 0,
    budget: Number(input.budget) || 0,
    currency: input.currency || 'INR',
    startDate: input.startDate,
    targetDate: input.targetDate,
    stagingUrl: input.stagingUrl,
    team: [],
    milestones,
    deliverables: [],
    activity: [
      {
        id: makeId('act'),
        title: 'Project workspace created',
        detail: 'Kickoff documents and contract prepared for signature.',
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
    return { error: 'Please enter your full name to sign.', status: 400 };
  }
  if (!params.signatureValue) return { error: 'Signature is required.', status: 400 };

  const signedAt = new Date().toISOString();
  contract.status = 'signed';
  contract.signature = {
    method: params.method,
    value: params.signatureValue,
    signedBy: params.signedBy.trim(),
    signedAt,
    ip: params.ip,
    userAgent: params.userAgent,
    consent: params.consent,
  };

  project.activity.unshift({
    id: makeId('act'),
    title: `Contract signed — ${contract.title}`,
    detail: `${contract.reference} countersigned by ${params.signedBy.trim()}.`,
    kind: 'contract',
    actor: params.signedBy.trim(),
    at: signedAt,
  });
  project.updatedAt = signedAt;

  await persist(project, 'update');
  return { project, contract };
}

/** Admin-only: toggle milestone status, which also recalculates project progress. */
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
  else if (project.status === 'discovery' && project.progress > 0) project.status = 'in_progress';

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
  return project;
}

/** Flattens a viewer's projects into a newest-first activity stream. */
export function buildActivityFeed(
  projects: Project[],
  limit = 8
): Array<ActivityEvent & { projectTitle: string; projectId: string }> {
  return projects
    .flatMap((p) => p.activity.map((a) => ({ ...a, projectTitle: p.title, projectId: p.id })))
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, limit);
}

export async function listActivityForViewer(
  viewer: Viewer,
  limit = 8,
  preloaded?: Project[]
): Promise<Array<ActivityEvent & { projectTitle: string; projectId: string }>> {
  const projects = preloaded ?? (await listProjectsForViewer(viewer));
  return buildActivityFeed(projects, limit);
}
