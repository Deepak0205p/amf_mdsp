import { randomUUID } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';
import { readJsonStore, writeJsonStore } from '../utils/dataDir';

export interface AuditEntry {
  actorId: string;
  actorRole: string;
  actorName?: string;
  /** e.g. 'user.locked', 'proposal.sent', 'contract.signed', 'invoice.paid' */
  action: string;
  /** e.g. 'user', 'lead', 'proposal', 'project', 'document', 'task', 'invoice' */
  entity: string;
  entityId: string;
  ip?: string;
  meta?: Record<string, unknown>;
}

export interface AuditRecord extends AuditEntry {
  id: string;
  at: string;
}

const AUDIT_FILE = 'audit.json';

function buildSeedAuditLogs(): AuditRecord[] {
  const now = Date.now();
  return [
    {
      id: 'aud_seed_1',
      actorId: 'usr_seed_admin',
      actorRole: 'admin',
      actorName: 'Aarav Mehta',
      action: 'proposal.sent',
      entity: 'proposal',
      entityId: 'prp_seed_1',
      meta: { number: 'PRP-2026-0001', clientEmail: 'client@acme.io' },
      at: new Date(now - 3600 * 1000 * 6).toISOString(),
    },
    {
      id: 'aud_seed_2',
      actorId: 'usr_seed_admin',
      actorRole: 'admin',
      actorName: 'Aarav Mehta',
      action: 'task.assigned',
      entity: 'task',
      entityId: 'tsk_seed_1',
      meta: { assignee: 'Riya Sharma', title: 'Next.js 16 Edge Caching & Core Web Vitals Pass' },
      at: new Date(now - 3600 * 1000 * 14).toISOString(),
    },
    {
      id: 'aud_seed_3',
      actorId: 'usr_seed_admin',
      actorRole: 'admin',
      actorName: 'Aarav Mehta',
      action: 'invoice.issued',
      entity: 'invoice',
      entityId: 'inv_seed_2',
      meta: { number: 'INV-2026-0002', amount: 220000, currency: 'INR' },
      at: new Date(now - 3600 * 1000 * 28).toISOString(),
    },
  ];
}

export async function logAudit(entry: AuditEntry): Promise<void> {
  const record: AuditRecord = {
    id: `aud_${randomUUID()}`,
    ...entry,
    at: new Date().toISOString(),
  };

  try {
    const existing = readJsonStore<AuditRecord[]>(AUDIT_FILE, buildSeedAuditLogs());
    existing.unshift(record);
    writeJsonStore(AUDIT_FILE, existing.slice(0, 250));
  } catch (error) {
    console.warn('Local audit append failed:', error);
  }

  try {
    const db = getFirestoreDb();
    if (db) {
      await db.collection('auditLog').doc(record.id).set(record);
    }
  } catch {
    // Local audit already written
  }
}

export async function listAuditLogs(limit = 100): Promise<AuditRecord[]> {
  const existing = readJsonStore<AuditRecord[]>(AUDIT_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedAuditLogs();
    writeJsonStore(AUDIT_FILE, seeded);
    return seeded.slice(0, limit);
  }
  return existing
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, limit);
}
