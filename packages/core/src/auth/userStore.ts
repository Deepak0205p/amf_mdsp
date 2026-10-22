import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import bcrypt from 'bcryptjs';
import { FieldValue } from 'firebase-admin/firestore';
import { getFirestoreDb } from '../firebase/admin';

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

// Local JSON fallback lives under DATA_DIR (default: <cwd>/.data). In local
// development both apps can point at the same directory (DATA_DIR=../../.data)
// so role/lock changes made in one app are instantly visible to the other —
// in production Firestore is the shared source of truth.
const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR || '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function ensureDataFile() {
  if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

/** Back-compat: legacy records have no status/role variance — default them. */
function normalizeUser(user: User): User {
  return {
    ...user,
    role: user.role || 'user',
    status: user.status || 'active',
    emailVerified: user.emailVerified ?? true,
  };
}

function readUsers(): User[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (error) {
    console.error('Error reading users store:', error);
    return [];
  }
}

function writeUsers(users: User[]): void {
  ensureDataFile();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const normalized = email.toLowerCase().trim();

  // Try Firestore first if configured
  try {
    const db = getFirestoreDb();
    if (db) {
      const snapshot = await db.collection('users').where('email', '==', normalized).limit(1).get();
      if (!snapshot.empty) {
        return normalizeUser(snapshot.docs[0].data() as User);
      }
    }
  } catch (error) {
    console.warn('Firestore lookup error (falling back to local data):', error);
  }

  // Local fallback
  const users = readUsers();
  const user = users.find((u) => u.email.toLowerCase() === normalized);
  return user ? normalizeUser(user) : null;
}

export async function findUserById(id: string): Promise<User | null> {
  // Try Firestore first if configured
  try {
    const db = getFirestoreDb();
    if (db) {
      const doc = await db.collection('users').doc(id).get();
      if (doc.exists) {
        return normalizeUser(doc.data() as User);
      }
    }
  } catch (error) {
    console.warn('Firestore id lookup error (falling back to local data):', error);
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
    // Public signups are always 'user'; elevated roles are provisioned by admins.
    role: params.role ?? 'user',
    status: params.status ?? 'active',
    emailVerified: params.emailVerified ?? true,
    ...(params.mustResetPassword ? { mustResetPassword: true } : {}),
    ...(params.employeeMeta ? { employeeMeta: params.employeeMeta } : {}),
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  // 1. Save to Google Firebase Firestore if available
  try {
    const db = getFirestoreDb();
    if (db) {
      await db.collection('users').doc(newUser.id).set(newUser);
    }
  } catch (error) {
    console.warn('[Firebase Firestore] Failed to write user to Firestore:', error);
  }

  // 2. Also keep in local store for rapid retrieval / offline fallback
  users.push(newUser);
  writeUsers(users);

  const { passwordHash: _, ...safeUser } = newUser;
  return safeUser;
}

/**
 * Lock or unlock a user account. Takes effect on the account's very next
 * request because role+status are re-read from the store on every request.
 */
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
  } catch (error) {
    console.warn('Firestore user status update error:', error);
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

  // Try updating in Firestore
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
  } catch (error) {
    console.warn('Firestore password update error:', error);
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
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

export function toSafeUser(user: User): SafeUser {
  const normalized = normalizeUser(user);
  const { passwordHash: _, ...safeUser } = normalized;
  return safeUser;
}
