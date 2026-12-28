'use client';

import { AboutGalleryDesktop } from '@/desktop/about/AboutGallery';
import { useIsMobile } from '@/lib/useIsMobile';
import { AboutGalleryMobile } from '@/mobile/about/AboutGallery';

export function AboutGallery() {
  const isMobile = useIsMobile();
  return isMobile ? <AboutGalleryMobile /> : <AboutGalleryDesktop />;
}
