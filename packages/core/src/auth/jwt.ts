import { SignJWT, jwtVerify } from 'jose';
import { randomBytes } from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SafeUser } from './userStore';

export const AUTH_COOKIE_NAME = 'amber_auth_token';

let cachedJwtSecret: Uint8Array | null = null;

// Resolved lazily (first use) — Next.js imports route modules in production
// mode during `next build`, so throwing at module scope would break builds.
// Runtime still fails closed: no strong AUTH_SECRET in production => auth
// requests throw instead of issuing forgeable tokens.
function getJwtSecret(): Uint8Array {
  if (cachedJwtSecret) return cachedJwtSecret;

  const secret = process.env.AUTH_SECRET?.trim();

  if (secret && secret.length >= 32) {
    cachedJwtSecret = new TextEncoder().encode(secret);
    return cachedJwtSecret;
  }

  if (process.env.NODE_ENV === 'production') {
    // Fail closed: without a strong secret, session tokens are forgeable.
    throw new Error(
      '[auth] AUTH_SECRET environment variable is missing or too weak in production. ' +
        'Generate one with: openssl rand -hex 32 (min 32 chars) and set it before deploying.'
    );
  }

  // Development only: random ephemeral secret so sessions are simply
  // invalidated on server restart instead of leaking a known secret.
  console.warn(
    "[auth] AUTH_SECRET not set — using an ephemeral in-development secret. " +
      'Sessions will be invalidated on every server restart.'
  );
  cachedJwtSecret = new TextEncoder().encode(randomBytes(64).toString('hex'));
  return cachedJwtSecret;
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
