import { handleGetAudit } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetAudit(request);
}
