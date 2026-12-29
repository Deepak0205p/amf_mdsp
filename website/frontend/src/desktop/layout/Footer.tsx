'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/common/styles/footer.module.css';
import { STUDIO_EMAIL, STUDIO_HOURS } from '@/data/agency';

export function DesktopFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="group relative overflow-hidden bg-[#F8EEE8] text-[#333333] border-t border-[#171717]/[0.12] pt-16 pb-10 px-8">
      {/* Centered oversized background wordmark with navbar letter-roll hover animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-2 flex items-center justify-center overflow-hidden z-0"
      >
        <span className="flex overflow-hidden font-nichrome font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap text-[clamp(5.5rem,17vw,16rem)] text-[#FF5400]/[0.14]">
          {'AMBER\u00A0FLOW'.split('').map((char, idx) => (
            <span key={idx} className="relative inline-block overflow-hidden">
              <span
                style={{ transitionDelay: `${idx * 22}ms` }}
                className="inline-block font-nichrome transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                {char}
              </span>
              <span
                style={{ transitionDelay: `${idx * 22}ms` }}
                className="absolute left-0 top-full inline-block font-nichrome text-[#C83E00]/[0.24] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                {char}
              </span>
            </span>
          ))}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] space-y-10">
        {/* Top Grid */}
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-5 space-y-4">
            <h2 className="font-nichrome text-5xl uppercase tracking-tight text-[#333333] leading-[0.95]">
              Websites, apps &amp; software built to last.
            </h2>
            <p className="text-sm text-[#333333]/75 max-w-md leading-relaxed">
              Jabalpur &amp; Mumbai. Working with founders and teams worldwide.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link href="/start-project" className="two26-btn-orange !py-2.5 !px-5 text-xs">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/login" className="two26-btn !py-2.5 !px-5 text-xs">
                <span>Client Portal</span>
              </Link>
              <Link href="/portal/login" className="two26-btn !py-2.5 !px-5 text-xs">
                <span>Staff &amp; Admin Portal</span>
              </Link>
            </div>
          </div>

          <div className="col-span-2 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Navigation
            </p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-[#C83E00] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C83E00] transition-colors">
                  Services &amp; Capabilities
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-[#C83E00] transition-colors">
                  4-Step Process
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C83E00] transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C83E00] transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="hover:text-[#C83E00] transition-colors">
                  Interactive Brief
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Portals
            </p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/login" className="hover:text-[#C83E00] transition-colors">
                  Client Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#C83E00] transition-colors">
                  Client Dashboard
                </Link>
              </li>
              <li>
                <Link href="/portal/login" className="hover:text-[#C83E00] transition-colors">
                  Team Portal
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#C83E00] transition-colors">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83E00] font-bold">
              Direct Studio Desk
            </p>
            <p className="text-sm font-semibold text-[#171717]">
              <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-[#C83E00] transition-colors">
                {STUDIO_EMAIL}
              </a>
            </p>
            <p className="text-xs font-mono text-[#5C524B]">
              {STUDIO_HOURS}
              <br />
              Response SLA: Under 24 Hours
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#5C524B]">
              <Link href="/privacy" className="hover:text-[#C83E00] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#C83E00] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 flex items-center justify-end">
          <p className="font-mono text-xs uppercase tracking-widest text-[#333333]/65">
            © {year} Amber Flow Studio · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
export default DesktopFooter;
