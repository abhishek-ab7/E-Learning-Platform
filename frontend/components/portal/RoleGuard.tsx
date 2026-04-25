'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { ROUTE_PERMISSIONS, ROLE_FALLBACK } from '@/lib/roleRoutes';
import type { UserRole } from '@/types';

interface RoleGuardProps {
  /** The route path to check permissions for */
  route: string;
  children: React.ReactNode;
  /** Optional fallback UI while checking (defaults to null) */
  fallback?: React.ReactNode;
}

/**
 * Client-side role guard — second layer of protection after middleware.
 * Use this to wrap page content that requires specific role access.
 *
 * Middleware handles the initial redirect, but RoleGuard handles
 * race conditions during client-side navigation (e.g. browser back/forward).
 */
export default function RoleGuard({ route, children, fallback = null }: RoleGuardProps) {
  const router = useRouter();
  const role = useAuthStore((s) => s.user?.role);

  if (!role) return <>{fallback}</>;

  const permission = ROUTE_PERMISSIONS[route];

  // No permission rule = allow through
  if (!permission) return <>{children}</>;

  // 'ALL' = any authenticated user
  if (permission === 'ALL') return <>{children}</>;

  // Check if role is in allowed list
  if ((permission as UserRole[]).includes(role)) return <>{children}</>;

  // Unauthorized — redirect to fallback
  const fallbackPath = ROLE_FALLBACK[role] ?? '/dashboard';
  router.replace(fallbackPath);
  return <>{fallback}</>;
}
