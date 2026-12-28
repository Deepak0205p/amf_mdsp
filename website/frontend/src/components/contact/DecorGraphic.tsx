'use client';

import { DecorGraphicDesktop } from '@/desktop/contact/DecorGraphic';
import { useIsMobile } from '@/lib/useIsMobile';
import { DecorGraphicMobile } from '@/mobile/contact/DecorGraphic';

export function DecorGraphic() {
  const isMobile = useIsMobile();
  return isMobile ? <DecorGraphicMobile /> : <DecorGraphicDesktop />;
}
