import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAndConsumeOtp } from '@/lib/auth/otpStore';
import { createUser, findUserByEmail } from '@/lib/auth/userStore';
import { createToken, setAuthCookie } from '@/lib/auth/jwt';

const verifyOtpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z.string().length(6, 'Verification code must be exactly 6 digits'),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = verifyOtpSchema.safeParse(json);

    if (!result.success) {
      const firstError = result.error.errors[0]?.message || 'Invalid input';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { email, otp } = result.data;
    const normalizedEmail = email.toLowerCase().trim();

    // Check if account was already created meanwhile
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please log in.' },
        { status: 409 }
      );
    }

    // Verify and consume the OTP
    const verification = verifyAndConsumeOtp(normalizedEmail, otp);
    if (!verification.success || !verification.record) {
      return NextResponse.json(
        { error: verification.error || 'Invalid or expired verification code' },
        { status: 400 }
      );
    }

    const { name, passwordHash } = verification.record;

    // ACCOUNT CREATION: Only happens NOW after successful OTP verification!
    // Persists to Google Firebase Firestore + local store with emailVerified: true
    const newUser = await createUser({
      name,
      email: normalizedEmail,
      passwordHash,
      emailVerified: true,
    });

    const token = await createToken(newUser);

    const response = NextResponse.json(
      {
        success: true,
        user: newUser,
        message: 'Email verified and account created successfully!',
      },
      { status: 201 }
    );

    setAuthCookie(response, token);
    return response;
  } catch (error: any) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to verify OTP. Please try again.' },
      { status: 500 }
    );
  }
}
