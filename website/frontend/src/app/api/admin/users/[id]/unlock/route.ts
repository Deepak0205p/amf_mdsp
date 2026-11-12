import { handleUserLockToggle } from '@amberflow/core/operations/apiHandlers';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return handleUserLockToggle(request, id, false);
}
