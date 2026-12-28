'use client';

import { AboutHeroDesktop } from './desktop/AboutHero';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutHeroMobile } from './mobile/AboutHero';

export function AboutHero() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutHeroMobile /> : <AboutHeroDesktop />;
}
