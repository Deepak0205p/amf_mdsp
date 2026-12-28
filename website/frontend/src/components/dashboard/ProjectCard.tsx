'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopProjectCard, type ProjectCardProps } from '@/desktop/dashboard/ProjectCard';
import { MobileProjectCard } from '@/mobile/dashboard/ProjectCard';

export function ProjectCard(props: ProjectCardProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProjectCard {...props} /> : <DesktopProjectCard {...props} />;
}
