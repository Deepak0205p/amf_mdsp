import { NextResponse } from 'next/server';
import { checkRole, guardFailureResponse } from '@amberflow/core/auth/guards';
import { findUserById, toSafeUser, updateUserStatus } from '@amberflow/core/auth/userStore';
import { logAudit } from '@amberflow/core/audit/auditStore';
import { emailShell, sendEmail } from '@amberflow/core/email/mailer';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await checkRole('admin');
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const { viewer } = guard;

    const { id } = await params;
    const target = await findUserById(id);
    if (!target) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    const updated = await updateUserStatus(target.id, 'active');
    if (!updated) {
      return NextResponse.json({ error: 'Unable to unlock this account.' }, { status: 500 });
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

    await logAudit({
      actorId: viewer.userId,
      actorRole: viewer.role,
      action: 'user.unlocked',
      entity: 'user',
      entityId: target.id,
      ip,
      meta: { email: target.email },
    });

    await sendEmail({
      to: target.email,
      subject: 'Your Amber Flow account has been restored',
      html: emailShell(`
        <p style="font-size: 14px; color: #d4d4d8; line-height: 1.6;">Hello ${target.name},</p>
        <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">Your Amber Flow account has been unlocked — you can sign in again and your workspace is fully restored.</p>
        <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">Welcome back.</p>
      `),
    });

    return NextResponse.json({ success: true, user: toSafeUser(updated) });
  } catch (error) {
    console.error('Unlock user error:', error);
    return NextResponse.json({ error: 'Failed to unlock account.' }, { status: 500 });
  }
}
