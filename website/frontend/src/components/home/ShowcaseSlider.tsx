'use client';

import { ShowcaseSlider as DesktopShowcaseSlider } from '@/desktop/home/ShowcaseSlider';
import { useIsMobile } from '@/lib/useIsMobile';
import { ShowcaseSlider as MobileShowcaseSlider } from '@/mobile/home/ShowcaseSlider';

export function ShowcaseSlider() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileShowcaseSlider /> : <DesktopShowcaseSlider />;
}
