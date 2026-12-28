'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopStatStrip, type Metric } from './desktop/StatStrip';
import { MobileStatStrip } from './mobile/StatStrip';

export type { Metric };

export function StatStrip({ metrics }: { metrics: Metric[] }) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileStatStrip metrics={metrics} /> : <DesktopStatStrip metrics={metrics} />;
}
