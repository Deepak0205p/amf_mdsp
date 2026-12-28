'use client';

import { ProjectsSection as DesktopProjectsSection } from '@/desktop/home/ProjectsSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { ProjectsSection as MobileProjectsSection } from '@/mobile/home/ProjectsSection';

export function ProjectsSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProjectsSection /> : <DesktopProjectsSection />;
}
