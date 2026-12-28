'use client';

import { SocialLinksDesktop, type SocialLinksProps } from './desktop/SocialLinks';
import { useIsMobile } from '@/lib/useIsMobile';
import { SocialLinksMobile } from './mobile/SocialLinks';

export function SocialLinks(props: SocialLinksProps) {
  const isMobile = useIsMobile();
  return isMobile ? <SocialLinksMobile {...props} /> : <SocialLinksDesktop {...props} />;
}
