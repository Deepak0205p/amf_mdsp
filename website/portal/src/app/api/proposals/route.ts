import { handleGetProposals, handlePostProposal } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetProposals(request);
}

export async function POST(request: Request) {
  return handlePostProposal(request);
}
