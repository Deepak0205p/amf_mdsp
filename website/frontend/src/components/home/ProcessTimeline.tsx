'use client';

import { ProcessTimeline as DesktopProcessTimeline } from '@/desktop/home/ProcessTimeline';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProcessTimeline as MobileProcessTimeline } from '@/mobile/home/ProcessTimeline';

export function ProcessTimeline() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProcessTimeline /> : <DesktopProcessTimeline />;
}
