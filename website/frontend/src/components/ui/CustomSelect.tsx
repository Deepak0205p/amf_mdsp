'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopCustomSelect, type CustomSelectOption, type CustomSelectProps } from '@/desktop/ui/CustomSelect';
import { MobileCustomSelect } from '@/mobile/ui/CustomSelect';

export type { CustomSelectOption, CustomSelectProps };

export function CustomSelect(props: CustomSelectProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileCustomSelect {...props} /> : <DesktopCustomSelect {...props} />;
}
