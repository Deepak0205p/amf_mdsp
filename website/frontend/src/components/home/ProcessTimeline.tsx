'use client';

import { ProcessTimeline as DesktopProcessTimeline } from '@/components/home/desktop/ProcessTimeline';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProcessTimeline as MobileProcessTimeline } from '@/components/home/mobile/ProcessTimeline';

export function ProcessTimeline() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProcessTimeline /> : <DesktopProcessTimeline />;
}
