'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopActivityFeed, type ActivityItem } from '@/desktop/dashboard/ActivityFeed';
import { MobileActivityFeed } from '@/mobile/dashboard/ActivityFeed';

export type { ActivityItem };

export function ActivityFeed({ events, emptyHint }: { events: ActivityItem[]; emptyHint?: string }) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileActivityFeed events={events} emptyHint={emptyHint} /> : <DesktopActivityFeed events={events} emptyHint={emptyHint} />;
}
