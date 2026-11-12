import { handleGetLeads, handlePatchLead } from '@amberflow/core/operations/apiHandlers';

export const dynamic = 'force-dynamic';

export async function GET() {
  return handleGetLeads();
}

export async function PATCH(request: Request) {
  return handlePatchLead(request);
}
