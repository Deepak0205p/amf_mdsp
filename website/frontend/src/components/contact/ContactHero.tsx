'use client';

import { ContactHeroDesktop, type ContactHeroProps } from './desktop/ContactHero';
import { useIsMobile } from '@/lib/useIsMobile';
import { ContactHeroMobile } from './mobile/ContactHero';

export function ContactHero(props: ContactHeroProps) {
  const isMobile = useIsMobile();
  return isMobile ? <ContactHeroMobile {...props} /> : <ContactHeroDesktop {...props} />;
}
