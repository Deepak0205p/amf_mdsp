import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getProjectForViewer, updateMilestoneStatus } from '@amberflow/core/projects/projectStore';
import { checkViewer, guardFailureResponse } from '@amberflow/core/auth/guards';

export const dynamic = 'force-dynamic';

const patchSchema = z.object({
  action: z.literal('updateMilestone'),
  milestoneId: z.string().min(1),
  status: z.enum(['completed', 'in_progress', 'pending', 'blocked']),
});

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await checkViewer();
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const viewer = guard.viewer;

    const { id } = await params;
    const project = await getProjectForViewer(id, viewer);
    if (!project) return NextResponse.json({ error: 'Project not found.' }, { status: 404 });

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    console.error('Project read error:', error);
    return NextResponse.json({ error: 'Failed to load project.' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await checkViewer();
    if (!guard.ok) return guardFailureResponse(guard.reason);
    const viewer = guard.viewer;

    const { id } = await params;
    const json = await request.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid update payload.' }, { status: 400 });
    }

    const result = await updateMilestoneStatus(
      id,
      viewer,
      parsed.data.milestoneId,
      parsed.data.status
    );

    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ project: result }, { status: 200 });
  } catch (error) {
    console.error('Project update error:', error);
    return NextResponse.json({ error: 'Failed to update project.' }, { status: 500 });
  }
}
