'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProcessSupport as DesktopProcessSupport } from '@/desktop/process/ProcessSupport';
import { ProcessSupport as MobileProcessSupport } from '@/mobile/process/ProcessSupport';

export function ProcessSupport() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProcessSupport /> : <DesktopProcessSupport />;
}
