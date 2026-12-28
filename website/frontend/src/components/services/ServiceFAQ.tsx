'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import {
  ServiceFAQ as DesktopServiceFAQ,
  type ServiceFAQItem,
  type ServiceFAQProps,
} from '@/desktop/services/ServiceFAQ';
import { ServiceFAQ as MobileServiceFAQ } from '@/mobile/services/ServiceFAQ';

export type { ServiceFAQItem };

export const ServiceFAQ: React.FC<ServiceFAQProps> = (props) => {
  const isMobile = useIsMobile();
  return isMobile ? <MobileServiceFAQ {...props} /> : <DesktopServiceFAQ {...props} />;
};
