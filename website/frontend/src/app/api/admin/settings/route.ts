import { handleGetSettings, handlePatchSettings } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetSettings(request);
}

export async function PATCH(request: Request) {
  return handlePatchSettings(request);
}
