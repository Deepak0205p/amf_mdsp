import { handlePostSheetSync } from '@amberflow/core/operations/apiHandlers';

export async function POST(request: Request) {
  return handlePostSheetSync(request);
}
