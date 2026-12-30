import fs from 'fs';
import path from 'path';
import { getFirestoreDb } from '../firebase/admin';

let cachedDataDir: string | null = null;

/**
 * Resolves a single shared `.data` directory at the monorepo root so that
 * `website/frontend`, `website/portal`, and CLI scripts all read/write the
 * exact same local JSON persistence files.
 */
export function getDataDir(): string {
  if (cachedDataDir) return cachedDataDir;

  if (process.env.DATA_DIR) {
    cachedDataDir = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR);
  } else {
    const cwd = process.cwd();
    const normalized = cwd.replace(/\\/g, '/');
    if (
      normalized.endsWith('/website/frontend') ||
      normalized.endsWith('/website/portal') ||
      normalized.endsWith('/packages/core')
    ) {
      cachedDataDir = path.resolve(/*turbopackIgnore: true*/ cwd, '..', '..', '.data');
    } else {
      cachedDataDir = path.resolve(/*turbopackIgnore: true*/ cwd, '.data');
    }
  }

  if (!fs.existsSync(/*turbopackIgnore: true*/ cachedDataDir)) {
    fs.mkdirSync(cachedDataDir, { recursive: true });
  }
  return cachedDataDir;
}

export function readJsonStore<T>(filename: string, fallback: T): T {
  const dir = getDataDir();
  const filePath = path.join(/*turbopackIgnore: true*/ dir, filename);
  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    fs.writeFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
  try {
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf-8');
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch (error) {
    console.warn(`Failed reading ${filename}, returning fallback:`, error);
    return fallback;
  }
}

export function writeJsonStore<T>(filename: string, data: T): void {
  const dir = getDataDir();
  const filePath = path.join(/*turbopackIgnore: true*/ dir, filename);
  fs.writeFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export type DocPrefix = 'PRP' | 'QUO' | 'AGR' | 'ONB' | 'INV' | 'PRC' | 'DLV' | 'WLC';

interface CounterMap {
  [key: string]: number;
}

/**
 * Generates sequential document numbers (e.g. PRP-2026-0001, INV-2026-0002).
 */
export async function nextSequenceNumber(prefix: DocPrefix): Promise<string> {
  const year = new Date().getFullYear();
  const key = `${prefix}-${year}`;

  const db = getFirestoreDb();
  if (db) {
    const ref = db.collection('counters').doc(key);
    const nextSeq = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const current = snap.exists ? Number(snap.data()?.seq || 0) : 0;
      const next = current + 1;
      tx.set(ref, { id: key, prefix, year, seq: next }, { merge: true });
      return next;
    });
    return `${prefix}-${year}-${String(nextSeq).padStart(4, '0')}`;
  }

  if (process.env.NODE_ENV === 'production' || process.env.REQUIRE_FIRESTORE === 'true') {
    throw new Error(
      'Firestore is unavailable in production; refusing to generate sequence number from local JSON.'
    );
  }

  const counters = readJsonStore<CounterMap>('counters.json', {});
  const nextSeq = (counters[key] || 0) + 1;
  counters[key] = nextSeq;
  writeJsonStore('counters.json', counters);
  return `${prefix}-${year}-${String(nextSeq).padStart(4, '0')}`;
}
