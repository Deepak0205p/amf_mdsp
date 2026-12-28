'use client';

import React from 'react';
import { DesktopMagneticCta, type MagneticCtaProps } from './desktop/MagneticCta';
import { MobileMagneticCta } from './mobile/MagneticCta';

export type { MagneticCtaProps };

export function MagneticCta(props: MagneticCtaProps) {
  return (
    <>
      <span className="hidden md:inline-flex">
        <DesktopMagneticCta {...props} />
      </span>
      <span className="inline-flex md:hidden">
        <MobileMagneticCta {...props} />
      </span>
    </>
  );
}

export default MagneticCta;
