'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProcessHero as DesktopProcessHero, type ProcessHeroProps } from '@/desktop/process/ProcessHero';
import { ProcessHero as MobileProcessHero } from '@/mobile/process/ProcessHero';

export function ProcessHero(props: ProcessHeroProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProcessHero {...props} /> : <DesktopProcessHero {...props} />;
}
