import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Kept in sync with packages/core/src/auth/jwt.ts (AUTH_COOKIE_NAME).
const AUTH_COOKIE_NAME = 'amber_auth_token';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  // Edge-level presence check only — full role/status verification happens
  // server-side in every page and API route (see requireViewer in core).
  if (!token) {
    const url = request.nextUrl.clone();
    url.pathname = '/portal/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/work/:path*'],
};
