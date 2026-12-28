'use client';

import { ContactFormDesktop } from '@/desktop/contact/ContactForm';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactFormMobile } from '@/mobile/contact/ContactForm';

export function ContactForm() {
  const isMobile = useIsMobile();
  return isMobile ? <ContactFormMobile /> : <ContactFormDesktop />;
}
