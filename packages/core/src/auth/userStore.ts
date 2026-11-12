import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import bcrypt from 'bcryptjs';
import { FieldValue } from 'firebase-admin/firestore';
import { getFirestoreDb } from '../firebase/admin';
import { getDataDir } from '../utils/dataDir';

export type UserRole = 'user' | 'employee' | 'admin';
export type UserStatus = 'active' | 'locked';

export interface EmployeeMeta {
  title?: string;
  skills?: string[];
  capacityHoursWeek?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  mustResetPassword?: boolean;
  lockedAt?: string;
  lockedBy?: string;
  employeeMeta?: EmployeeMeta;
  createdAt: string;
  updatedAt?: string;
}

export type SafeUser = Omit<User, 'passwordHash'>;

function getUsersFilePath(): string {
  return path.join(getDataDir(), 'users.json');
}

function buildDefaultSeedUsers(): User[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'usr_seed_admin',
      name: 'Aarav Mehta',
      email: 'admin@amberflow.space',
      passwordHash: bcrypt.hashSync('Admin@2026!', 10),
      role: 'admin',
      status: 'active',
      emailVerified: true,
      employeeMeta: {
        title: 'Principal & Lead Architect',
        skills: ['System Architecture', 'Next.js', 'AI Agents'],
        capacityHoursWeek: 40,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'usr_seed_employee',
      name: 'Riya Sharma',
      email: 'dev@amberflow.space',
      passwordHash: bcrypt.hashSync('Employee@2026!', 10),
      role: 'employee',
      status: 'active',
      emailVerified: true,
      employeeMeta: {
        title: 'Senior Full-Stack Engineer',
        skills: ['Next.js', 'TypeScript', 'UI Systems', 'GSAP'],
        capacityHoursWeek: 35,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'usr_seed_employee_2',
      name: 'Kabir Verma',
      email: 'design@amberflow.space',
      passwordHash: bcrypt.hashSync('Employee@2026!', 10),
      role: 'employee',
      status: 'active',
      emailVerified: true,
      employeeMeta: {
        title: 'Product & Brand Designer',
        skills: ['Design Systems', 'Figma', 'Motion'],
        capacityHoursWeek: 30,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'usr_seed_client',
      name: 'Vikram Singhania',
      email: 'client@acme.io',
      passwordHash: bcrypt.hashSync('Client@2026!', 10),
      role: 'user',
      status: 'active',
      emailVerified: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function ensureUsersSeeded(): User[] {
  const filePath = getUsersFilePath();
  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    const seeded = buildDefaultSeedUsers();
    fs.writeFileSync(filePath, JSON.stringify(seeded, null, 2), 'utf-8');
    return seeded;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed: User[] = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      const seeded = buildDefaultSeedUsers();
      fs.writeFileSync(filePath, JSON.stringify(seeded, null, 2), 'utf-8');
      return seeded;
    }
    return parsed;
  } catch (error) {
    console.error('Error reading users store:', error);
    return buildDefaultSeedUsers();
  }
}

function normalizeUser(user: User): User {
  return {
    ...user,
    role: user.role || 'user',
    status: user.status || 'active',
    emailVerified: user.emailVerified ?? true,
  };
}

function readUsers(): User[] {
  return ensureUsersSeeded().map(normalizeUser);
}

function writeUsers(users: User[]): void {
  fs.writeFileSync(getUsersFilePath(), JSON.stringify(users, null, 2), 'utf-8');
}

export async function listAllUsers(): Promise<SafeUser[]> {
  const local = readUsers();
  const map = new Map<string, User>();
  for (const u of local) map.set(u.id, u);

  try {
    const db = getFirestoreDb();
    if (db) {
      const snap = await db.collection('users').get();
      for (const doc of snap.docs) {
        const u = normalizeUser(doc.data() as User);
        map.set(u.id, u);
      }
    }
  } catch {
    // Fallback to local
  }

  return Array.from(map.values())
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map(toSafeUser);
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const normalized = email.toLowerCase().trim();

  try {
    const db = getFirestoreDb();
    if (db) {
      const snapshot = await db.collection('users').where('email', '==', normalized).limit(1).get();
      if (!snapshot.empty) {
        return normalizeUser(snapshot.docs[0].data() as User);
      }
    }
  } catch {
    // Local fallback
  }

  const users = readUsers();
  const user = users.find((u) => u.email.toLowerCase() === normalized);
  return user ? normalizeUser(user) : null;
}

export async function findUserById(id: string): Promise<User | null> {
  try {
    const db = getFirestoreDb();
    if (db) {
      const doc = await db.collection('users').doc(id).get();
      if (doc.exists) {
        return normalizeUser(doc.data() as User);
      }
    }
  } catch {
    // Local fallback
  }

  const users = readUsers();
  const user = users.find((u) => u.id === id);
  return user ? normalizeUser(user) : null;
}

export async function createUser(params: {
  name: string;
  email: string;
  password?: string;
  passwordHash?: string;
  role?: UserRole;
  status?: UserStatus;
  emailVerified?: boolean;
  mustResetPassword?: boolean;
  employeeMeta?: EmployeeMeta;
}): Promise<SafeUser> {
  const users = readUsers();
  const normalizedEmail = params.email.toLowerCase().trim();

  let finalHash = params.passwordHash;
  if (!finalHash) {
    if (!params.password) {
      throw new Error('Password or passwordHash is required');
    }
    const salt = await bcrypt.genSalt(10);
    finalHash = await bcrypt.hash(params.password, salt);
  }

  const timestamp = new Date().toISOString();
  const newUser: User = {
    id: `usr_${randomUUID()}`,
    name: params.name.trim(),
    email: normalizedEmail,
    passwordHash: finalHash,
    role: params.role ?? 'user',
    status: params.status ?? 'active',
    emailVerified: params.emailVerified ?? true,
    ...(params.mustResetPassword ? { mustResetPassword: true } : {}),
    ...(params.employeeMeta ? { employeeMeta: params.employeeMeta } : {}),
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  try {
    const db = getFirestoreDb();
    if (db) {
      await db.collection('users').doc(newUser.id).set(newUser);
    }
  } catch {
    // Local store will still persist
  }

  users.push(newUser);
  writeUsers(users);

  return toSafeUser(newUser);
}

export async function updateUserStatus(
  id: string,
  status: UserStatus,
  lockedBy?: string
): Promise<User | null> {
  const updatedAt = new Date().toISOString();
  let firestoreUpdated = false;

  try {
    const db = getFirestoreDb();
    if (db) {
      const ref = db.collection('users').doc(id);
      const doc = await ref.get();
      if (doc.exists) {
        if (status === 'locked') {
          await ref.update({ status, lockedAt: updatedAt, lockedBy: lockedBy ?? null, updatedAt });
        } else {
          await ref.update({
            status,
            lockedAt: FieldValue.delete(),
            lockedBy: FieldValue.delete(),
            updatedAt,
          });
        }
        firestoreUpdated = true;
      }
    }
  } catch {
    // Local store will still persist
  }

  const users = readUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return firestoreUpdated ? findUserById(id) : null;
  }

  if (status === 'locked') {
    users[index].status = 'locked';
    users[index].lockedAt = updatedAt;
    users[index].lockedBy = lockedBy;
  } else {
    users[index].status = 'active';
    delete users[index].lockedAt;
    delete users[index].lockedBy;
  }
  users[index].updatedAt = updatedAt;
  writeUsers(users);
  return normalizeUser(users[index]);
}

export async function updateUserPassword(email: string, newPassword: string): Promise<boolean> {
  const normalized = email.toLowerCase().trim();
  const salt = await bcrypt.genSalt(10);
  const newPasswordHash = await bcrypt.hash(newPassword, salt);
  const updatedAt = new Date().toISOString();

  try {
    const db = getFirestoreDb();
    if (db) {
      const snapshot = await db.collection('users').where('email', '==', normalized).limit(1).get();
      if (!snapshot.empty) {
        await snapshot.docs[0].ref.update({
          passwordHash: newPasswordHash,
          mustResetPassword: false,
          updatedAt,
        });
      }
    }
  } catch {
    // Local store will still persist
  }

  const users = readUsers();
  const index = users.findIndex((u) => u.email.toLowerCase() === normalized);
  if (index === -1) return false;

  users[index].passwordHash = newPasswordHash;
  users[index].mustResetPassword = false;
  users[index].updatedAt = updatedAt;
  writeUsers(users);
  return true;
}

export async function verifyUserPassword(password: string, hash: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hash);
  } catch {
    return false;
  }
}

export function toSafeUser(user: User): SafeUser {
  const normalized = normalizeUser(user);
  const { passwordHash: _, ...safeUser } = normalized;
  return safeUser;
}
