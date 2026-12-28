'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { SectionHeading as DesktopSectionHeading, type SectionHeadingProps } from './desktop/SectionHeading';
import { SectionHeading as MobileSectionHeading } from './mobile/SectionHeading';

export function SectionHeading(props: SectionHeadingProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSectionHeading {...props} /> : <DesktopSectionHeading {...props} />;
}

export default SectionHeading;
