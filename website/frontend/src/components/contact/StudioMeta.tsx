'use client';

import { StudioMetaDesktop, type StudioMetaProps } from './desktop/StudioMeta';
import { useIsMobile } from '@/lib/useIsMobile';
import { StudioMetaMobile } from './mobile/StudioMeta';

export function StudioMeta(props: StudioMetaProps) {
  const isMobile = useIsMobile();
  return isMobile ? <StudioMetaMobile {...props} /> : <StudioMetaDesktop {...props} />;
}
