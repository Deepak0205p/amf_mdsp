'use client';

import { ServicesPreview as DesktopServicesPreview } from '@/components/home/desktop/ServicesPreview';
import { useIsMobile } from '@/lib/useIsMobile';
import { ServicesPreview as MobileServicesPreview } from '@/components/home/mobile/ServicesPreview';

export function ServicesPreview() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileServicesPreview /> : <DesktopServicesPreview />;
}
