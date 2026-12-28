'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopSignatureModal, type SignatureModalProps } from './desktop/SignatureModal';
import { MobileSignatureModal } from './mobile/SignatureModal';

export function SignatureModal(props: SignatureModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSignatureModal {...props} /> : <DesktopSignatureModal {...props} />;
}
