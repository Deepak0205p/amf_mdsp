'use client';

import { StatementSection as DesktopStatementSection } from '@/desktop/home/StatementSection';
import { useIsMobile } from '@/lib/useIsMobile';
import { StatementSection as MobileStatementSection } from '@/mobile/home/StatementSection';

export function StatementSection() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileStatementSection /> : <DesktopStatementSection />;
}
