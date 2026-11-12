'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useAuth } from '@/context/AuthContext';
import { MagneticCta } from '@/components/ui/MagneticCta';
import { StrokeNavLink } from '@/components/ui/StrokeNavLink';
import styles from '@/components/home/home.module.css';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const drawerListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the drawer whenever the route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // Kinetic hover for the mobile drawer links (slide + colour, reference feel)
  useEffect(() => {
    const container = drawerListRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const links = Array.from(container.querySelectorAll<HTMLElement>('[data-drawer-link]'));
    const cleanups: Array<() => void> = [];

    links.forEach((link) => {
      const handleEnter = () => {
        gsap.to(link, {
          x: 12,
          duration: 0.4,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      };
      const handleLeave = () => {
        gsap.to(link, {
          x: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.35)',
          overwrite: 'auto',
        });
      };

      link.addEventListener('mouseenter', handleEnter);
      link.addEventListener('mouseleave', handleLeave);
      cleanups.push(() => {
        link.removeEventListener('mouseenter', handleEnter);
        link.removeEventListener('mouseleave', handleLeave);
        gsap.killTweensOf(link);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#F8EEE8]/90 backdrop-blur-md border-b border-[#333333]/10'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
      >
        {/* Left: pill links (desktop) / hamburger (mobile) */}
        <div className="flex items-center gap-2 lg:min-w-[17.25em]">
          <div className="hidden items-center gap-2 md:flex">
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

          {/* Mobile: reference-style bordered toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-[6px] border-2 border-[#FF5400] bg-[#F9E2E1] text-[#FF5400] transition-colors hover:bg-[#FF5400] hover:text-[#F9E2E1] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Center: wordmark */}
        <Link
          href="/"
          aria-label="Amber Flow — home"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <span className="font-nichrome text-lg uppercase tracking-normal text-[#FF5400] sm:text-2xl lg:text-[1.75rem]">
            Amber&nbsp;Flow
          </span>
        </Link>

        {/* Right: availability + CTA pill */}
        <div className="hidden items-center gap-6 md:flex lg:min-w-[17.25em] lg:justify-end">
          <p className="hidden max-w-[7.5em] text-[0.8rem] font-medium leading-[1.2] text-[#333333] lg:block">
            Monday–Friday
            <br />
            10:00 – 17:00 IST
          </p>
          {user ? (
            <StrokeNavLink
              href="/dashboard"
              active={pathname === '/dashboard'}
              aria-current={pathname === '/dashboard' ? 'page' : undefined}
            >
              Dashboard
            </StrokeNavLink>
          ) : (
            <MagneticCta href="/contact" label="Let's Talk" />
          )}
        </div>

        {/* Mobile right: compact CTA when logged out */}
        <div className="md:hidden">
          {!user && <MagneticCta href="/contact" label="Let's Talk" />}
          {user && (
            <Link href="/dashboard" className={styles.navPill}>
              Dashboard
            </Link>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-[#333333]/10 bg-[#F8EEE8] transition-[max-height,opacity] duration-[400ms] ease-out md:hidden ${
          menuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div ref={drawerListRef} className="flex flex-col gap-1 px-6 py-6">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              data-drawer-link=""
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={`font-nichrome text-3xl uppercase leading-none tracking-normal text-[#333333] transition-colors hover:text-[#FF5400] motion-reduce:transition-none ${
                pathname === link.href ? 'text-[#FF5400]' : ''
              }`}
              style={{
                transitionDelay: menuOpen ? `${80 + i * 55}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard"
              data-drawer-link=""
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="font-nichrome text-3xl uppercase leading-none tracking-normal text-[#333333] transition-colors hover:text-[#FF5400] motion-reduce:transition-none"
            >
              Dashboard
            </Link>
          )}
          <div className="mt-4">
            <MagneticCta href="/contact" label="Let's Talk" />
          </div>
          <p className="pt-5 text-xs font-medium uppercase tracking-wider text-[#333333]/60">
            Monday–Friday 10:00 – 17:00 IST
          </p>
        </div>
      </div>
    </header>
  );
}

export { Footer } from './Footer';
