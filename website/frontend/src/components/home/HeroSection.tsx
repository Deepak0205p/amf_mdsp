'use client';

import { HeroSection as DesktopHeroSection } from '@/components/home/desktop/HeroSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { HeroSection as MobileHeroSection } from '@/components/home/mobile/HeroSection';

export function HeroSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileHeroSection /> : <DesktopHeroSection />;
}
