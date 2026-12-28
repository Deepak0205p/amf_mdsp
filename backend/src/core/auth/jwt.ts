import fs from 'fs';
import path from 'path';
import { SignJWT, jwtVerify } from 'jose';
import { randomBytes } from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SafeUser } from './userStore';
import { getDataDir } from '../utils/dataDir';

export const AUTH_COOKIE_NAME = 'amber_auth_token';

let cachedJwtSecret: Uint8Array | null = null;

/**
 * Resolves the JWT signing key. Uses `process.env.AUTH_SECRET` if provided
 * (>= 32 chars). Otherwise persists a generated 64-byte random secret in the
 * shared monorepo `.data/.auth_secret` file so all route workers and both
 * Next.js apps share a consistent key without hardcoding secrets in source.
 */
function getJwtSecret(): Uint8Array {
  if (cachedJwtSecret) return cachedJwtSecret;

  const secret = process.env.AUTH_SECRET?.trim();
  if (secret && secret.length >= 32) {
    cachedJwtSecret = new TextEncoder().encode(secret);
    return cachedJwtSecret;
  }

  try {
    const secretFile = path.join(getDataDir(), '.auth_secret');
    if (fs.existsSync(/*turbopackIgnore: true*/ secretFile)) {
      const stored = fs.readFileSync(secretFile, 'utf-8').trim();
      if (stored.length >= 32) {
        cachedJwtSecret = new TextEncoder().encode(stored);
        return cachedJwtSecret;
      }
    }
    const generated = randomBytes(64).toString('hex');
    fs.writeFileSync(secretFile, generated, 'utf-8');
    cachedJwtSecret = new TextEncoder().encode(generated);
    return cachedJwtSecret;
  } catch {
    cachedJwtSecret = new TextEncoder().encode(randomBytes(64).toString('hex'));
    return cachedJwtSecret;
  }
}

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export async function createToken(user: SafeUser): Promise<string> {
  return new SignJWT({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export function clearAuthCookie(response: NextResponse): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
