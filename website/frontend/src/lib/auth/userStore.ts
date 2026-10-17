import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { getFirestoreDb } from '@/lib/firebase/admin';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'user' | 'admin';
  emailVerified: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type SafeUser = Omit<User, 'passwordHash'>;

const DATA_DIR = path.join(process.cwd(), '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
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
        const doc = snapshot.docs[0];
        return doc.data() as User;
      }
    }
  } catch (error) {
    console.warn('Firestore lookup error (falling back to local data):', error);
  }

  // Local fallback
  const users = readUsers();
  const user = users.find((u) => u.email.toLowerCase() === normalized);
  return user || null;
}

export async function findUserById(id: string): Promise<User | null> {
  // Try Firestore first if configured
  try {
    const db = getFirestoreDb();
    if (db) {
      const doc = await db.collection('users').doc(id).get();
      if (doc.exists) {
        return doc.data() as User;
      }
    }
  } catch (error) {
    console.warn('Firestore id lookup error (falling back to local data):', error);
  }

  const users = readUsers();
  const user = users.find((u) => u.id === id);
  return user || null;
}

export async function createUser(params: {
  name: string;
  email: string;
  password?: string;
  passwordHash?: string;
  emailVerified?: boolean;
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
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    name: params.name.trim(),
    email: normalizedEmail,
    passwordHash: finalHash,
    role: 'user', // Strictly 'user' role for all registrations. Admin roles are granted manually.
    emailVerified: params.emailVerified ?? true,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  // 1. Save to Google Firebase Firestore if available
  try {
    const db = getFirestoreDb();
    if (db) {
      await db.collection('users').doc(newUser.id).set(newUser);
      console.log(`[Firebase Firestore] Successfully saved user ${newUser.email} (${newUser.id})`);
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
  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}
