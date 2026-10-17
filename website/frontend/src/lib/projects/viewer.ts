import { getSessionUser } from '@/lib/auth/jwt';
import { findUserById } from '@/lib/auth/userStore';
import type { Viewer } from './projectStore';

/**
 * Resolves the viewer for a project API request.
 *
 * The auth cookie only proves *who* the user is — the role is re-read from the
 * user store (Firestore first, local `.data` fallback) on every request so a
 * role change made in Firebase takes effect immediately instead of waiting for
 * the 7-day JWT to expire. If the lookup fails entirely, the role embedded in
 * the session is used as a last resort.
 */
export async function requireViewer(): Promise<Viewer | null> {
  const session = await getSessionUser();
  if (!session) return null;

  let role = session.role;
  try {
    const user = await findUserById(session.userId);
    if (user?.role) role = user.role;
  } catch (error) {
    console.warn('Role lookup failed, falling back to session role:', error);
  }

  return {
    userId: session.userId,
    email: session.email,
    name: session.name,
    role,
  };
}
