'use client';

import React from 'react';
import { DesktopStrokeNavLink, type StrokeNavLinkProps } from '@/desktop/ui/StrokeNavLink';
import { MobileStrokeNavLink } from '@/mobile/ui/StrokeNavLink';

export type { StrokeNavLinkProps };

export function StrokeNavLink(props: StrokeNavLinkProps) {
  return (
    <>
      <span className="hidden md:inline-flex">
        <DesktopStrokeNavLink {...props} />
      </span>
      <span className="inline-flex md:hidden">
        <MobileStrokeNavLink {...props} />
      </span>
    </>
  );
}

export default StrokeNavLink;
