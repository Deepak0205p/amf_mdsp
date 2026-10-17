import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findUserByEmail, verifyUserPassword, toSafeUser } from '@amberflow/core/auth/userStore';
import { createToken, setAuthCookie } from '@amberflow/core/auth/jwt';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = loginSchema.safeParse(json);

    if (!result.success) {
      const firstError = result.error.errors[0]?.message || 'Invalid input';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { email, password } = result.data;

    const user = await findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const isMatch = await verifyUserPassword(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (user.status === 'locked') {
      return NextResponse.json(
        {
          error: 'Your account has been locked. Please contact support at amberflow2026@gmail.com.',
          locked: true,
        },
        { status: 403 }
      );
    }

    // Staff accounts (admin/employee) sign in on the team portal, not the
    // client site — no main-site session is issued for them.
    if (user.role === 'employee' || user.role === 'admin') {
      const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || 'https://portal.amberflow.space';
      return NextResponse.json({
        staff: true,
        redirectTo: `${portalUrl}/portal/login`,
        message: 'Staff accounts sign in at the Amber Flow team portal.',
      });
    }

    const safeUser = toSafeUser(user);
    const token = await createToken(safeUser);

    const response = NextResponse.json({
      success: true,
      user: safeUser,
      message: 'Signed in successfully',
    });

    setAuthCookie(response, token);
    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
