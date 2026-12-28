import { NextResponse } from 'next/server';
import { getSessionUser } from './jwt';
import { findUserById, type UserRole, type UserStatus } from './userStore';

export interface Viewer {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  mustResetPassword: boolean;
}

export type GuardFailureReason = 'unauthenticated' | 'locked' | 'forbidden';

export type GuardResult =
  | { ok: true; viewer: Viewer }
  | { ok: false; reason: GuardFailureReason };

/**
 * Resolves the viewer for an API request.
 *
 * The auth cookie only proves *who* the user is — role and status are re-read
 * from the user store (Firestore first, local `.data` fallback) on EVERY
 * request, so locks and role changes apply on the account's very next request
 * instead of waiting for the 7-day JWT to expire.
 *
 * Fails closed: a locked account, a deleted account, or a store lookup miss
 * denies the request instead of trusting stale session claims.
 */
export async function checkViewer(): Promise<GuardResult> {
  const session = await getSessionUser();
  if (!session) return { ok: false, reason: 'unauthenticated' };

  let user = null;
  try {
    user = await findUserById(session.userId);
  } catch (error) {
    console.warn('User store lookup failed during auth check:', error);
    return { ok: false, reason: 'unauthenticated' };
  }

  if (!user) return { ok: false, reason: 'unauthenticated' };
  if (user.status === 'locked') return { ok: false, reason: 'locked' };

  return {
    ok: true,
    viewer: {
      userId: session.userId,
      email: session.email,
      name: session.name,
      role: user.role,
      status: user.status,
      mustResetPassword: user.mustResetPassword === true,
    },
  };
}

/** Viewer if authenticated + active; null otherwise (back-compat helper). */
export async function requireViewer(): Promise<Viewer | null> {
  const result = await checkViewer();
  return result.ok ? result.viewer : null;
}

/** Authenticated + active + role ∈ roles, otherwise a typed failure. */
export async function checkRole(...roles: UserRole[]): Promise<GuardResult> {
  const result = await checkViewer();
  if (!result.ok) return result;
  if (!roles.includes(result.viewer.role)) return { ok: false, reason: 'forbidden' };
  return result;
}

/** Viewer if authenticated + active + role ∈ roles; null otherwise. */
export async function requireRole(...roles: UserRole[]): Promise<Viewer | null> {
  const result = await checkRole(...roles);
  return result.ok ? result.viewer : null;
}

/** Uniform JSON failure response for guard rejections (401/403 + `locked` flag). */
export function guardFailureResponse(reason: GuardFailureReason): NextResponse {
  if (reason === 'locked') {
    return NextResponse.json(
      {
        error: 'Your account has been locked. Please contact support at amberflow2026@gmail.com.',
        locked: true,
      },
      { status: 403 }
    );
  }
  if (reason === 'forbidden') {
    return NextResponse.json(
      { error: 'You do not have permission to perform this action.' },
      { status: 403 }
    );
  }
  return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
}
