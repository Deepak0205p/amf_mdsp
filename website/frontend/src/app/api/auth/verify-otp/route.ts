import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAndConsumeOtp } from '@amberflow/core/auth/otpStore';
import { createUser, findUserByEmail, updateUserPassword } from '@amberflow/core/auth/userStore';
import { createToken, setAuthCookie } from '@amberflow/core/auth/jwt';

const baseVerifyOtpSchema = z.object({
  purpose: z.enum(['signup', 'password_reset']).default('signup'),
  email: z.string().email('Please enter a valid email address'),
  otp: z.string().length(6, 'Verification code must be exactly 6 digits'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character (!@#$%^&*...)')
    .optional(),
});

const verifyOtpSchema = baseVerifyOtpSchema.superRefine((data, ctx) => {
  if (data.purpose === 'password_reset' && !data.newPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['newPassword'],
      message: 'A new password is required to complete the reset',
    });
  }
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = verifyOtpSchema.safeParse(json);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message || 'Invalid input';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { purpose, email, otp } = result.data;
    const normalizedEmail = email.toLowerCase().trim();

    if (purpose === 'password_reset') {
      // Password reset: verify the OTP consumed from the dedicated reset flow,
      // then rotate the password. No session cookie is issued here — the user
      // signs in again with the new password.
      const existing = await findUserByEmail(normalizedEmail);
      if (!existing) {
        return NextResponse.json(
          { error: 'Invalid or expired verification code' },
          { status: 400 }
        );
      }

      const verification = await verifyAndConsumeOtp(normalizedEmail, otp, 'password_reset');
      if (!verification.success) {
        return NextResponse.json(
          { error: verification.error || 'Invalid or expired verification code' },
          { status: 400 }
        );
      }

      const updated = await updateUserPassword(normalizedEmail, result.data.newPassword!);
      if (!updated) {
        return NextResponse.json(
          { error: 'Unable to update password. Please try again later.' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Password updated successfully. You can now log in with your new password.',
      });
    }

    // ── Signup flow: account creation happens only after OTP verification ──

    // Check if account was already created meanwhile
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please log in.' },
        { status: 409 }
      );
    }

    // Verify and consume the OTP
    const verification = await verifyAndConsumeOtp(normalizedEmail, otp, 'signup');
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
