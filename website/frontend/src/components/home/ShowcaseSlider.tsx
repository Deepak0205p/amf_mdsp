'use client';

import { ShowcaseSlider as DesktopShowcaseSlider } from '@/components/home/desktop/ShowcaseSlider';
import { useIsMobile } from '@/lib/useIsMobile';
import { ShowcaseSlider as MobileShowcaseSlider } from '@/components/home/mobile/ShowcaseSlider';

export function ShowcaseSlider() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileShowcaseSlider /> : <DesktopShowcaseSlider />;
}
