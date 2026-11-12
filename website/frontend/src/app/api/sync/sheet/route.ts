import { handleSyncSheet } from '@amberflow/core/operations/apiHandlers';

export const dynamic = 'force-dynamic';

export async function POST() {
  return handleSyncSheet();
}
