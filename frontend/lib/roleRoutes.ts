import type { UserRole } from '@/types';

// ─── Route Permissions ───────────────────────────────────────────────
// Every portal route and who can access it.
// 'ALL' means any authenticated user. Array means only those roles.

export const ROUTE_PERMISSIONS: Record<string, UserRole[] | 'ALL'> = {
  '/dashboard':                'ALL',
  '/courses':                  'ALL',
  '/courses/:courseId':        'ALL',
  '/profile':                  'ALL',
  '/settings':                 'ALL',
  '/live':                     'ALL',
  '/learn/:courseId/:lessonId': ['student'],
  '/certificates':             ['student'],
  '/create':                   ['instructor'],
  '/analytics':                ['instructor', 'admin'],
  '/earnings':                 ['instructor'],
  '/admin/users':              ['admin'],
  '/admin/approvals':          ['admin'],
  '/admin/revenue':            ['admin'],
  '/admin/announcements':      ['admin'],
};

// ─── Role Homes ──────────────────────────────────────────────────────
// After login, where does each role land?

export const ROLE_HOME: Record<UserRole, string> = {
  student:    '/dashboard',
  instructor: '/dashboard',
  admin:      '/dashboard',
};

// ─── Role Fallbacks ──────────────────────────────────────────────────
// If a role tries to access a forbidden page, where do they go?

export const ROLE_FALLBACK: Record<UserRole, string> = {
  student:    '/dashboard',
  instructor: '/dashboard',
  admin:      '/admin/users',
};

// ─── Navigation Items ────────────────────────────────────────────────
// Drives the sidebar — each role sees different nav items.

export interface NavItem {
  label: string;
  href: string;
  icon: string;       // Material Symbols Outlined icon name
  badge?: string | number;
}

export const ROLE_NAV_ITEMS: Record<UserRole, NavItem[]> = {
  student: [
    { label: 'Dashboard',     href: '/dashboard',    icon: 'grid_view' },
    { label: 'My Courses',    href: '/courses',      icon: 'auto_stories' },
    { label: 'Live Sessions', href: '/live',         icon: 'videocam' },
    { label: 'Certificates',  href: '/certificates', icon: 'workspace_premium' },
    { label: 'Profile',       href: '/profile',      icon: 'person' },
    { label: 'Settings',      href: '/settings',     icon: 'settings' },
  ],
  instructor: [
    { label: 'Dashboard',     href: '/dashboard',    icon: 'dashboard' },
    { label: 'My Courses',    href: '/courses',      icon: 'school' },
    { label: 'Create Course', href: '/create',       icon: 'add_circle' },
    { label: 'Live Sessions', href: '/live',         icon: 'videocam' },
    { label: 'Analytics',     href: '/analytics',    icon: 'monitoring' },
    { label: 'Earnings',      href: '/earnings',     icon: 'payments' },
    { label: 'Profile',       href: '/profile',      icon: 'person' },
    { label: 'Settings',      href: '/settings',     icon: 'settings' },
  ],
  admin: [
    { label: 'Dashboard',      href: '/dashboard',           icon: 'grid_view' },
    { label: 'All Courses',    href: '/courses',             icon: 'auto_stories' },
    { label: 'Users',          href: '/admin/users',         icon: 'group' },
    { label: 'Approvals',      href: '/admin/approvals',     icon: 'check_circle' },
    { label: 'Revenue',        href: '/admin/revenue',       icon: 'trending_up' },
    { label: 'Announcements',  href: '/admin/announcements', icon: 'campaign' },
    { label: 'Analytics',      href: '/analytics',           icon: 'monitoring' },
    { label: 'Settings',       href: '/settings',            icon: 'settings' },
  ],
};

// ─── Role Accent Colors ──────────────────────────────────────────────
// Used by PortalShell, Sidebar, TopNav for per-role visual identity.

export const ROLE_ACCENT: Record<UserRole, string> = {
  student:    '#7C3AED',   // violet
  instructor: '#F97316',   // orange
  admin:      '#7C3AED',   // violet (matching student for admin sidebar)
};

export const ROLE_LABEL: Record<UserRole, string> = {
  student:    'Student',
  instructor: 'Instructor',
  admin:      'Admin',
};
