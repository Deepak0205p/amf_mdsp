import { handleGetAdminUsers, handlePostAdminEmployee } from '@amberflow/core/operations/apiHandlers';

export async function GET(request: Request) {
  return handleGetAdminUsers(request);
}

export async function POST(request: Request) {
  return handlePostAdminEmployee(request);
}
