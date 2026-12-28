'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopLoadingScreen } from './desktop/LoadingScreen';
import { MobileLoadingScreen } from './mobile/LoadingScreen';

export function LoadingScreen() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileLoadingScreen /> : <DesktopLoadingScreen />;
}
