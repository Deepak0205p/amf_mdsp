'use client';

import { AboutApproachDesktop } from './desktop/AboutApproach';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutApproachMobile } from './mobile/AboutApproach';

export function AboutApproach() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutApproachMobile /> : <AboutApproachDesktop />;
}
