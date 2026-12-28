'use client';

import { SocialLinksDesktop, type SocialLinksProps } from '@/desktop/contact/SocialLinks';
import { useIsMobile } from '@/lib/useIsMobile';
import { SocialLinksMobile } from '@/mobile/contact/SocialLinks';

export function SocialLinks(props: SocialLinksProps) {
  const isMobile = useIsMobile();
  return isMobile ? <SocialLinksMobile {...props} /> : <SocialLinksDesktop {...props} />;
}
