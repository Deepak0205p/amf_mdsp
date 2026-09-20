import React from 'react';
import Link from 'next/link';

export default function Loading() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Lightweight Route-Transition Loading Indicator Progress Bar (YouTube/GitHub style) */}
      <div className="h-1 bg-signal w-full animate-pulse shadow-signal-glow" />
    </div>
  );
}
