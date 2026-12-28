'use client';

import { FaqSection as DesktopFaqSection } from '@/desktop/home/FaqSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { FaqSection as MobileFaqSection } from '@/mobile/home/FaqSection';

export function FaqSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFaqSection /> : <DesktopFaqSection />;
}
