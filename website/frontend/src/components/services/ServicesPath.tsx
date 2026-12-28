'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { ServicesPath as DesktopServicesPath, type ServicesPathProps } from '@/desktop/services/ServicesPath';
import { ServicesPath as MobileServicesPath } from '@/mobile/services/ServicesPath';

export const ServicesPath: React.FC<ServicesPathProps> = (props) => {
  const isMobile = useIsMobile();
  return isMobile ? <MobileServicesPath {...props} /> : <DesktopServicesPath {...props} />;
};

export default ServicesPath;
