import { NextResponse } from 'next/server';
import { clearAuthCookie, getSessionUser } from '@amberflow/core/auth/jwt';
import { findUserById, toSafeUser } from '@amberflow/core/auth/userStore';

// Reads cookies → never prerender at build time.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
    }

    const user = await findUserById(session.userId);

    // Locked, deleted, or client-role sessions lose access on the next check.
    if (!user || user.status === 'locked' || user.role === 'user') {
      const response = NextResponse.json(
        {
          authenticated: false,
          user: null,
          ...(user?.status === 'locked' ? { locked: true } : {}),
        },
        { status: 200 }
      );
      clearAuthCookie(response);
      return response;
    }

    return NextResponse.json({
      authenticated: true,
      user: toSafeUser(user),
    });
  } catch (error) {
    console.error('Portal session check error:', error);
    return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
  }
}
