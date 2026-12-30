#!/usr/bin/env node
/**
 * Non-destructive migration from local `.data/*.json` files to Cloud Firestore.
 *
 * Guarantees:
 * - Uses `docRef.create(data)` so it NEVER overwrites an existing Firestore doc.
 * - On ALREADY_EXISTS (code 6), fetches the existing Firestore doc, compares it
 *   against the local record, and if they differ records BOTH versions (`local`
 *   and `firestore`) in a conflict report JSON file so you can choose manually.
 * - Skips `pending_otps.json` (ephemeral OTP codes).
 * - For `counters.json`, updates Firestore inside a transaction ONLY when
 *   `localSeq > firestoreSeq` (otherwise reports a conflict/skip).
 *
 * Usage:
 *   node scripts/migrate-to-firestore.mjs --data-dir ./.data --dry-run
 *   node scripts/migrate-to-firestore.mjs --data-dir ./.data --report conflicts.json
 */
import fs from 'fs';
import path from 'path';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const dataDir = path.resolve(process.cwd(), getArg('--data-dir', '.data'));
const reportPath = path.resolve(
  process.cwd(),
  getArg('--report', `migration-conflicts-${Date.now()}.json`)
);

const COLLECTIONS = [
  { file: 'users.json', collection: 'users', idField: 'id' },
  { file: 'projects.json', collection: 'projects', idField: 'id' },
  { file: 'audit.json', collection: 'auditLog', idField: 'id' },
  { file: 'leads.json', collection: 'leads', idField: 'id' },
  { file: 'proposals.json', collection: 'proposals', idField: 'id' },
  { file: 'templates.json', collection: 'templates', idField: 'id' },
  { file: 'documents.json', collection: 'documents', idField: 'id' },
  { file: 'tasks.json', collection: 'tasks', idField: 'id' },
  { file: 'notifications.json', collection: 'notifications', idField: 'id' },
];

function initDb() {
  if (getApps().length > 0) return getFirestore(getApps()[0]);
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.GCLOUD_PROJECT;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (process.env.FIRESTORE_EMULATOR_HOST) {
    initializeApp({ projectId: projectId || 'amberflow-emulator-test' });
    return getFirestore();
  }
  if (projectId && clientEmail && privateKey) {
    initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
    return getFirestore();
  }
  throw new Error(
    'Missing Firestore credentials. Set FIRESTORE_EMULATOR_HOST (for emulator) or FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.'
  );
}

function stableStringify(obj) {
  if (obj === null || typeof obj !== 'object') return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(stableStringify).join(',')}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(',')}}`;
}

function isAlreadyExists(err) {
  return err?.code === 6 || /ALREADY_EXISTS/i.test(String(err?.message || ''));
}

async function main() {
  const db = initDb();
  const summary = { dryRun, dataDir, created: 0, identical: 0, conflicts: 0, skipped: 0, errors: 0 };
  const conflicts = [];

  for (const { file, collection, idField } of COLLECTIONS) {
    const fullPath = path.join(dataDir, file);
    if (!fs.existsSync(fullPath)) {
      summary.skipped += 1;
      continue;
    }
    const items = JSON.parse(fs.readFileSync(fullPath, 'utf-8') || '[]');
    for (const item of items) {
      const docId = item?.[idField];
      if (!docId) {
        summary.errors += 1;
        conflicts.push({ collection, docId: null, reason: 'missing_id', local: item, firestore: null });
        continue;
      }
      const ref = db.collection(collection).doc(String(docId));
      if (dryRun) {
        const snap = await ref.get();
        if (!snap.exists) {
          summary.created += 1;
        } else {
          const existing = snap.data();
          if (stableStringify(existing) === stableStringify(item)) {
            summary.identical += 1;
          } else {
            summary.conflicts += 1;
            conflicts.push({ collection, docId, reason: 'differs', local: item, firestore: existing });
          }
        }
        continue;
      }

      try {
        await ref.create(item);
        summary.created += 1;
      } catch (err) {
        if (!isAlreadyExists(err)) throw err;
        const existing = (await ref.get()).data();
        if (stableStringify(existing) === stableStringify(item)) {
          summary.identical += 1;
        } else {
          summary.conflicts += 1;
          conflicts.push({ collection, docId, reason: 'differs', local: item, firestore: existing });
        }
      }
    }
  }

  // Single-doc settings.json -> settings/defaults
  const settingsPath = path.join(dataDir, 'settings.json');
  if (fs.existsSync(settingsPath)) {
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf-8'));
    const ref = db.collection('settings').doc('defaults');
    if (dryRun) {
      const snap = await ref.get();
      if (!snap.exists) summary.created += 1;
      else if (stableStringify(snap.data()) === stableStringify(settings)) summary.identical += 1;
      else {
        summary.conflicts += 1;
        conflicts.push({ collection: 'settings', docId: 'defaults', reason: 'differs', local: settings, firestore: snap.data() });
      }
    } else {
      try {
        await ref.create(settings);
        summary.created += 1;
      } catch (err) {
        if (!isAlreadyExists(err)) throw err;
        const existing = (await ref.get()).data();
        if (stableStringify(existing) === stableStringify(settings)) summary.identical += 1;
        else {
          summary.conflicts += 1;
          conflicts.push({ collection: 'settings', docId: 'defaults', reason: 'differs', local: settings, firestore: existing });
        }
      }
    }
  }

  // counters.json -> counters/{key} (advance only if localSeq > firestoreSeq)
  const countersPath = path.join(dataDir, 'counters.json');
  if (fs.existsSync(countersPath)) {
    const counters = JSON.parse(fs.readFileSync(countersPath, 'utf-8') || '{}');
    for (const [key, localSeqRaw] of Object.entries(counters)) {
      const localSeq = Number(localSeqRaw) || 0;
      const [prefix, yearStr] = key.split('-');
      const year = Number(yearStr) || new Date().getFullYear();
      const ref = db.collection('counters').doc(key);

      if (dryRun) {
        const snap = await ref.get();
        if (!snap.exists || localSeq > Number(snap.data()?.seq || 0)) summary.created += 1;
        else summary.identical += 1;
        continue;
      }

      await db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        const existingSeq = snap.exists ? Number(snap.data()?.seq || 0) : -1;
        if (!snap.exists) {
          tx.create(ref, { id: key, prefix, year, seq: localSeq });
          summary.created += 1;
        } else if (localSeq > existingSeq) {
          tx.update(ref, { seq: localSeq });
          summary.created += 1;
        } else if (localSeq < existingSeq) {
          summary.conflicts += 1;
          conflicts.push({
            collection: 'counters',
            docId: key,
            reason: 'firestore_ahead_of_local',
            local: { seq: localSeq },
            firestore: snap.data(),
          });
        } else {
          summary.identical += 1;
        }
      });
    }
  }

  if (conflicts.length > 0) {
    fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), summary, conflicts }, null, 2), 'utf-8');
  }

  console.log(JSON.stringify({ summary, reportWritten: conflicts.length > 0 ? reportPath : null }, null, 2));
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
