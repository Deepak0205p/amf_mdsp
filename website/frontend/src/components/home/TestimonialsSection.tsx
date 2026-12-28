'use client';

import { TestimonialsSection as DesktopTestimonialsSection } from '@/desktop/home/TestimonialsSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { TestimonialsSection as MobileTestimonialsSection } from '@/mobile/home/TestimonialsSection';

export function TestimonialsSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTestimonialsSection /> : <DesktopTestimonialsSection />;
}
