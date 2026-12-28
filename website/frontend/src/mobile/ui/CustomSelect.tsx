'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { CustomSelectProps } from '@/desktop/ui/CustomSelect';

/**
 * Touch-friendly native <select> variant for mobile devices.
 * Provides OS-native wheel/sheet picker with zero JS dropdown overhead.
 */
export function MobileCustomSelect({
  id,
  options,
  value = '',
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  className = '',
}: CustomSelectProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full appearance-none rounded-full border bg-studio-cream px-5 py-3.5 pr-10 text-sm font-sans outline-none transition-colors ${
          disabled
            ? 'opacity-50 cursor-not-allowed border-studio-charcoal/10'
            : 'border-studio-charcoal/20 focus:border-studio-orange focus:ring-2 focus:ring-studio-orange/20'
        } ${value ? 'text-studio-charcoal font-medium' : 'text-studio-charcoal/50'}`}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-studio-charcoal/50"
        aria-hidden="true"
      />
    </div>
  );
}
