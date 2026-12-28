'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopProvenTrackRecord } from '@/desktop/home/ProvenTrackRecord';
import { MobileProvenTrackRecord } from '@/mobile/home/ProvenTrackRecord';

export function ProvenTrackRecord() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProvenTrackRecord /> : <DesktopProvenTrackRecord />;
}
