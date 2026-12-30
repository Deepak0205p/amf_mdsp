#!/usr/bin/env node
/**
 * Rollback export script: dumps all Firestore collections back to `.data/*.json`
 * format so post-deploy writes are preserved if reverting to local JSON storage.
 *
 * Usage:
 *   node scripts/export-firestore-to-json.mjs --out rollback-export-YYYYMMDD
 */
import fs from 'fs';
import path from 'path';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const args = process.argv.slice(2);
const idx = args.indexOf('--out');
const outDir = path.resolve(
  process.cwd(),
  idx !== -1 && args[idx + 1] ? args[idx + 1] : `rollback-export-${Date.now()}`
);

const COLLECTIONS = [
  { file: 'users.json', collection: 'users' },
  { file: 'projects.json', collection: 'projects' },
  { file: 'audit.json', collection: 'auditLog' },
  { file: 'leads.json', collection: 'leads' },
  { file: 'proposals.json', collection: 'proposals' },
  { file: 'templates.json', collection: 'templates' },
  { file: 'documents.json', collection: 'documents' },
  { file: 'tasks.json', collection: 'tasks' },
  { file: 'notifications.json', collection: 'notifications' },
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
    'Missing Firestore credentials. Set FIRESTORE_EMULATOR_HOST or FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.'
  );
}

async function main() {
  const db = initDb();
  fs.mkdirSync(outDir, { recursive: true });
  const counts = {};

  for (const { file, collection } of COLLECTIONS) {
    const snap = await db.collection(collection).get();
    const docs = snap.docs.map((d) => d.data());
    fs.writeFileSync(path.join(outDir, file), JSON.stringify(docs, null, 2), 'utf-8');
    counts[file] = docs.length;
  }

  const settingsSnap = await db.collection('settings').doc('defaults').get();
  if (settingsSnap.exists) {
    fs.writeFileSync(path.join(outDir, 'settings.json'), JSON.stringify(settingsSnap.data(), null, 2), 'utf-8');
    counts['settings.json'] = 1;
  }

  const countersSnap = await db.collection('counters').get();
  const counters = {};
  for (const doc of countersSnap.docs) {
    counters[doc.id] = Number(doc.data()?.seq || 0);
  }
  fs.writeFileSync(path.join(outDir, 'counters.json'), JSON.stringify(counters, null, 2), 'utf-8');
  counts['counters.json'] = Object.keys(counters).length;

  console.log(JSON.stringify({ outDir, counts }, null, 2));
}

main().catch((err) => {
  console.error('Export failed:', err);
  process.exit(1);
});
