'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopTechStackMarquee } from './desktop/TechStackMarquee';
import { MobileTechStackMarquee } from './mobile/TechStackMarquee';

export function TechStackMarquee() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTechStackMarquee /> : <DesktopTechStackMarquee />;
}
