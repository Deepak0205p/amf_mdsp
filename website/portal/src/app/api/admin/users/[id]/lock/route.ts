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

    // Safety invariant: admin accounts cannot be locked through this endpoint
    // (covers locking yourself too).
    if (target.role === 'admin') {
      return NextResponse.json({ error: 'Admin accounts cannot be locked.' }, { status: 400 });
    }

    const updated = await updateUserStatus(target.id, 'locked', viewer.userId);
    if (!updated) {
      return NextResponse.json({ error: 'Unable to lock this account.' }, { status: 500 });
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

    await logAudit({
      actorId: viewer.userId,
      actorRole: viewer.role,
      action: 'user.locked',
      entity: 'user',
      entityId: target.id,
      ip,
      meta: { email: target.email },
    });

    // Best-effort notification — the lock stays effective even if SMTP fails.
    await sendEmail({
      to: target.email,
      subject: 'Your Amber Flow account has been locked',
      html: emailShell(`
        <p style="font-size: 14px; color: #d4d4d8; line-height: 1.6;">Hello ${target.name},</p>
        <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">Your Amber Flow account has been locked by the studio team. While locked, you cannot sign in or access your workspace.</p>
        <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">If you believe this is a mistake, reply to this email or write to amberflow2026@gmail.com.</p>
      `),
    });

    return NextResponse.json({ success: true, user: toSafeUser(updated) });
  } catch (error) {
    console.error('Lock user error:', error);
    return NextResponse.json({ error: 'Failed to lock account.' }, { status: 500 });
  }
}
