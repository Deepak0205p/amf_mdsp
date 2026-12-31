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
  { href: '/contact', label: 'Contact' },
];

const normalizePath = (p: string | null) => {
  if (!p || p === '/') return '/';
  return p.replace(/\/+$/, '') || '/';
};

const isActiveRoute = (pathname: string | null, href: string) => {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
};

const BRUSH_BLUR_STYLE: React.CSSProperties = {
  backgroundColor: 'rgba(248, 238, 232, 0.28)',
  WebkitMaskImage:
    'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 260 90%27 preserveAspectRatio=%27none%27%3E%3Cdefs%3E%3Cfilter id=%27f%27 x=%27-20%25%27 y=%27-20%25%27 width=%27140%25%27 height=%27140%25%27%3E%3CfeGaussianBlur stdDeviation=%274.5%27/%3E%3C/filter%3E%3C/defs%3E%3Cg filter=%27url(%23f)%27 stroke=%27%23000%27 stroke-linecap=%27round%27 fill=%27none%27%3E%3Cpath d=%27M24 58 L78 16%27 stroke-width=%2715%27/%3E%3Cpath d=%27M48 64 L112 18%27 stroke-width=%2717%27/%3E%3Cpath d=%27M76 68 L148 20%27 stroke-width=%2718%27/%3E%3Cpath d=%27M106 72 L182 24%27 stroke-width=%2718%27/%3E%3Cpath d=%27M136 74 L214 28%27 stroke-width=%2717%27/%3E%3Cpath d=%27M168 74 L240 34%27 stroke-width=%2715%27/%3E%3C/g%3E%3C/svg%3E")',
  maskImage:
    'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 260 90%27 preserveAspectRatio=%27none%27%3E%3Cdefs%3E%3Cfilter id=%27f%27 x=%27-20%25%27 y=%27-20%25%27 width=%27140%25%27 height=%27140%25%27%3E%3CfeGaussianBlur stdDeviation=%274.5%27/%3E%3C/filter%3E%3C/defs%3E%3Cg filter=%27url(%23f)%27 stroke=%27%23000%27 stroke-linecap=%27round%27 fill=%27none%27%3E%3Cpath d=%27M24 58 L78 16%27 stroke-width=%2715%27/%3E%3Cpath d=%27M48 64 L112 18%27 stroke-width=%2717%27/%3E%3Cpath d=%27M76 68 L148 20%27 stroke-width=%2718%27/%3E%3Cpath d=%27M106 72 L182 24%27 stroke-width=%2718%27/%3E%3Cpath d=%27M136 74 L214 28%27 stroke-width=%2717%27/%3E%3Cpath d=%27M168 74 L240 34%27 stroke-width=%2715%27/%3E%3C/g%3E%3C/svg%3E")',
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
};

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
        {/* Left: wordmark with diagonal brush-stroke blur + staggered hover roll animation */}
        <div className="flex items-center lg:min-w-[12em]">
          <Link
            href="/"
            aria-label="Amber Flow — home"
            className="group relative inline-flex items-center px-3 py-1.5 -mx-3 transition-transform duration-180 active:scale-[0.97]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-9 -inset-y-5 z-0 backdrop-blur-md"
              style={BRUSH_BLUR_STYLE}
            />
            <span
              aria-hidden="true"
              className="relative z-10 flex overflow-hidden font-nichrome text-2xl uppercase tracking-normal text-[#FF5400] lg:text-[1.75rem]"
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

        {/* Center: stroke nav pill links with matching diagonal brush-stroke blur */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-24 -inset-y-12 z-0 backdrop-blur-md"
            style={BRUSH_BLUR_STYLE}
          />
          <div className="relative z-10 flex items-center gap-2">
            {/^\/services\/[^/]+/.test(normalizePath(pathname)) && (
              <StrokeNavLink href="/services" className="!px-4">
                ← Back
              </StrokeNavLink>
            )}
            {NAV_LINKS.map((link) => {
              const active = isActiveRoute(pathname, link.href);
              return (
                <StrokeNavLink
                  key={link.href}
                  href={link.href}
                  active={active}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </StrokeNavLink>
              );
            })}
          </div>
        </div>

        {/* Right: CTA pill with matching diagonal brush-stroke blur */}
        <div className="relative flex items-center gap-6 lg:min-w-[17.25em] lg:justify-end">
          <div className="relative inline-flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-20 -inset-y-11 z-0 backdrop-blur-md"
              style={BRUSH_BLUR_STYLE}
            />
            <div className="relative z-10">
              {user ? (
                <StrokeNavLink
                  href="/dashboard"
                  active={isActiveRoute(pathname, '/dashboard')}
                  aria-current={isActiveRoute(pathname, '/dashboard') ? 'page' : undefined}
                >
                  Dashboard
                </StrokeNavLink>
              ) : (
                <MagneticCta href="/start-project" label="Start a Project" />
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
