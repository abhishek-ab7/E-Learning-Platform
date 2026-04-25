import { NextRequest, NextResponse } from 'next/server';
import type { UserRole } from '@/types';
import { ROUTE_PERMISSIONS, ROLE_FALLBACK } from '@/lib/roleRoutes';
import { verifyToken } from '@/lib/session';

// Routes that don't require auth at all
const PUBLIC_ROUTES = ['/', '/login', '/register', '/register/instructor', '/verify-otp'];

// Prefixes that are always public (static assets, API, etc.)
const PUBLIC_PREFIXES = ['/_next', '/api', '/favicon', '/images', '/fonts'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip public prefixes (static assets, etc.)
  if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  // Read role + token from cookies (set by Zustand store on login)
  const tokenCookie = request.cookies.get('skillnest-token')?.value;
  const roleCookie = request.cookies.get('skillnest-role')?.value as UserRole | undefined;

  // Verify Token payload (real JWT verification)
  const session = await verifyToken(tokenCookie);
  const isAuthenticated = !!session;
  const isVerified = session?.is_verified !== false; // Treats missing as true to avoid breaking legacy tokens, only explicitly false is unverified
  
  // Normalize role for consistent lookups (handles backend uppercase vs frontend lowercase)
  const role = (session?.role || roleCookie)?.toLowerCase() as UserRole | undefined;
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  // Rule 1: Unauthenticated user on protected route → login
  if (!isAuthenticated && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url);
    // Only set callbackUrl if the destination is not /login itself (prevents loop)
    if (pathname !== '/login') {
      loginUrl.searchParams.set('callbackUrl', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  // Rule 1.5: Authenticated but unverified user → MUST go to /verify-otp
  if (isAuthenticated && !isVerified) {
    if (pathname !== '/verify-otp') {
      return NextResponse.redirect(new URL('/verify-otp', request.url));
    }
    return NextResponse.next();
  }

  // Rule 2: Authenticated & verified user on auth pages → dashboard
  if (isAuthenticated && isVerified && (pathname === '/login' || pathname.startsWith('/register') || pathname === '/verify-otp')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Rule 3: Authenticated user on role-restricted route → check permission
  if (isAuthenticated && role) {
    const permission = getRoutePermission(pathname);

    if (permission !== null && permission !== 'ALL') {
      const allowedRoles = permission as UserRole[];
      if (!allowedRoles.includes(role)) {
        const fallback = ROLE_FALLBACK[role] ?? '/dashboard';
        return NextResponse.redirect(new URL(fallback, request.url));
      }
    }
  }

  return NextResponse.next();
}

// Match a pathname to a permission rule (supports :param segments)
function getRoutePermission(pathname: string): UserRole[] | 'ALL' | null {
  // Direct match first
  if (ROUTE_PERMISSIONS[pathname]) return ROUTE_PERMISSIONS[pathname];

  // Pattern match (:param segments)
  for (const [pattern, permission] of Object.entries(ROUTE_PERMISSIONS)) {
    if (matchPattern(pattern, pathname)) return permission;
  }

  return null; // No rule found — allow through (let page handle it)
}

function matchPattern(pattern: string, pathname: string): boolean {
  const patternParts = pattern.split('/');
  const pathParts = pathname.split('/');
  if (patternParts.length !== pathParts.length) return false;
  return patternParts.every((part, i) => part.startsWith(':') || part === pathParts[i]);
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
