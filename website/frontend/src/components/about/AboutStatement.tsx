'use client';

import { AboutStatementDesktop } from '@/desktop/about/AboutStatement';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutStatementMobile } from '@/mobile/about/AboutStatement';

export function AboutStatement() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutStatementMobile /> : <AboutStatementDesktop />;
}
