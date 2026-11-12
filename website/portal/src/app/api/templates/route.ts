import { handleGetTemplates, handlePatchTemplate } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetTemplates(request);
}

export async function PATCH(request: Request) {
  return handlePatchTemplate(request);
}
