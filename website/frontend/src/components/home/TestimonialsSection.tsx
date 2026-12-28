'use client';

import { TestimonialsSection as DesktopTestimonialsSection } from '@/components/home/desktop/TestimonialsSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { TestimonialsSection as MobileTestimonialsSection } from '@/components/home/mobile/TestimonialsSection';

export function TestimonialsSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTestimonialsSection /> : <DesktopTestimonialsSection />;
}
