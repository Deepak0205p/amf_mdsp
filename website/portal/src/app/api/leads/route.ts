import { handleGetLeads, handlePatchLead } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetLeads(request);
}

export async function PATCH(request: Request) {
  return handlePatchLead(request);
}
