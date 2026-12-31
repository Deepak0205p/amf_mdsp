'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Mail, MapPin } from 'lucide-react';
import { STUDIO_EMAIL } from '@/data/agency';

interface FooterGroupProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

function FooterAccordion({ id, title, children }: FooterGroupProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#171717]/[0.10]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-[48px] w-full items-center justify-between py-2 text-left active:opacity-70 transition-opacity duration-150"
      >
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]">
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-[#C83E00] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && <div id={`${id}-panel`} className="pb-4 pt-1">{children}</div>}
    </div>
  );
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
  { href: '/start-project', label: 'Start a Project' },
];

const PORTAL_LINKS = [
  { href: '/login', label: 'Client Sign In' },
  { href: '/dashboard', label: 'Client Dashboard' },
  { href: '/portal/login', label: 'Team Portal' },
];

export function MobileFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden bg-[#F8EEE8] text-[#171717] border-t border-[#171717]/[0.12] px-4 pt-9 sm:px-6"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.75rem)' }}
    >
      {/* Intro block */}
      <div className="pb-6">
        <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C83E00] mb-2.5">
          Amber Flow Studio
        </span>
        <h2 className="font-nichrome text-[1.7rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#171717] m-0 [text-wrap:balance]">
          Websites, apps &amp; software built to last.
        </h2>
        <p className="mt-2 font-montreal text-[13px] text-[#5C524B] leading-relaxed m-0">
          Jabalpur &amp; Bhopal — working with founders and teams worldwide.
        </p>

        <Link
          href="/start-project"
          className="mt-5 inline-flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
        >
          <span>Start a Project</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 10L10 2M10 2H3.5M10 2V8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>

      {/* Compact collapsible groups — closed by default, tight rows */}
      <div className="border-t border-[#171717]/[0.10]">
        <FooterAccordion id="mf-nav" title="Navigation">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-0 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-[44px] items-center font-montreal text-[14px] font-medium text-[#171717] active:text-[#C83E00]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordion>

        <FooterAccordion id="mf-portals" title="Portals">
          <ul className="flex flex-col list-none m-0 p-0">
            {PORTAL_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-[44px] items-center font-montreal text-[14px] font-medium text-[#171717] active:text-[#C83E00]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordion>

        <FooterAccordion id="mf-contact" title="Contact">
          <div className="flex flex-col gap-0.5">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="flex min-h-[44px] items-center gap-3 font-montreal text-[14px] font-semibold text-[#171717] active:text-[#C83E00]"
            >
              <Mail className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
              <span>{STUDIO_EMAIL}</span>
            </a>
            <div className="flex min-h-[44px] items-center gap-3 font-montreal text-[13px] text-[#5C524B]">
              <MapPin className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
              <span>Reply within 24 business hours</span>
            </div>
          </div>
        </FooterAccordion>
      </div>

      {/* Legal row */}
      <div className="flex items-center justify-between gap-2 pt-5">
        <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#5C524B] m-0">
          © {year} AMBER FLOW STUDIO
        </p>
        <div className="flex items-center">
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center px-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5C524B] active:text-[#C83E00]"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="inline-flex min-h-[44px] items-center px-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5C524B] active:text-[#C83E00]"
          >
            Terms
          </Link>
        </div>
      </div>

      {/* Giant editorial wordmark — clipped at the baseline like a print colophon */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pt-3">
        <p className="font-nichrome font-bold uppercase leading-[0.82] tracking-[-0.035em] text-[#171717]/[0.08] text-[clamp(4rem,21vw,9rem)] whitespace-nowrap m-0 -ml-1">
          Amber Flow
        </p>
      </div>
    </footer>
  );
}

export default MobileFooter;
