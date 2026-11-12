import { handleGetProjectById, handlePatchProject } from '@amberflow/core/operations/apiHandlers';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handleGetProjectById(id);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handlePatchProject(request, id);
}
