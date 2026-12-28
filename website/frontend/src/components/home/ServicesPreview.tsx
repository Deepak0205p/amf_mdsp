'use client';

import { ServicesPreview as DesktopServicesPreview } from '@/desktop/home/ServicesPreview';
import { useIsMobile } from '@/lib/useIsMobile';
import { ServicesPreview as MobileServicesPreview } from '@/mobile/home/ServicesPreview';

export function ServicesPreview() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileServicesPreview /> : <DesktopServicesPreview />;
}
