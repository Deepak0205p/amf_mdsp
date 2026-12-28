'use client';

import DesktopThreeHeroCanvas from '@/components/home/desktop/ThreeHeroCanvas';
import { useIsMobile } from '@/lib/useIsMobile';
import MobileThreeHeroCanvas from '@/components/home/mobile/ThreeHeroCanvas';

export default function ThreeHeroCanvas() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileThreeHeroCanvas /> : <DesktopThreeHeroCanvas />;
}
