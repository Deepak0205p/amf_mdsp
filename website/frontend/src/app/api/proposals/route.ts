import { handleGetProposals, handlePostProposal } from '@amberflow/core/operations/apiHandlers';

export const dynamic = 'force-dynamic';

export async function GET() {
  return handleGetProposals();
}

export async function POST(request: Request) {
  return handlePostProposal(request);
}
