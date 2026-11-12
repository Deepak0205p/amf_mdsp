import { handleGetProjectsBundle, handlePostProject } from '@amberflow/core/operations/apiHandlers';

export const dynamic = 'force-dynamic';

export async function GET() {
  return handleGetProjectsBundle();
}

export async function POST(request: Request) {
  return handlePostProject(request);
}
