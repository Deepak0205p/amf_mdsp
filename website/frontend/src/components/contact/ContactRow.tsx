'use client';

import { ContactRowDesktop, type ContactRowProps } from './desktop/ContactRow';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactRowMobile } from './mobile/ContactRow';

export function ContactRow(props: ContactRowProps) {
  const isMobile = useIsMobile();
  return isMobile ? <ContactRowMobile {...props} /> : <ContactRowDesktop {...props} />;
}
