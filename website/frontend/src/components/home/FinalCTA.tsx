'use client';

import { FinalCTA as DesktopFinalCTA } from '@/components/home/desktop/FinalCTA';
import { useIsMobile } from '@/lib/useIsMobile';
import { FinalCTA as MobileFinalCTA } from '@/components/home/mobile/FinalCTA';

export function FinalCTA() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFinalCTA /> : <DesktopFinalCTA />;
}
