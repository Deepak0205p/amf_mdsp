import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findUserByEmail } from '@/lib/auth/userStore';
import {
  buildActivityFeed,
  createProject,
  filterProjectsForViewer,
  readAllProjects,
} from '@/lib/projects/projectStore';
import { requireViewer } from '@/lib/projects/viewer';

export const dynamic = 'force-dynamic';

const createProjectSchema = z.object({
  clientEmail: z.string().email('A valid client email is required'),
  clientName: z.string().trim().min(2).optional(),
  title: z.string().trim().min(3, 'Project title must be at least 3 characters'),
  service: z.string().trim().min(2),
  description: z.string().trim().max(1200).optional(),
  budget: z.coerce.number().min(0),
  currency: z.string().trim().length(3).default('INR'),
  startDate: z.string().min(4),
  targetDate: z.string().min(4),
  stagingUrl: z.string().trim().optional(),
  milestones: z
    .array(z.object({ title: z.string().trim().min(2), dueDate: z.string().optional() }))
    .max(20)
    .optional(),
  createContract: z.boolean().optional(),
  contractValue: z.coerce.number().optional(),
  contractTitle: z.string().trim().optional(),
});

export async function GET() {
  try {
    const viewer = await requireViewer();
    if (!viewer) {
      return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
    }

    const all = await readAllProjects();
    const projects = filterProjectsForViewer(all, viewer);
    const activity = buildActivityFeed(projects, 10);

    return NextResponse.json({ projects, activity }, { status: 200 });
  } catch (error) {
    console.error('Projects list error:', error);
    return NextResponse.json({ error: 'Failed to load projects.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const viewer = await requireViewer();
    if (!viewer) return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
    if (viewer.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required to create projects.' }, { status: 403 });
    }

    const json = await request.json();
    const parsed = createProjectSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || 'Invalid project data.' },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const client = await findUserByEmail(input.clientEmail.toLowerCase().trim());

    const project = await createProject({
      ...input,
      clientId: client?.id,
      clientName: input.clientName || client?.name,
      clientEmail: input.clientEmail.toLowerCase().trim(),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error('Project creation error:', error);
    return NextResponse.json({ error: 'Failed to create project.' }, { status: 500 });
  }
}
