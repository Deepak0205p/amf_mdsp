'use client';

import { AboutApproachDesktop } from '@/desktop/about/AboutApproach';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutApproachMobile } from '@/mobile/about/AboutApproach';

export function AboutApproach() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutApproachMobile /> : <AboutApproachDesktop />;
}
