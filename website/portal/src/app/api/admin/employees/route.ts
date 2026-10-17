import { NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRole, guardFailureResponse } from '@amberflow/core/auth/guards';
import { createUser, findUserByEmail } from '@amberflow/core/auth/userStore';
import { logAudit } from '@amberflow/core/audit/auditStore';
import { strongPasswordSchema } from '@amberflow/core/utils/validation';

const employeeSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  tempPassword: strongPasswordSchema,
  title: z.string().trim().max(80).optional(),
  skills: z.array(z.string().trim().min(1)).max(20).optional(),
  capacityHoursWeek: z.coerce.number().min(0).max(80).optional(),
});

export async function POST(request: Request) {
  try {
    const guard = await checkRole('admin');
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const { viewer } = guard;

    const json = await request.json();
    const parsed = employeeSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || 'Invalid employee data.' },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase().trim();
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const employee = await createUser({
      name: parsed.data.name,
      email: normalizedEmail,
      password: parsed.data.tempPassword,
      role: 'employee',
      status: 'active',
      emailVerified: true,
      // Forced password reset on first sign-in (temp password is admin-set).
      mustResetPassword: true,
      employeeMeta: {
        ...(parsed.data.title ? { title: parsed.data.title } : {}),
        ...(parsed.data.skills ? { skills: parsed.data.skills } : {}),
        ...(parsed.data.capacityHoursWeek !== undefined
          ? { capacityHoursWeek: parsed.data.capacityHoursWeek }
          : {}),
      },
    });

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

    await logAudit({
      actorId: viewer.userId,
      actorRole: viewer.role,
      action: 'employee.created',
      entity: 'user',
      entityId: employee.id,
      ip,
      meta: { email: employee.email, title: parsed.data.title },
    });

    return NextResponse.json(
      { success: true, user: employee, mustResetPassword: true },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create employee error:', error);
    return NextResponse.json({ error: 'Failed to create employee account.' }, { status: 500 });
  }
}
