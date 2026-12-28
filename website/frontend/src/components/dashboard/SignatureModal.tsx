'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import { DesktopSignatureModal, type SignatureModalProps } from '@/desktop/dashboard/SignatureModal';
import { MobileSignatureModal } from '@/mobile/dashboard/SignatureModal';

export function SignatureModal(props: SignatureModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSignatureModal {...props} /> : <DesktopSignatureModal {...props} />;
}
