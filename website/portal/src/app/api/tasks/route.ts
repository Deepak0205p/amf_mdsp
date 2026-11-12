import { handleGetTasks, handlePostTask, handlePatchTask } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetTasks(request);
}

export async function POST(request: Request) {
  return handlePostTask(request);
}

export async function PATCH(request: Request) {
  return handlePatchTask(request);
}
