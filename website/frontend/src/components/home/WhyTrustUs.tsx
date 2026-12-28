'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopWhyTrustUs } from './desktop/WhyTrustUs';
import { MobileWhyTrustUs } from './mobile/WhyTrustUs';

export function WhyTrustUs() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileWhyTrustUs /> : <DesktopWhyTrustUs />;
}
