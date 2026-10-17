import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findUserByEmail, updateUserPassword } from '@/lib/auth/userStore';

const resetSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = resetSchema.safeParse(json);

    if (!result.success) {
      const firstError = result.error.errors[0]?.message || 'Invalid input';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { email, newPassword } = result.data;

    const user = await findUserByEmail(email);
    if (!user) {
      // Return 404 or generic response
      return NextResponse.json(
        { error: 'No account found with this email address' },
        { status: 404 }
      );
    }

    const updated = await updateUserPassword(email, newPassword);
    if (!updated) {
      return NextResponse.json(
        { error: 'Unable to update password. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    console.error('Password reset error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
