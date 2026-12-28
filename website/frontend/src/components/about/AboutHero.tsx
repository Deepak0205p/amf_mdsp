'use client';

import { AboutHeroDesktop } from '@/desktop/about/AboutHero';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutHeroMobile } from '@/mobile/about/AboutHero';

export function AboutHero() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutHeroMobile /> : <AboutHeroDesktop />;
}
