'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { StrokeNavLink } from '@/components/ui/StrokeNavLink';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export function DesktopNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-5 lg:px-8"
      >
        {/* Left: wordmark with staggered hover roll animation */}
        <div className="flex items-center lg:min-w-[12em]">
          <Link
            href="/"
            aria-label="Amber Flow — home"
            className="group relative inline-flex items-center overflow-hidden rounded-full px-3 py-1 -mx-3 backdrop-blur-md transition-transform duration-180 active:scale-[0.97]"
          >
            <span
              aria-hidden="true"
              className="flex font-nichrome text-2xl uppercase tracking-normal text-[#FF5400] lg:text-[1.75rem]"
            >
              {'Amber\u00A0Flow'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="relative inline-block overflow-hidden"
                >
                  <span
                    style={{ transitionDelay: `${idx * 22}ms` }}
                    className="inline-block font-nichrome transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                  >
                    {char}
                  </span>
                  <span
                    style={{ transitionDelay: `${idx * 22}ms` }}
                    className="absolute left-0 top-full inline-block font-nichrome text-[#C83E00] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
          </Link>
        </div>

        {/* Center: stroke nav pill links */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          {NAV_LINKS.map((link) => (
            <StrokeNavLink
              key={link.href}
              href={link.href}
              active={pathname === link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
            >
              {link.label}
            </StrokeNavLink>
          ))}
        </div>

        {/* Right: CTA pill */}
        <div className="flex items-center gap-6 lg:min-w-[17.25em] lg:justify-end">
          {user ? (
            <StrokeNavLink
              href="/dashboard"
              active={pathname === '/dashboard'}
              aria-current={pathname === '/dashboard' ? 'page' : undefined}
            >
              Dashboard
            </StrokeNavLink>
          ) : (
            <MagneticCta href="/start-project" label="Start a Project" />
          )}
        </div>
      </nav>
    </header>
  );
}
