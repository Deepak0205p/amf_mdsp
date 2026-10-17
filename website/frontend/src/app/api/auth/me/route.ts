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

    // Deleted or locked accounts lose their session on the very next check.
    if (!user || user.status === 'locked') {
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
    console.error('Session check error:', error);
    return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
  }
}
