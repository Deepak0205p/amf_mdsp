'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopContractCenter, type ContractCenterProps } from '@/desktop/dashboard/ContractCenter';
import { MobileContractCenter } from '@/mobile/dashboard/ContractCenter';

export function ContractCenter(props: ContractCenterProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileContractCenter {...props} /> : <DesktopContractCenter {...props} />;
}
