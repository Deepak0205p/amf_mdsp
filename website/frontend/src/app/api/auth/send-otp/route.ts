import { NextResponse } from 'next/server';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { findUserByEmail } from '@amberflow/core/auth/userStore';
import { savePendingOtp } from '@amberflow/core/auth/otpStore';
import { sendEmailOtp } from '@amberflow/core/email/otpSender';

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character (!@#$%^&*...)');

const baseSendOtpSchema = z.object({
  purpose: z.enum(['signup', 'password_reset']).default('signup'),
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name must not exceed 60 characters')
    .regex(/^[A-Za-z\s]+$/, 'Name can only contain alphabetic letters and spaces')
    .optional(),
  email: z.string().email('Please enter a valid email address'),
  password: passwordSchema.optional(),
});

const sendOtpSchema = baseSendOtpSchema.superRefine((data, ctx) => {
  if (data.purpose === 'signup') {
    if (!data.name || data.name.trim().length < 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['name'], message: 'Name must be at least 2 characters' });
    }
    if (!data.password) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['password'], message: 'Password is required' });
    }
  }
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = sendOtpSchema.safeParse(json);

    if (!result.success) {
      const firstError = result.error.errors[0]?.message || 'Invalid input';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { purpose, email } = result.data;
    const normalizedEmail = email.toLowerCase().trim();

    let recipientName: string;
    let passwordHash = '';

    if (purpose === 'signup') {
      // Check if account already exists
      const existingUser = await findUserByEmail(normalizedEmail);
      if (existingUser) {
        return NextResponse.json(
          { error: 'An account with this email already exists' },
          { status: 409 }
        );
      }

      const { name, password } = result.data as { name: string; password: string };

      // Hash password beforehand so unverified raw password isn't retained in plaintext
      const salt = await bcrypt.genSalt(10);
      passwordHash = await bcrypt.hash(password, salt);
      recipientName = name.trim();
    } else {
      // password_reset: the target account must exist. To prevent email
      // enumeration we still reply with the same generic success message
      // below whether or not the account is real — no code is stored or sent.
      const user = await findUserByEmail(normalizedEmail);
      if (!user) {
        return NextResponse.json({
          success: true,
          message:
            'If an account exists for this email, a verification code has been sent. It expires in 10 minutes.',
        });
      }
      recipientName = user.name || normalizedEmail.split('@')[0];
    }

    // Generate secure 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    await savePendingOtp({
      email: normalizedEmail,
      name: recipientName,
      passwordHash,
      otp,
      expiresAt,
      purpose,
    });

    const emailSent = await sendEmailOtp({
      toEmail: normalizedEmail,
      otp,
      name: recipientName,
      purpose,
    });

    if (!emailSent) {
      return NextResponse.json(
        { error: 'Email delivery is temporarily unavailable. Please try again later.' },
        { status: 500 }
      );
    }

    // Generic success for password_reset (anti-enumeration); descriptive for signup.
    const message =
      purpose === 'password_reset'
        ? 'If an account exists for this email, a verification code has been sent. It expires in 10 minutes.'
        : `A 6-digit verification code was sent to ${normalizedEmail}`;

    return NextResponse.json({ success: true, message });
  } catch (error: any) {
    console.error('Send OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to send verification code. Please try again later.' },
      { status: 500 }
    );
  }
}
