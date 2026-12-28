'use client';

import { AboutTeamDesktop } from './desktop/AboutTeam';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutTeamMobile } from './mobile/AboutTeam';

export function AboutTeam() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutTeamMobile /> : <AboutTeamDesktop />;
}
