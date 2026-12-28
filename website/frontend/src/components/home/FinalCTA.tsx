'use client';

import { FinalCTA as DesktopFinalCTA } from '@/desktop/home/FinalCTA';
import { useIsMobile } from '@/lib/useIsMobile';
import { FinalCTA as MobileFinalCTA } from '@/mobile/home/FinalCTA';

export function FinalCTA() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFinalCTA /> : <DesktopFinalCTA />;
}
