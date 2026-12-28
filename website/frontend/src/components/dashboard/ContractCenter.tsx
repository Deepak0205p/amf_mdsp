'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopContractCenter, type ContractCenterProps } from './desktop/ContractCenter';
import { MobileContractCenter } from './mobile/ContractCenter';

export function ContractCenter(props: ContractCenterProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileContractCenter {...props} /> : <DesktopContractCenter {...props} />;
}
