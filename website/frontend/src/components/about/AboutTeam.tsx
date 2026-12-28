'use client';

import { AboutTeamDesktop } from '@/desktop/about/AboutTeam';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutTeamMobile } from '@/mobile/about/AboutTeam';

export function AboutTeam() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutTeamMobile /> : <AboutTeamDesktop />;
}
