import { NextResponse } from 'next/server';
import { z } from 'zod';
import { checkViewer, guardFailureResponse } from '@amberflow/core/auth/guards';
import { findUserByEmail, updateUserPassword, verifyUserPassword } from '@amberflow/core/auth/userStore';
import { strongPasswordSchema } from '@amberflow/core/utils/validation';

const changeSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: strongPasswordSchema,
});

export async function POST(request: Request) {
  try {
    const guard = await checkViewer();
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const { viewer } = guard;

    const json = await request.json();
    const parsed = changeSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const user = await findUserByEmail(viewer.email);
    if (!user) {
      return NextResponse.json({ error: 'Account not found.' }, { status: 404 });
    }

    const isMatch = await verifyUserPassword(parsed.data.currentPassword, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 401 });
    }

    // updateUserPassword also clears the mustResetPassword flag.
    const updated = await updateUserPassword(viewer.email, parsed.data.newPassword);
    if (!updated) {
      return NextResponse.json(
        { error: 'Unable to update password. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Password updated.' });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
