'use client';

import { AboutGalleryDesktop } from './desktop/AboutGallery';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutGalleryMobile } from './mobile/AboutGallery';

export function AboutGallery() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutGalleryMobile /> : <AboutGalleryDesktop />;
}
