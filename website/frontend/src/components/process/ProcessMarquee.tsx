'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProcessMarquee as DesktopProcessMarquee } from './desktop/ProcessMarquee';
import { ProcessMarquee as MobileProcessMarquee } from './mobile/ProcessMarquee';

export function ProcessMarquee() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProcessMarquee /> : <DesktopProcessMarquee />;
}
