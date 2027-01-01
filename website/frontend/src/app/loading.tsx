import React from 'react';

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="fixed top-0 left-0 right-0 z-[70] pointer-events-none"
    >
      <div className="h-[3px] w-full bg-gradient-to-r from-[#C83E00] via-[#FF5400] to-[#C83E00] animate-pulse" />
    </div>
  );
}
