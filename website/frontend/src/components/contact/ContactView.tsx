'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactPageMobile } from '@/mobile/contact/ContactPageMobile';

export function ContactView({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  return isMobile ? <ContactPageMobile /> : <>{children}</>;
}
