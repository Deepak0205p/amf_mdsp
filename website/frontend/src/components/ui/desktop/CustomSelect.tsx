'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CustomSelectOption {
  value: string;
  label: string;
  isAction?: boolean;
}

export interface CustomSelectProps {
  id?: string;
  options: CustomSelectOption[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function DesktopCustomSelect({
  id,
  options,
  value,
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  className = '',
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optValue: string) => {
    onChange?.(optValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between text-left rounded-full border bg-studio-cream px-5 py-3.5 text-sm transition-all duration-200 outline-none ${
          disabled
            ? 'opacity-50 cursor-not-allowed border-studio-charcoal/10'
            : isOpen
            ? 'border-studio-orange ring-2 ring-studio-orange/20 cursor-pointer shadow-sm'
            : 'border-studio-charcoal/20 hover:border-studio-charcoal/40 cursor-pointer'
        }`}
      >
        <span
          className={`truncate font-sans ${
            selectedOption ? 'text-studio-charcoal font-medium' : 'text-studio-charcoal/40'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`ml-2 h-4 w-4 shrink-0 text-studio-charcoal/50 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#C83E00]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            role="listbox"
            className="absolute left-0 right-0 z-50 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-studio-charcoal/15 bg-studio-cream p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-md"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-sans transition-colors duration-150 ${
                    opt.isAction
                      ? 'text-[#C83E00] font-semibold hover:bg-studio-orange/10'
                      : isSelected
                      ? 'bg-studio-orange text-white font-medium shadow-sm'
                      : 'text-studio-charcoal/80 hover:bg-black/5 hover:text-studio-charcoal'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="ml-2 h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
