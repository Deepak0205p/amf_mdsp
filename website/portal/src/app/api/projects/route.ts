import { handleGetProjects, handlePostProject } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetProjects(request);
}

export async function POST(request: Request) {
  return handlePostProject(request);
}
