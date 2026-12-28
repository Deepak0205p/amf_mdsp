'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { StepExplorer as DesktopStepExplorer, type StepExplorerProps } from '@/desktop/process/StepExplorer';
import { StepExplorer as MobileStepExplorer } from '@/mobile/process/StepExplorer';

export function StepExplorer(props: StepExplorerProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileStepExplorer {...props} /> : <DesktopStepExplorer {...props} />;
}
