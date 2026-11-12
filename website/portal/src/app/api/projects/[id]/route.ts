import { handleGetProjectById, handlePatchProjectById } from '@amberflow/core/operations/apiHandlers';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return handleGetProjectById(request, id);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return handlePatchProjectById(request, id);
}
