'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { WindingTimeline as DesktopWindingTimeline } from '@/desktop/process/WindingTimeline';
import { WindingTimeline as MobileWindingTimeline } from '@/mobile/process/WindingTimeline';

export function WindingTimeline() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileWindingTimeline /> : <DesktopWindingTimeline />;
}
