import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';

export interface AuditEntry {
  actorId: string;
  actorRole: string;
  /** e.g. 'user.locked', 'user.unlocked', 'employee.created' */
  action: string;
  /** e.g. 'user' */
  entity: string;
  entityId: string;
  ip?: string;
  meta?: Record<string, unknown>;
}

export interface AuditRecord extends AuditEntry {
  id: string;
  at: string;
}

const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR || '.data');
const AUDIT_FILE = path.join(DATA_DIR, 'audit.json');

function appendLocal(record: AuditRecord): void {
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const existing: AuditRecord[] = fs.existsSync(AUDIT_FILE)
      ? JSON.parse(fs.readFileSync(AUDIT_FILE, 'utf-8') || '[]')
      : [];
    existing.push(record);
    fs.writeFileSync(AUDIT_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (error) {
    console.warn('Local audit append failed:', error);
  }
}

/**
 * Append-only audit trail (Firestore `auditLog` collection; local `.data`
 * fallback in dev). Never throws — auditing must not break the action itself,
 * failures are logged instead.
 */
export async function logAudit(entry: AuditEntry): Promise<void> {
  const record: AuditRecord = {
    id: `aud_${randomUUID()}`,
    ...entry,
    at: new Date().toISOString(),
  };

  try {
    const db = getFirestoreDb();
    if (db) {
      await db.collection('auditLog').doc(record.id).set(record);
      return;
    }
  } catch (error) {
    console.warn('Firestore audit write failed, using local fallback:', error);
  }

  appendLocal(record);
}
