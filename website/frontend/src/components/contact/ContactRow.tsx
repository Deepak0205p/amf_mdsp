'use client';

import { ContactRowDesktop, type ContactRowProps } from '@/desktop/contact/ContactRow';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactRowMobile } from '@/mobile/contact/ContactRow';

export function ContactRow(props: ContactRowProps) {
  const isMobile = useIsMobile();
  return isMobile ? <ContactRowMobile {...props} /> : <ContactRowDesktop {...props} />;
}
