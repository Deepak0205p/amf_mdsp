'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Mail, MapPin } from 'lucide-react';
import { STUDIO_EMAIL } from '@/data/agency';

interface FooterGroupProps {
  id: string;
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function FooterAccordion({ id, title, defaultOpen = false, children }: FooterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#171717]/[0.12]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-[54px] w-full items-center justify-between py-3 text-left active:scale-[0.99] transition-transform duration-150 ease-out"
      >
        <span className="font-nichrome text-[15px] font-bold uppercase tracking-[0.12em] text-[#171717]">
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-5 w-5 text-[#C83E00] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div id={`${id}-panel`} className="pb-4 pt-1">
          {children}
        </div>
      )}
    </div>
  );
}

export function MobileFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[#F8EEE8] text-[#171717] border-t border-[#171717]/[0.12] px-4 pt-10"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 2rem)' }}
    >
      {/* Studio intro */}
      <div className="pb-7 border-b border-[#171717]/[0.12]">
        <span className="block font-nichrome text-xs font-bold uppercase tracking-[0.16em] text-[#C83E00] mb-2">
          Amber Flow Studio
        </span>
        <h2 className="font-nichrome text-[clamp(1.75rem,7.5vw,2.25rem)] font-bold uppercase leading-[1.0] tracking-[-0.02em] text-[#171717] m-0 [text-wrap:balance]">
          Websites, apps &amp; software built to last.
        </h2>
        <p className="mt-2.5 font-montreal text-sm text-[#5C524B] leading-relaxed m-0">
          Jabalpur &amp; Bhopal. Partnering with founders and teams worldwide.
        </p>

        <Link
          href="/start-project"
          className="mt-5 inline-flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#171717] pl-6 pr-2 font-montreal text-[15px] font-semibold text-[#FFFFFF] active:scale-[0.97] active:brightness-95 transition-all duration-150 ease-out"
        >
          <span>Start a Project</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5400] text-[#171717]">
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Collapsible single-column groups */}
      <div>
        <FooterAccordion id="mf-nav" title="Navigation" defaultOpen>
          <ul className="flex flex-col list-none m-0 p-0">
            {[
              { href: '/', label: 'Home' },
              { href: '/services', label: 'Services' },
              { href: '/about', label: 'About' },
              { href: '/work', label: 'Work' },
              { href: '/contact', label: 'Contact' },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-[48px] items-center font-montreal text-[15px] font-medium text-[#171717] active:text-[#C83E00]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordion>

        <FooterAccordion id="mf-portals" title="Portals">
          <ul className="flex flex-col list-none m-0 p-0">
            {[
              { href: '/login', label: 'Client Sign In' },
              { href: '/dashboard', label: 'Client Dashboard' },
              { href: '/portal/login', label: 'Team Portal' },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-[48px] items-center font-montreal text-[15px] font-medium text-[#171717] active:text-[#C83E00]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordion>

        <FooterAccordion id="mf-contact" title="Contact" defaultOpen>
          <div className="flex flex-col gap-1">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="flex min-h-[48px] items-center gap-3 font-montreal text-[15px] font-semibold text-[#171717] active:text-[#C83E00]"
            >
              <Mail className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
              <span>{STUDIO_EMAIL}</span>
            </a>
            <div className="flex min-h-[44px] items-center gap-3 font-montreal text-sm text-[#5C524B]">
              <MapPin className="h-4 w-4 text-[#C83E00] shrink-0" aria-hidden="true" />
              <span>Jabalpur &amp; Bhopal · Reply within 24 business hours</span>
            </div>
          </div>
        </FooterAccordion>
      </div>

      {/* Legal row */}
      <div className="pt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="font-montreal text-xs font-medium text-[#5C524B] m-0">
          © {year} Amber Flow Studio
        </p>
        <div className="flex items-center gap-1">
          <Link
            href="/privacy"
            className="inline-flex min-h-[48px] items-center px-2.5 font-montreal text-xs font-medium text-[#5C524B] active:text-[#C83E00]"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="inline-flex min-h-[48px] items-center px-2.5 font-montreal text-xs font-medium text-[#5C524B] active:text-[#C83E00]"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default MobileFooter;
