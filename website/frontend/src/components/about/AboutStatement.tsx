'use client';

import { AboutStatementDesktop } from './desktop/AboutStatement';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutStatementMobile } from './mobile/AboutStatement';

export function AboutStatement() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutStatementMobile /> : <AboutStatementDesktop />;
}
