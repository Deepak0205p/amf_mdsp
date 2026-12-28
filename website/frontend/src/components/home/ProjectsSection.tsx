'use client';

import { ProjectsSection as DesktopProjectsSection } from '@/components/home/desktop/ProjectsSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProjectsSection as MobileProjectsSection } from '@/components/home/mobile/ProjectsSection';

export function ProjectsSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProjectsSection /> : <DesktopProjectsSection />;
}
