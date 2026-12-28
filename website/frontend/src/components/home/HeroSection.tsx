'use client';

import { HeroSection as DesktopHeroSection } from '@/desktop/home/HeroSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { HeroSection as MobileHeroSection } from '@/mobile/home/HeroSection';

export function HeroSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileHeroSection /> : <DesktopHeroSection />;
}
