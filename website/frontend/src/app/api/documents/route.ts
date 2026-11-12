import { handleGetDocuments, handlePostDocument } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetDocuments(request);
}

export async function POST(request: Request) {
  return handlePostDocument(request);
}
