'use client';

import { DecorGraphicDesktop } from './desktop/DecorGraphic';
import { useIsMobile } from '@/lib/useIsMobile';
import { DecorGraphicMobile } from './mobile/DecorGraphic';

export function DecorGraphic() {
  const isMobile = useIsMobile();
  return isMobile ? <DecorGraphicMobile /> : <DecorGraphicDesktop />;
}
