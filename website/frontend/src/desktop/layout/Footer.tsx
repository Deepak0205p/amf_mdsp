'use client';

import React from 'react';
import Link from 'next/link';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { STUDIO_EMAIL } from '@/data/agency';

export function DesktopFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="group relative overflow-hidden bg-[#F8EEE8] text-[#171717] border-t border-[#171717]/[0.12] pt-16 pb-10 px-8">
      {/* Centered oversized background wordmark with navbar letter-roll hover animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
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

      <div className="relative z-10 mx-auto max-w-[1400px] space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-5 space-y-4">
            <h2 className="font-nichrome text-5xl uppercase tracking-tight text-[#171717] leading-[0.95] m-0">
              Websites, apps &amp; software built to last.
            </h2>
            <p className="font-montreal text-sm text-[#333333] max-w-md leading-relaxed m-0">
              Jabalpur &amp; Bhopal. Working with founders and teams worldwide.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <MagneticCta href="/start-project" label="Start a Project" />
              <Link
                href="/login"
                className="inline-flex h-10 items-center rounded-full border border-[#171717]/20 bg-[#FFFFFF]/80 px-5 font-montreal text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FFFFFF]"
              >
                Client Portal
              </Link>
              <Link
                href="/portal/login"
                className="inline-flex h-10 items-center rounded-full border border-[#171717]/20 bg-[#FFFFFF]/80 px-5 font-montreal text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#FFFFFF]"
              >
                Team Portal
              </Link>
            </div>
          </div>

          <div className="col-span-2 space-y-3">
            <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm font-montreal font-medium list-none m-0 p-0">
              <li>
                <Link href="/" className="hover:text-[#C83E00] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#C83E00] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C83E00] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C83E00] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="hover:text-[#C83E00] transition-colors">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 space-y-3">
            <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
              Portals
            </p>
            <ul className="space-y-2.5 text-sm font-montreal font-medium list-none m-0 p-0">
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
                  Work
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-3 space-y-3">
            <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
              Contact
            </p>
            <p className="font-montreal text-sm font-semibold text-[#171717] m-0">
              <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-[#C83E00] transition-colors">
                {STUDIO_EMAIL}
              </a>
            </p>
            <p className="font-montreal text-xs text-[#5C524B] m-0 leading-relaxed">
              Jabalpur &amp; Bhopal
              <br />
              Reply within 24 business hours
            </p>
            <div className="pt-2 flex items-center gap-4 font-montreal text-xs font-medium text-[#5C524B]">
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
        <div className="pt-6 border-t border-[#171717]/10 flex items-center justify-between gap-4">
          <p className="font-montreal text-xs font-medium text-[#5C524B] m-0">
            Amber Flow Studio · Jabalpur &amp; Bhopal
          </p>
          <p className="font-montreal text-xs font-medium text-[#5C524B] m-0">
            © {year} Amber Flow Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
export default DesktopFooter;
