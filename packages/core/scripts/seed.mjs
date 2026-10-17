#!/usr/bin/env node
/**
 * Phase 2 seed — first admin, demo employee, settings/defaults, counters.
 *
 * Usage (from repo root):  npm run seed
 *
 * Reads FIREBASE_* credentials from the process env or the apps' .env.local
 * files, plus:
 *   SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD      (required)
 *   SEED_ADMIN_NAME                            (default: 'Studio Admin')
 *   SEED_EMPLOYEE_EMAIL, SEED_EMPLOYEE_PASSWORD (optional — a random strong
 *                                               password is generated if unset)
 *
 * Idempotent: existing users are skipped, settings use merge, counters only
 * created when missing. Writes to the real Firestore — it never touches the
 * local JSON fallback (that is `npm run seed:local`'s job).
 */

import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import admin from 'firebase-admin';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');

function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  const content = fs.readFileSync(file, 'utf-8');
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (process.env[key] !== undefined) continue; // real env wins
    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key === 'FIREBASE_PRIVATE_KEY') value = value.replace(/\\n/g, '\n');
    process.env[key] = value;
  }
}

loadEnvFile(path.join(repoRoot, 'website', 'portal', '.env.local'));
loadEnvFile(path.join(repoRoot, 'website', 'frontend', '.env.local'));

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function isStrong(password) {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.trim();

if (!projectId || !clientEmail || !privateKey) {
  fail(
    'Firebase admin credentials missing. Set FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY (env or .env.local). The seed writes to the real database — it cannot run against the local JSON fallback.'
  );
}

const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const adminPassword = process.env.SEED_ADMIN_PASSWORD || '';

if (!adminEmail || !adminPassword) {
  fail('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD are required.');
}
if (!isStrong(adminPassword)) {
  fail('SEED_ADMIN_PASSWORD must be 8+ chars with upper, lower, number and special character.');
}

admin.initializeApp({
  credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
});
const db = admin.firestore();

async function upsertUser({ name, email, password, role, mustResetPassword = false, employeeMeta }) {
  const normalized = email.toLowerCase().trim();
  const existing = await db.collection('users').where('email', '==', normalized).limit(1).get();
  if (!existing.empty) {
    console.log(`↷ ${role.padEnd(8)} ${normalized} — already exists, skipped`);
    return { id: existing.docs[0].id, created: false };
  }

  const timestamp = new Date().toISOString();
  const user = {
    id: `usr_${randomUUID()}`,
    name,
    email: normalized,
    passwordHash: await bcrypt.hash(password, 10),
    role,
    status: 'active',
    emailVerified: true,
    ...(mustResetPassword ? { mustResetPassword: true } : {}),
    ...(employeeMeta ? { employeeMeta } : {}),
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  await db.collection('users').doc(user.id).set(user);
  console.log(`✔ ${role.padEnd(8)} ${normalized} — created`);
  return { id: user.id, created: true };
}

async function main() {
  console.log('\nAmber Flow — database seed\n');

  await upsertUser({
    name: process.env.SEED_ADMIN_NAME || 'Studio Admin',
    email: adminEmail,
    password: adminPassword,
    role: 'admin',
  });

  const employeeEmail = (process.env.SEED_EMPLOYEE_EMAIL || 'employee@amberflow.space')
    .trim()
    .toLowerCase();
  let employeePassword = process.env.SEED_EMPLOYEE_PASSWORD;
  if (employeePassword && !isStrong(employeePassword)) {
    fail('SEED_EMPLOYEE_PASSWORD must be 8+ chars with upper, lower, number and special character.');
  }
  let generatedPassword = false;
  if (!employeePassword) {
    employeePassword = `Emp-${randomUUID().slice(0, 10)}!A1`;
    generatedPassword = true;
  }

  const employee = await upsertUser({
    name: 'Demo Employee',
    email: employeeEmail,
    password: employeePassword,
    role: 'employee',
    mustResetPassword: true,
    employeeMeta: { title: 'Designer', skills: ['UI', 'Brand'], capacityHoursWeek: 20 },
  });

  await db
    .collection('settings')
    .doc('defaults')
    .set(
      {
        studio: { name: 'Amber Flow Studio', email: 'amberflow2026@gmail.com', phone: '', address: '', gstin: '' },
        invoice: {
          paymentInstructions: 'UPI and bank details to be configured in portal settings.',
          taxPct: 0,
        },
        proposal: { validityDays: 14 },
        agreement: { governingLaw: 'India — courts of Jabalpur, MP' },
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  console.log('✔ settings/defaults — ensured (merge)');

  const year = new Date().getFullYear();
  for (const prefix of ['PRP', 'QUO', 'AGR', 'ONB', 'INV', 'PRC', 'DLV']) {
    const id = `${prefix}-${year}`;
    const ref = db.collection('counters').doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      await ref.set({ id, prefix, year, seq: 0 });
      console.log(`✔ counters/${id} — created`);
    } else {
      console.log(`↷ counters/${id} — exists (seq ${snap.data()?.seq ?? 0})`);
    }
  }

  console.log('\n— Summary —');
  console.log(`admin:    ${adminEmail}`);
  if (employee.created && generatedPassword) {
    console.log(`employee: ${employeeEmail} / ${employeePassword}`);
    console.log('          ↑ generated now — share securely; first login forces a password reset.');
  } else if (employee.created) {
    console.log(`employee: ${employeeEmail} (password from SEED_EMPLOYEE_PASSWORD)`);
  } else {
    console.log(`employee: ${employeeEmail} — existing account left untouched`);
  }
  console.log('\nSign in at /portal/login. Done.\n');
}

main().catch((error) => {
  console.error('\n✖ Seed failed:', error);
  process.exit(1);
});
