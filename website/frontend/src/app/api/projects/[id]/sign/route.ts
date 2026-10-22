import { NextResponse } from 'next/server';
import { z } from 'zod';
import { signContract } from '@amberflow/core/projects/projectStore';
import { checkViewer, guardFailureResponse } from '@amberflow/core/auth/guards';

export const dynamic = 'force-dynamic';

const signSchema = z.object({
  contractId: z.string().min(1),
  method: z.enum(['draw', 'type']),
  signatureValue: z.string().min(1, 'Signature is required').max(200000),
  signedBy: z.string().trim().min(2, 'Please enter your full name').max(120),
  consent: z.string().trim().min(10, 'Consent confirmation is required'),
}).refine(
  (data) => {
    if (data.method === 'draw') {
      return /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(data.signatureValue);
    }
    return true;
  },
  {
    message: 'Drawn signatures must be a valid PNG data URL.',
    path: ['signatureValue'],
  }
);

function clientIp(request: Request): string | undefined {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim();
  return request.headers.get('x-real-ip') || undefined;
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await checkViewer();
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const viewer = guard.viewer;

    const { id } = await params;
    const json = await request.json();
    const parsed = signSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || 'Invalid signature payload.' },
        { status: 400 }
      );
    }

    const result = await signContract({
      projectId: id,
      contractId: parsed.data.contractId,
      viewer,
      method: parsed.data.method,
      signatureValue: parsed.data.signatureValue,
      signedBy: parsed.data.signedBy,
      consent: parsed.data.consent,
      ip: clientIp(request),
      userAgent: request.headers.get('user-agent') || undefined,
    });

    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json(
      { project: result.project, contract: result.contract },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contract signing error:', error);
    return NextResponse.json({ error: 'Failed to sign contract.' }, { status: 500 });
  }
}
