'use client';

import { StatementSection as DesktopStatementSection } from '@/components/home/desktop/StatementSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { StatementSection as MobileStatementSection } from '@/components/home/mobile/StatementSection';

export function StatementSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileStatementSection /> : <DesktopStatementSection />;
}
