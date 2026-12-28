'use client';

import DesktopThreeHeroCanvas from '@/desktop/home/ThreeHeroCanvas';
import { useIsMobile } from '@/lib/useIsMobile';
import MobileThreeHeroCanvas from '@/mobile/home/ThreeHeroCanvas';

export default function ThreeHeroCanvas() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileThreeHeroCanvas /> : <DesktopThreeHeroCanvas />;
}
