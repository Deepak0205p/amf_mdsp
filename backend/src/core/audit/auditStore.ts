import { randomUUID } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';
import { readJsonStore, writeJsonStore } from '../utils/dataDir';

export interface AuditEntry {
  actorId: string;
  actorRole: string;
  actorName?: string;
  actorEmail?: string;
  targetUserId?: string;
  targetEmail?: string;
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
  actorEmail: string;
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
      actorEmail: 'admin@amberflow.space',
      targetEmail: 'client@acme.io',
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
      actorEmail: 'admin@amberflow.space',
      targetEmail: 'dev@amberflow.space',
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
      actorEmail: 'admin@amberflow.space',
      targetEmail: 'client@acme.io',
      action: 'invoice.issued',
      entity: 'invoice',
      entityId: 'inv_seed_2',
      meta: { number: 'INV-2026-0002', amount: 180000, currency: 'INR' },
      at: new Date(now - 3600 * 1000 * 28).toISOString(),
    },
  ];
}

export async function logAudit(entry: AuditEntry): Promise<void> {
  const metaEmail =
    typeof entry.meta?.email === 'string'
      ? entry.meta.email
      : typeof entry.meta?.clientEmail === 'string'
        ? entry.meta.clientEmail
        : undefined;
  const record: AuditRecord = {
    id: `aud_${randomUUID()}`,
    ...entry,
    actorEmail: entry.actorEmail || entry.actorName || entry.actorRole || 'system',
    ...(entry.targetEmail || metaEmail ? { targetEmail: entry.targetEmail || metaEmail } : {}),
    at: new Date().toISOString(),
  };

  const db = getFirestoreDb();
  if (db) {
    await db.collection('auditLog').doc(record.id).set(record);
    return;
  }

  if (process.env.NODE_ENV === 'production' || process.env.REQUIRE_FIRESTORE === 'true') {
    throw new Error(
      'Firestore is unavailable in production; refusing to write audit log to local JSON.'
    );
  }

  try {
    const existing = readJsonStore<AuditRecord[]>(AUDIT_FILE, buildSeedAuditLogs());
    existing.unshift(record);
    writeJsonStore(AUDIT_FILE, existing.slice(0, 250));
  } catch (error) {
    console.warn('Local audit append failed:', error);
  }
}

export async function listAuditLogs(limit = 100): Promise<AuditRecord[]> {
  const db = getFirestoreDb();
  if (db) {
    const snap = await db.collection('auditLog').orderBy('at', 'desc').limit(limit).get();
    return snap.docs.map((doc) => {
      const r = doc.data() as AuditRecord;
      return {
        ...r,
        actorEmail: r.actorEmail || r.actorName || r.actorRole || 'system',
      };
    });
  }

  if (process.env.NODE_ENV === 'production' || process.env.REQUIRE_FIRESTORE === 'true') {
    throw new Error(
      'Firestore is unavailable in production; refusing to read audit logs from local JSON.'
    );
  }

  const existing = readJsonStore<AuditRecord[]>(AUDIT_FILE, []);
  const rows = existing.length === 0 ? buildSeedAuditLogs() : existing;
  if (existing.length === 0) {
    writeJsonStore(AUDIT_FILE, rows);
  }
  return rows
    .map((r) => ({
      ...r,
      actorEmail: r.actorEmail || r.actorName || r.actorRole || 'admin@amberflow.space',
    }))
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, limit);
}
