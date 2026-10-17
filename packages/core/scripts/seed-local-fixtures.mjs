#!/usr/bin/env node
/**
 * Local-dev fixture users for the Phase 2 matrix test — written to the shared
 * JSON fallback store (repo-root .data by default). Never used in production;
 * production uses `npm run seed` (Firestore).
 *
 * Usage (from repo root):  npm run seed:local
 *
 * NOTE: This OVERWRITES the JSON users file so every matrix run starts clean.
 * Start both dev servers with DATA_DIR pointing at the same directory:
 *   PowerShell (repo root):
 *     $env:DATA_DIR='../../.data'; $env:AUTH_SECRET='<32+ char dev secret>'; npm run dev
 *     $env:DATA_DIR='../../.data'; $env:AUTH_SECRET='<32+ char dev secret>'; npm run dev:portal
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const dataDir = path.resolve(repoRoot, process.env.DATA_DIR || '.data');
const usersFile = path.join(dataDir, 'users.json');

const FIXTURES = [
  { key: 'admin', name: 'Matrix Admin', email: 'admin@amberflow.test', password: 'AdminPass!234', role: 'admin' },
  {
    key: 'employee',
    name: 'Matrix Employee',
    email: 'employee@amberflow.test',
    password: 'EmployeePass!234',
    role: 'employee',
    employeeMeta: { title: 'Developer', skills: ['Next.js'], capacityHoursWeek: 30 },
  },
  { key: 'user', name: 'Matrix Client', email: 'user@amberflow.test', password: 'UserPass!234', role: 'user' },
  {
    key: 'locked',
    name: 'Matrix Locked',
    email: 'locked@amberflow.test',
    password: 'LockedPass!234',
    role: 'user',
    status: 'locked',
  },
  {
    key: 'newbie',
    name: 'Matrix Newbie',
    email: 'newbie@amberflow.test',
    password: 'NewbiePass!234',
    role: 'employee',
    mustResetPassword: true,
  },
];

async function main() {
  fs.mkdirSync(dataDir, { recursive: true });

  const timestamp = new Date().toISOString();
  const users = [];
  for (const f of FIXTURES) {
    users.push({
      id: `usr_fixture_${f.key}`,
      name: f.name,
      email: f.email,
      passwordHash: await bcrypt.hash(f.password, 10),
      role: f.role,
      status: f.status || 'active',
      emailVerified: true,
      ...(f.mustResetPassword ? { mustResetPassword: true } : {}),
      ...(f.employeeMeta ? { employeeMeta: f.employeeMeta } : {}),
      ...(f.status === 'locked' ? { lockedAt: timestamp, lockedBy: 'usr_fixture_admin' } : {}),
      createdAt: timestamp,
      updatedAt: timestamp,
    });
  }

  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), 'utf-8');

  console.log(`\n✔ ${users.length} fixture users written to ${usersFile}\n`);
  for (const f of FIXTURES) {
    const notes = [
      f.status === 'locked' ? 'locked' : null,
      f.mustResetPassword ? 'must reset on first login' : null,
    ]
      .filter(Boolean)
      .join(', ');
    console.log(
      `   ${f.role.padEnd(8)} ${f.email.padEnd(28)} / ${f.password}${notes ? `   (${notes})` : ''}`
    );
  }
  console.log('');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
