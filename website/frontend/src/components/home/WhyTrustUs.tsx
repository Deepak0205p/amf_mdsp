'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopWhyTrustUs } from '@/desktop/home/WhyTrustUs';
import { MobileWhyTrustUs } from '@/mobile/home/WhyTrustUs';

export function WhyTrustUs() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileWhyTrustUs /> : <DesktopWhyTrustUs />;
}
