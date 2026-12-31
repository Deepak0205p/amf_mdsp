'use client';

import React from 'react';
import Link from 'next/link';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { STUDIO_EMAIL } from '@/data/agency';

export function MobileFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="group relative overflow-hidden bg-[#F8EEE8] text-[#171717] border-t border-[#171717]/[0.12] pt-10 pb-8 px-5">
      {/* Centered oversized background wordmark with navbar letter-roll hover animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
      >
        <span className="flex overflow-hidden font-nichrome font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap text-[22vw] text-[#FF5400]/[0.14]">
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

      <div className="relative z-10 space-y-8">
        {/* Studio Intro */}
        <div className="space-y-3 pb-7 border-b border-[#171717]/[0.12]">
          <h2 className="font-nichrome text-3xl uppercase tracking-tight text-[#171717] leading-[0.98] m-0">
            Websites, apps &amp; software built to last.
          </h2>
          <p className="font-montreal text-xs text-[#333333] leading-relaxed m-0">
            Jabalpur &amp; Bhopal. Working with founders and teams worldwide.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <MagneticCta href="/start-project" label="Start a Project" className="w-full" />
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FFFFFF]/80 px-3 font-montreal text-xs font-semibold text-[#171717]"
              >
                Client Portal
              </Link>
              <Link
                href="/portal/login"
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#171717]/20 bg-[#FFFFFF]/80 px-3 font-montreal text-xs font-semibold text-[#171717]"
              >
                Team Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Compact 2-Column Links */}
        <div className="grid grid-cols-2 gap-6 pb-7 border-b border-[#171717]/[0.12]">
          <div className="space-y-2.5">
            <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
              Navigation
            </p>
            <ul className="space-y-2 text-xs font-montreal font-medium list-none m-0 p-0">
              <li>
                <Link href="/" className="active:text-[#C83E00]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="active:text-[#C83E00]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="active:text-[#C83E00]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="active:text-[#C83E00]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
              Portals
            </p>
            <ul className="space-y-2 text-xs font-montreal font-medium list-none m-0 p-0">
              <li>
                <Link href="/login" className="active:text-[#C83E00]">
                  Client Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="active:text-[#C83E00]">
                  Client Dashboard
                </Link>
              </li>
              <li>
                <Link href="/portal/login" className="active:text-[#C83E00]">
                  Team Portal
                </Link>
              </li>
              <li>
                <Link href="/work" className="active:text-[#C83E00]">
                  Work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-2">
          <p className="font-nichrome text-xs uppercase tracking-[0.16em] text-[#C83E00] font-bold m-0">
            Contact
          </p>
          <p className="font-montreal text-sm font-semibold text-[#171717] m-0">
            <a href={`mailto:${STUDIO_EMAIL}`} className="active:text-[#C83E00]">
              {STUDIO_EMAIL}
            </a>
          </p>
          <p className="font-montreal text-xs text-[#5C524B] m-0">
            Jabalpur &amp; Bhopal · Reply within 24 business hours
          </p>
          <div className="pt-1 flex items-center gap-4 font-montreal text-xs font-medium text-[#5C524B]">
            <Link href="/privacy" className="active:text-[#C83E00]">
              Privacy
            </Link>
            <Link href="/terms" className="active:text-[#C83E00]">
              Terms
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <p className="pt-2 font-montreal text-xs font-medium text-[#5C524B] m-0">
          © {year} Amber Flow Studio
        </p>
      </div>
    </footer>
  );
}
export default MobileFooter;
