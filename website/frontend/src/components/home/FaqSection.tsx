'use client';

import { FaqSection as DesktopFaqSection } from '@/components/home/desktop/FaqSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { FaqSection as MobileFaqSection } from '@/components/home/mobile/FaqSection';

export function FaqSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFaqSection /> : <DesktopFaqSection />;
}
