'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopSupportPanel } from '@/desktop/dashboard/SupportPanel';
import { MobileSupportPanel } from '@/mobile/dashboard/SupportPanel';

export function SupportPanel() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSupportPanel /> : <DesktopSupportPanel />;
}
