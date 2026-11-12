import { handleGetNotifications, handlePatchNotifications } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetNotifications(request);
}

export async function PATCH(request: Request) {
  return handlePatchNotifications(request);
}
