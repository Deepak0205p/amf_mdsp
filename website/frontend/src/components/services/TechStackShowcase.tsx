'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import {
  TechStackShowcase as DesktopTechStackShowcase,
  type TechStackShowcaseProps,
} from './desktop/TechStackShowcase';
import { TechStackShowcase as MobileTechStackShowcase } from './mobile/TechStackShowcase';

export const TechStackShowcase: React.FC<TechStackShowcaseProps> = (props) => {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTechStackShowcase {...props} /> : <DesktopTechStackShowcase {...props} />;
};
