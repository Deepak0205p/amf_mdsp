'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { WindingTimeline as DesktopWindingTimeline } from './desktop/WindingTimeline';
import { WindingTimeline as MobileWindingTimeline } from './mobile/WindingTimeline';

export function WindingTimeline() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileWindingTimeline /> : <DesktopWindingTimeline />;
}
