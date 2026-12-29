'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopNavbar } from '@/desktop/layout/Navbar';
import { MobileNavbar } from '@/mobile/layout/Navbar';

export function Navbar() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileNavbar /> : <DesktopNavbar />;
}

export { Footer } from './Footer';
