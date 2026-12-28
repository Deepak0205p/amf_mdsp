'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopNewProjectModal, type NewProjectModalProps } from '@/desktop/dashboard/NewProjectModal';
import { MobileNewProjectModal } from '@/mobile/dashboard/NewProjectModal';

export function NewProjectModal(props: NewProjectModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileNewProjectModal {...props} /> : <DesktopNewProjectModal {...props} />;
}
