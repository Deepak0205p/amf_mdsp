'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopFooter } from '@/desktop/layout/Footer';
import { MobileFooter } from '@/mobile/layout/Footer';

export function Footer() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFooter /> : <DesktopFooter />;
}
export default Footer;
