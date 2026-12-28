'use client';

import { ContactHeroDesktop, type ContactHeroProps } from '@/desktop/contact/ContactHero';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactHeroMobile } from '@/mobile/contact/ContactHero';

export function ContactHero(props: ContactHeroProps) {
  const isMobile = useIsMobile();
  return isMobile ? <ContactHeroMobile {...props} /> : <ContactHeroDesktop {...props} />;
}
