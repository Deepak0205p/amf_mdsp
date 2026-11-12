import { handlePatchProposal } from '@amberflow/core/operations/apiHandlers';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return handlePatchProposal(request, id);
}
