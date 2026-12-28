'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopDashboardHeader, type DashboardHeaderProps } from './desktop/DashboardHeader';
import { MobileDashboardHeader } from './mobile/DashboardHeader';

export function DashboardHeader(props: DashboardHeaderProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileDashboardHeader {...props} /> : <DesktopDashboardHeader {...props} />;
}
