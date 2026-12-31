'use client';

import React from 'react';
import { useIsMobile } from '@/lib/useIsMobile';
import type { ServiceDetail } from '@/data/services';
import type { RoadmapPhase } from '@/data/phaseRoadmaps';
import { ServiceDetailPageMobile } from '@/mobile/services/ServiceDetailPageMobile';

interface ServiceDetailViewProps {
  service: ServiceDetail;
  prevService: Pick<ServiceDetail, 'slug' | 'title'>;
  nextService: Pick<ServiceDetail, 'slug' | 'title'>;
  phaseData: RoadmapPhase[] | null;
  children: React.ReactNode;
}

export function ServiceDetailView({
  service,
  prevService,
  nextService,
  phaseData,
  children,
}: ServiceDetailViewProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <ServiceDetailPageMobile
        service={service}
        prevService={prevService}
        nextService={nextService}
        phaseData={phaseData}
      />
    );
  }

  return <>{children}</>;
}
