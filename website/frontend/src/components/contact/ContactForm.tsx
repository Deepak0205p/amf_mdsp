'use client';

import { ContactFormDesktop } from './desktop/ContactForm';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactFormMobile } from './mobile/ContactForm';

export function ContactForm() {
  const isMobile = useIsMobile();
  return isMobile ? <ContactFormMobile /> : <ContactFormDesktop />;
}
