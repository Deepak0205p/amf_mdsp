'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopNavbar } from './desktop/Navbar';
import { MobileNavbar } from './mobile/Navbar';
import { NavbarParticleDissolve } from './NavbarParticleDissolve';

export function Navbar() {
  const isMobile = useIsMobile();
  return (
    <>
      <NavbarParticleDissolve />
      {isMobile ? <MobileNavbar /> : <DesktopNavbar />}
    </>
  );
}

export { Footer } from './Footer';
