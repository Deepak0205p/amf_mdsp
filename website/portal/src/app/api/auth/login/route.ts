import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findUserByEmail, toSafeUser, verifyUserPassword } from '@amberflow/core/auth/userStore';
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
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const isMatch = await verifyUserPassword(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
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

    // Client accounts stay on the main site — no portal session for them.
    if (user.role === 'user') {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://amberflow.space';
      return NextResponse.json({
        clientAccount: true,
        redirectTo: `${siteUrl}/login`,
        message:
          'This portal is for the Amber Flow team. Client accounts sign in on amberflow.space.',
      });
    }

    const safeUser = toSafeUser(user);
    const token = await createToken(safeUser);

    const response = NextResponse.json({
      success: true,
      user: safeUser,
      mustResetPassword: user.mustResetPassword === true,
      message: 'Signed in successfully',
    });

    setAuthCookie(response, token);
    return response;
  } catch (error) {
    console.error('Portal login error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
