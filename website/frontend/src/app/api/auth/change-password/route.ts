import { NextResponse } from 'next/server';
import { z } from 'zod';
import { checkViewer, guardFailureResponse } from '@amberflow/core/auth/guards';
import { findUserById, updateUserPassword, verifyUserPassword } from '@amberflow/core/auth/userStore';
import { logAudit } from '@amberflow/core/audit/auditStore';
import { strongPasswordSchema } from '@amberflow/core/utils/validation';

const schema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: strongPasswordSchema,
});

export async function POST(request: Request) {
  try {
    const guard = await checkViewer();
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const { viewer } = guard;

    const json = await request.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || 'Invalid password.' },
        { status: 400 }
      );
    }

    const { currentPassword, newPassword } = parsed.data;
    if (currentPassword === newPassword) {
      return NextResponse.json(
        { error: 'New password must be different from your current password.' },
        { status: 400 }
      );
    }

    const user = await findUserById(viewer.userId);
    if (!user) return NextResponse.json({ error: 'Account not found.' }, { status: 404 });

    const valid = await verifyUserPassword(currentPassword, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 401 });
    }

    const updated = await updateUserPassword(user.email, newPassword);
    if (!updated) {
      return NextResponse.json({ error: 'Unable to update password.' }, { status: 500 });
    }

    await logAudit({
      actorId: viewer.userId,
      actorRole: viewer.role,
      actorName: viewer.name,
      action: 'user.password_changed',
      entity: 'user',
      entityId: viewer.userId,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
