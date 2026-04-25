# SkillNest — Production Role-Based Routing System
## Complete Fix: Universal Routes with Role-Aware Rendering

---

## THE PROBLEM (what exists now)

```
❌ WRONG — Role-prefixed separate routes
/student/dashboard    ← only students can visit
/instructor/dashboard ← only instructors can visit
/admin/dashboard      ← only admins can visit
```

This creates three problems:
1. If you share a link `/student/dashboard` with an instructor — they see nothing or get an error
2. All navigation components must know the role to even build links
3. Violates DRY — three near-identical route trees to maintain forever

---

## THE SOLUTION (what you want)

```
✅ CORRECT — Universal routes, role-aware rendering
/dashboard   → student sees StudentDashboard, instructor sees InstructorDashboard, admin sees AdminDashboard
/courses     → student sees course catalogue, instructor sees manage courses, admin sees all courses
/profile     → shared profile page with role-specific sections
/settings    → shared settings page
/live        → student sees join sessions, instructor sees host sessions
/analytics   → instructor + admin only (students redirected out)
```

One URL. One route file. The **role determines what renders** — not the URL.

---

## 🤖 MODEL: `Claude Opus 4.6 (Thinking)`

**Why Opus**: This requires rethinking the entire routing architecture — middleware logic, conditional rendering patterns, TypeScript discriminated unions for role types, and layout composition. This is architectural code that everything else depends on. Get it wrong and you refactor forever.

---

---

# PART 1 — COMPLETE FILE STRUCTURE

First, delete the existing broken structure. Then create this:

```
apps/web/src/
├── app/
│   ├── (auth)/                         # Auth group — no layout wrapper
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── (portal)/                       # ← ALL authenticated pages live here
│   │   ├── layout.tsx                  # ← Portal shell: sidebar + topnav (role-aware)
│   │   ├── dashboard/
│   │   │   └── page.tsx                # /dashboard — renders by role
│   │   ├── courses/
│   │   │   ├── page.tsx                # /courses — renders by role
│   │   │   └── [courseId]/
│   │   │       └── page.tsx            # /courses/[id] — renders by role
│   │   ├── profile/
│   │   │   └── page.tsx                # /profile — shared, role-sections
│   │   ├── settings/
│   │   │   └── page.tsx                # /settings — shared
│   │   ├── live/
│   │   │   └── page.tsx                # /live — renders by role
│   │   ├── analytics/
│   │   │   └── page.tsx                # /analytics — instructor + admin only
│   │   ├── learn/
│   │   │   └── [courseId]/
│   │   │       └── [lessonId]/
│   │   │           └── page.tsx        # /learn/[cid]/[lid] — student only
│   │   ├── create/
│   │   │   └── page.tsx                # /create — instructor only (create course)
│   │   ├── certificates/
│   │   │   └── page.tsx                # /certificates — student only
│   │   ├── earnings/
│   │   │   └── page.tsx                # /earnings — instructor only
│   │   └── admin/
│   │       ├── users/page.tsx          # /admin/users — admin only
│   │       ├── approvals/page.tsx      # /admin/approvals — admin only
│   │       ├── revenue/page.tsx        # /admin/revenue — admin only
│   │       └── announcements/page.tsx  # /admin/announcements — admin only
│   │
│   ├── layout.tsx                      # Root layout (fonts, providers)
│   └── page.tsx                        # / — public landing or redirect
│
├── components/
│   ├── portal/
│   │   ├── PortalShell.tsx             # Wrapper: sidebar + topnav
│   │   ├── Sidebar.tsx                 # Role-aware sidebar
│   │   ├── TopNav.tsx                  # Role-aware top nav
│   │   └── RoleGuard.tsx              # In-page role protection
│   │
│   ├── dashboard/
│   │   ├── StudentDashboard.tsx
│   │   ├── InstructorDashboard.tsx
│   │   └── AdminDashboard.tsx
│   │
│   ├── courses/
│   │   ├── StudentCoursesView.tsx
│   │   ├── InstructorCoursesView.tsx
│   │   └── AdminCoursesView.tsx
│   │
│   └── shared/
│       ├── ProfilePage.tsx
│       └── SettingsPage.tsx
│
├── hooks/
│   ├── useAuth.ts                      # Current user + role
│   └── useRequireRole.ts              # Redirect hook for role-only pages
│
├── lib/
│   ├── navigation.ts                   # Role-to-nav-items mapping
│   └── roleRoutes.ts                  # Role permissions config (single source of truth)
│
└── middleware.ts                       # Route protection + role redirects
```

**DELETE these directories entirely:**
- `app/(student)/`
- `app/(instructor)/`
- `app/(admin)/`
- `app/student/`
- `app/instructor/`
- Any `app/dashboard/` directory not inside `(portal)`

---

# PART 2 — ROLE PERMISSION SYSTEM (single source of truth)

## `src/lib/roleRoutes.ts`

```typescript
import { UserRole } from '@skillnest/types'

// Every route and who can access it
// 'ALL' means any authenticated user
// Array means only those specific roles

export const ROUTE_PERMISSIONS: Record<string, UserRole[] | 'ALL'> = {
  '/dashboard':             'ALL',
  '/courses':               'ALL',
  '/courses/:courseId':     'ALL',
  '/profile':               'ALL',
  '/settings':              'ALL',
  '/live':                  'ALL',
  '/learn/:courseId/:lessonId': [UserRole.STUDENT],
  '/certificates':          [UserRole.STUDENT],
  '/create':                [UserRole.INSTRUCTOR],
  '/analytics':             [UserRole.INSTRUCTOR, UserRole.ADMIN],
  '/earnings':              [UserRole.INSTRUCTOR],
  '/admin/users':           [UserRole.ADMIN],
  '/admin/approvals':       [UserRole.ADMIN],
  '/admin/revenue':         [UserRole.ADMIN],
  '/admin/announcements':   [UserRole.ADMIN],
}

// After login, where does each role land?
export const ROLE_HOME: Record<UserRole, string> = {
  [UserRole.STUDENT]:    '/dashboard',
  [UserRole.INSTRUCTOR]: '/dashboard',
  [UserRole.ADMIN]:      '/dashboard',
}

// If a role tries to access a forbidden page, where do they go?
export const ROLE_FALLBACK: Record<UserRole, string> = {
  [UserRole.STUDENT]:    '/dashboard',
  [UserRole.INSTRUCTOR]: '/dashboard',
  [UserRole.ADMIN]:      '/admin/users',
}

// Nav items per role — drives the sidebar
export const ROLE_NAV_ITEMS: Record<UserRole, NavItem[]> = {
  [UserRole.STUDENT]: [
    { label: 'Dashboard',     href: '/dashboard',    icon: 'LayoutDashboard' },
    { label: 'My Courses',    href: '/courses',      icon: 'BookOpen' },
    { label: 'Live Sessions', href: '/live',         icon: 'Video' },
    { label: 'Certificates',  href: '/certificates', icon: 'Award' },
    { label: 'Profile',       href: '/profile',      icon: 'User' },
    { label: 'Settings',      href: '/settings',     icon: 'Settings' },
  ],
  [UserRole.INSTRUCTOR]: [
    { label: 'Dashboard',     href: '/dashboard',    icon: 'LayoutDashboard' },
    { label: 'My Courses',    href: '/courses',      icon: 'BookOpen' },
    { label: 'Create Course', href: '/create',       icon: 'PlusCircle' },
    { label: 'Live Sessions', href: '/live',         icon: 'Video' },
    { label: 'Analytics',     href: '/analytics',    icon: 'BarChart2' },
    { label: 'Earnings',      href: '/earnings',     icon: 'DollarSign' },
    { label: 'Profile',       href: '/profile',      icon: 'User' },
    { label: 'Settings',      href: '/settings',     icon: 'Settings' },
  ],
  [UserRole.ADMIN]: [
    { label: 'Dashboard',      href: '/dashboard',           icon: 'LayoutDashboard' },
    { label: 'All Courses',    href: '/courses',             icon: 'BookOpen' },
    { label: 'Users',          href: '/admin/users',         icon: 'Users' },
    { label: 'Approvals',      href: '/admin/approvals',     icon: 'CheckSquare' },
    { label: 'Revenue',        href: '/admin/revenue',       icon: 'TrendingUp' },
    { label: 'Announcements',  href: '/admin/announcements', icon: 'Megaphone' },
    { label: 'Analytics',      href: '/analytics',           icon: 'BarChart2' },
    { label: 'Settings',       href: '/settings',            icon: 'Settings' },
  ],
}

export interface NavItem {
  label: string
  href: string
  icon: string
  badge?: string | number
}
```

---

# PART 3 — MIDDLEWARE (route protection)

## `src/middleware.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { UserRole } from '@skillnest/types'
import { ROUTE_PERMISSIONS, ROLE_FALLBACK } from '@/lib/roleRoutes'

// Routes that don't require auth at all
const PUBLIC_ROUTES = ['/', '/login', '/register', '/courses/browse']

// Routes that start with these prefixes are always public
const PUBLIC_PREFIXES = ['/_next', '/api/auth', '/favicon', '/images', '/fonts']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip public prefixes (static assets, etc.)
  if (PUBLIC_PREFIXES.some(prefix => pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Read role from cookie (set by Zustand store on login)
  const roleCookie = request.cookies.get('skillnest-role')?.value as UserRole | undefined
  const tokenCookie = request.cookies.get('skillnest-token')?.value

  const isAuthenticated = !!tokenCookie && !!roleCookie
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname)

  // Rule 1: Unauthenticated user on protected route → send to login
  if (!isAuthenticated && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)   // remember where they were going
    return NextResponse.redirect(loginUrl)
  }

  // Rule 2: Authenticated user on auth pages → send to their dashboard
  if (isAuthenticated && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Rule 3: Authenticated user on role-restricted route → check permission
  if (isAuthenticated && roleCookie) {
    const permission = getRoutePermission(pathname)

    if (permission !== null && permission !== 'ALL') {
      const allowedRoles = permission as UserRole[]
      if (!allowedRoles.includes(roleCookie)) {
        // They don't have permission — redirect to their fallback
        const fallback = ROLE_FALLBACK[roleCookie] ?? '/dashboard'
        return NextResponse.redirect(new URL(fallback, request.url))
      }
    }
  }

  return NextResponse.next()
}

// Match a pathname to a permission rule (supports :param segments)
function getRoutePermission(pathname: string): UserRole[] | 'ALL' | null {
  // Direct match first
  if (ROUTE_PERMISSIONS[pathname]) return ROUTE_PERMISSIONS[pathname]

  // Pattern match (:param segments)
  for (const [pattern, permission] of Object.entries(ROUTE_PERMISSIONS)) {
    if (matchPattern(pattern, pathname)) return permission
  }

  return null // No rule found — allow through (let page handle it)
}

function matchPattern(pattern: string, pathname: string): boolean {
  const patternParts = pattern.split('/')
  const pathParts = pathname.split('/')
  if (patternParts.length !== pathParts.length) return false
  return patternParts.every((part, i) => part.startsWith(':') || part === pathParts[i])
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
```

---

# PART 4 — PORTAL LAYOUT (role-aware shell)

## `src/app/(portal)/layout.tsx`

```typescript
import { redirect } from 'next/navigation'
import { getServerSession } from '@/lib/session'    // reads JWT from cookie server-side
import PortalShell from '@/components/portal/PortalShell'

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Server-side auth check — double safety net beyond middleware
  const session = await getServerSession()
  if (!session) redirect('/login')

  return (
    <PortalShell role={session.role} user={session.user}>
      {children}
    </PortalShell>
  )
}
```

## `src/components/portal/PortalShell.tsx`

```typescript
'use client'

import { UserRole } from '@skillnest/types'
import Sidebar from './Sidebar'
import TopNav from './TopNav'
import { ROLE_NAV_ITEMS } from '@/lib/roleRoutes'

interface PortalShellProps {
  role: UserRole
  user: { name: string; avatar?: string; email: string }
  children: React.ReactNode
}

// Portal accent colors per role — used throughout the shell
export const ROLE_ACCENT: Record<UserRole, string> = {
  [UserRole.STUDENT]:    '#7C3AED',  // purple
  [UserRole.INSTRUCTOR]: '#F97316',  // orange
  [UserRole.ADMIN]:      '#475569',  // slate
}

export default function PortalShell({ role, user, children }: PortalShellProps) {
  const navItems = ROLE_NAV_ITEMS[role]
  const accent = ROLE_ACCENT[role]

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar — different nav items per role, same component */}
      <Sidebar navItems={navItems} role={role} accent={accent} user={user} />

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top nav — role badge, notifications, avatar */}
        <TopNav role={role} user={user} accent={accent} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-surface-50 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
```

---

# PART 5 — DASHBOARD PAGE (single file, renders by role)

## `src/app/(portal)/dashboard/page.tsx`

```typescript
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getServerSession } from '@/lib/session'
import { UserRole } from '@skillnest/types'

// Each role has its own dashboard component — cleanly separated
import StudentDashboard from '@/components/dashboard/StudentDashboard'
import InstructorDashboard from '@/components/dashboard/InstructorDashboard'
import AdminDashboard from '@/components/dashboard/AdminDashboard'

export const metadata: Metadata = {
  title: 'Dashboard — SkillNest',
}

export default async function DashboardPage() {
  const session = await getServerSession()
  if (!session) redirect('/login')

  // One switch. One file. Clean.
  switch (session.role) {
    case UserRole.STUDENT:
      return <StudentDashboard userId={session.userId} />
    case UserRole.INSTRUCTOR:
      return <InstructorDashboard userId={session.userId} />
    case UserRole.ADMIN:
      return <AdminDashboard userId={session.userId} />
    default:
      redirect('/login')
  }
}
```

---

# PART 6 — COURSES PAGE (single file, renders by role)

## `src/app/(portal)/courses/page.tsx`

```typescript
import { redirect } from 'next/navigation'
import { getServerSession } from '@/lib/session'
import { UserRole } from '@skillnest/types'

import StudentCoursesView from '@/components/courses/StudentCoursesView'
import InstructorCoursesView from '@/components/courses/InstructorCoursesView'
import AdminCoursesView from '@/components/courses/AdminCoursesView'

export default async function CoursesPage() {
  const session = await getServerSession()
  if (!session) redirect('/login')

  switch (session.role) {
    case UserRole.STUDENT:
      return <StudentCoursesView userId={session.userId} />
    case UserRole.INSTRUCTOR:
      return <InstructorCoursesView userId={session.userId} />
    case UserRole.ADMIN:
      return <AdminCoursesView />
    default:
      redirect('/login')
  }
}
```

---

# PART 7 — ROLE GUARD COMPONENT (for pages that only some roles can access)

For pages like `/analytics` (instructor + admin) or `/certificates` (student only), use this in-page guard:

## `src/components/portal/RoleGuard.tsx`

```typescript
'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuthStore } from '@/store/auth.store'
import { UserRole } from '@skillnest/types'
import { ROLE_FALLBACK } from '@/lib/roleRoutes'

interface RoleGuardProps {
  allowedRoles: UserRole[]
  children: React.ReactNode
  // Optional: show a message instead of redirecting
  fallbackMessage?: string
}

export default function RoleGuard({ allowedRoles, children, fallbackMessage }: RoleGuardProps) {
  const router = useRouter()
  const { user } = useAuthStore()

  useEffect(() => {
    if (user && !allowedRoles.includes(user.role)) {
      if (!fallbackMessage) {
        router.replace(ROLE_FALLBACK[user.role])
      }
    }
  }, [user, allowedRoles, router, fallbackMessage])

  if (!user) return null  // still loading

  if (!allowedRoles.includes(user.role)) {
    if (fallbackMessage) {
      return (
        <div className="flex h-full items-center justify-center">
          <p className="text-secondary">{fallbackMessage}</p>
        </div>
      )
    }
    return null  // redirect in progress
  }

  return <>{children}</>
}
```

**Usage example for `/analytics/page.tsx`:**

```typescript
import RoleGuard from '@/components/portal/RoleGuard'
import { UserRole } from '@skillnest/types'
import InstructorAnalytics from '@/components/analytics/InstructorAnalytics'
import AdminAnalytics from '@/components/analytics/AdminAnalytics'
import { getServerSession } from '@/lib/session'

export default async function AnalyticsPage() {
  const session = await getServerSession()

  return (
    <RoleGuard allowedRoles={[UserRole.INSTRUCTOR, UserRole.ADMIN]}>
      {session?.role === UserRole.INSTRUCTOR
        ? <InstructorAnalytics />
        : <AdminAnalytics />
      }
    </RoleGuard>
  )
}
```

---

# PART 8 — `useAuth` HOOK

## `src/hooks/useAuth.ts`

```typescript
import { useAuthStore } from '@/store/auth.store'
import { UserRole } from '@skillnest/types'

export function useAuth() {
  const { user, accessToken, isAuthenticated, logout } = useAuthStore()

  return {
    user,
    role: user?.role ?? null,
    isAuthenticated,
    logout,

    // Role checks — use these everywhere instead of comparing strings
    isStudent:    user?.role === UserRole.STUDENT,
    isInstructor: user?.role === UserRole.INSTRUCTOR,
    isAdmin:      user?.role === UserRole.ADMIN,

    // Check if current user can access a route
    can: (roles: UserRole[]) => user ? roles.includes(user.role) : false,
  }
}
```

**Usage in any component:**
```typescript
const { isInstructor, isAdmin, can } = useAuth()

// Conditional render
{isInstructor && <CreateCourseButton />}
{can([UserRole.INSTRUCTOR, UserRole.ADMIN]) && <AnalyticsLink />}
```

---

# PART 9 — SERVER SESSION HELPER

## `src/lib/session.ts`

```typescript
import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'
import { UserRole } from '@skillnest/types'

interface Session {
  userId: string
  email: string
  role: UserRole
  user: { name: string; email: string; avatar?: string }
}

export async function getServerSession(): Promise<Session | null> {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('skillnest-token')?.value

    if (!token) return null

    const secret = new TextEncoder().encode(process.env.JWT_SECRET!)
    const { payload } = await jwtVerify(token, secret)

    return {
      userId: payload.sub as string,
      email:  payload.email as string,
      role:   payload.role as UserRole,
      user: {
        name:   payload.name as string,
        email:  payload.email as string,
        avatar: payload.avatar as string | undefined,
      },
    }
  } catch {
    return null  // invalid/expired token
  }
}
```

---

# PART 10 — ZUSTAND STORE UPDATE (set cookies on login/logout)

## Update `src/store/auth.store.ts` — login and logout actions

```typescript
login: async (credentials: LoginDTO) => {
  set({ isLoading: true })
  try {
    const res = await api.post<ApiResponse<AuthResponseDTO>>('/auth/login', credentials)
    const { user, accessToken, refreshToken } = res.data.data

    // Store in state
    set({ user, accessToken, refreshToken, isAuthenticated: true, isLoading: false })

    // ← Set cookies that middleware can read (not httpOnly — middleware reads these)
    document.cookie = `skillnest-token=${accessToken}; path=/; SameSite=Lax; max-age=${15 * 60}`
    document.cookie = `skillnest-role=${user.role}; path=/; SameSite=Lax; max-age=${7 * 24 * 60 * 60}`

    // ← Redirect to the same URL regardless of role — /dashboard handles the switch
    window.location.href = '/dashboard'

  } catch (err) {
    set({ isLoading: false })
    throw err
  }
},

logout: async () => {
  try { await api.post('/auth/logout') } catch {}

  set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false })

  // Clear cookies
  document.cookie = 'skillnest-token=; path=/; max-age=0'
  document.cookie = 'skillnest-role=; path=/; max-age=0'

  window.location.href = '/login'
},

// On token refresh, update the token cookie too
setAccessToken: (token: string) => {
  set({ accessToken: token })
  document.cookie = `skillnest-token=${token}; path=/; SameSite=Lax; max-age=${15 * 60}`
},
```

---

# PART 11 — SIDEBAR COMPONENT (role-aware, same component)

## `src/components/portal/Sidebar.tsx`

```typescript
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import * as Icons from 'lucide-react'
import { UserRole } from '@skillnest/types'
import { NavItem } from '@/lib/roleRoutes'
import { ROLE_ACCENT } from './PortalShell'

interface SidebarProps {
  navItems: NavItem[]
  role: UserRole
  accent: string
  user: { name: string; avatar?: string; email: string }
}

const ROLE_LABEL: Record<UserRole, string> = {
  [UserRole.STUDENT]:    'Student',
  [UserRole.INSTRUCTOR]: 'Instructor',
  [UserRole.ADMIN]:      'Admin',
}

export default function Sidebar({ navItems, role, accent, user }: SidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className="flex flex-col bg-surface-900 transition-all duration-200"
      style={{ width: collapsed ? 64 : 240 }}
    >
      {/* Logo area — accent left border per role */}
      <div
        className="flex h-16 items-center gap-3 px-4 border-b border-white/10"
        style={{ borderLeft: `3px solid ${accent}` }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
             style={{ background: accent }}>
          S
        </div>
        {!collapsed && (
          <span className="text-white font-bold text-lg font-display">SkillNest</span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const IconComponent = (Icons as any)[item.icon] ?? Icons.Circle

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150
                ${isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }
              `}
              style={isActive ? {
                background: `${accent}25`,        // 15% opacity of accent
                borderLeft: `3px solid ${accent}`,
              } : {}}
            >
              <IconComponent size={18} style={isActive ? { color: accent } : {}} />
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.badge && (
                <span className="ml-auto text-xs bg-danger text-white rounded-full px-1.5 py-0.5">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User info at bottom */}
      <div className="p-3 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-sm font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs truncate" style={{ color: accent }}>
                {ROLE_LABEL[role]}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-3 text-slate-400 hover:text-white border-t border-white/10 flex justify-center"
      >
        {collapsed ? <Icons.ChevronRight size={16} /> : <Icons.ChevronLeft size={16} />}
      </button>
    </aside>
  )
}
```

---

# PART 12 — PROFILE PAGE (shared, role-conditional sections)

## `src/app/(portal)/profile/page.tsx`

```typescript
import { getServerSession } from '@/lib/session'
import { UserRole } from '@skillnest/types'
import { redirect } from 'next/navigation'

// Shared profile form for all roles
import ProfileForm from '@/components/profile/ProfileForm'

// Role-specific additional sections
import StudentProfileExtras from '@/components/profile/StudentProfileExtras'
import InstructorProfileExtras from '@/components/profile/InstructorProfileExtras'

export default async function ProfilePage() {
  const session = await getServerSession()
  if (!session) redirect('/login')

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold font-display text-body">My Profile</h1>

      {/* Shared: name, email, avatar, bio — all 3 roles */}
      <ProfileForm userId={session.userId} role={session.role} />

      {/* Role-specific extras */}
      {session.role === UserRole.STUDENT && (
        <StudentProfileExtras userId={session.userId} />
        // Shows: enrolled courses, certificates earned
      )}

      {session.role === UserRole.INSTRUCTOR && (
        <InstructorProfileExtras userId={session.userId} />
        // Shows: expertise tags, social links, public instructor page preview
      )}

      {/* Admin has no extras — just the base profile */}
    </div>
  )
}
```

---

# PART 13 — LIVE PAGE (role-conditional)

## `src/app/(portal)/live/page.tsx`

```typescript
import { getServerSession } from '@/lib/session'
import { UserRole } from '@skillnest/types'
import { redirect } from 'next/navigation'

import StudentLiveView from '@/components/live/StudentLiveView'
import InstructorLiveView from '@/components/live/InstructorLiveView'
import AdminLiveView from '@/components/live/AdminLiveView'

export default async function LivePage() {
  const session = await getServerSession()
  if (!session) redirect('/login')

  switch (session.role) {
    case UserRole.STUDENT:
      // Student: browse upcoming sessions, join sessions
      return <StudentLiveView userId={session.userId} />

    case UserRole.INSTRUCTOR:
      // Instructor: schedule new sessions, manage existing ones, host view
      return <InstructorLiveView userId={session.userId} />

    case UserRole.ADMIN:
      // Admin: all sessions overview, moderate
      return <AdminLiveView />
  }
}
```

---

# PART 14 — PRODUCTION STANDARDS (add these now, not later)

## A. Error Boundary per portal route

Wrap all portal page components with an error boundary:

```typescript
// src/components/portal/PageErrorBoundary.tsx
'use client'
import { useEffect } from 'react'

export default function PageErrorBoundary({
  error, reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[SkillNest Page Error]', error)
  }, [error])

  return (
    <div className="flex h-full items-center justify-center flex-col gap-4">
      <h2 className="text-xl font-semibold text-body">Something went wrong</h2>
      <button
        onClick={reset}
        className="px-4 py-2 bg-primary text-white rounded-lg text-sm"
      >
        Try again
      </button>
    </div>
  )
}
```

Add an `error.tsx` file in every route folder — Next.js picks it up automatically.

## B. Loading skeleton per portal route

Add a `loading.tsx` in every route folder:

```typescript
// Generic skeleton — replace with page-specific skeletons per route
export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-64 bg-surface-100 rounded-lg" />
      <div className="grid grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 bg-surface-100 rounded-xl" />
        ))}
      </div>
      <div className="h-64 bg-surface-100 rounded-xl" />
    </div>
  )
}
```

## C. callbackUrl handling after login

In `/login/page.tsx`, read the `callbackUrl` search param (set by middleware) and redirect there after successful login:

```typescript
// In LoginForm component after successful login:
const searchParams = useSearchParams()
const callbackUrl = searchParams.get('callbackUrl') ?? '/dashboard'
router.replace(callbackUrl)  // Go where they originally intended
```

## D. TypeScript — no role string comparisons

Never do this: `if (user.role === 'STUDENT')` — always use the enum:
```typescript
import { UserRole } from '@skillnest/types'
if (user.role === UserRole.STUDENT)  // ✅ correct
```

---

# PART 15 — FULL CHECKLIST

After implementing, verify all of these:

**Routing:**
- [ ] `/dashboard` visited by student → StudentDashboard renders
- [ ] `/dashboard` visited by instructor → InstructorDashboard renders
- [ ] `/dashboard` visited by admin → AdminDashboard renders
- [ ] Student visits `/create` → redirected to `/dashboard` by middleware
- [ ] Student visits `/admin/users` → redirected to `/dashboard`
- [ ] Instructor visits `/admin/users` → redirected to `/dashboard`
- [ ] Unauthenticated user visits `/dashboard` → redirected to `/login?callbackUrl=/dashboard`
- [ ] After login, user is redirected back to their original `callbackUrl`

**Sidebar:**
- [ ] Student sees student nav items (no Create Course, no Analytics)
- [ ] Instructor sees instructor nav items (no Certificates, no Admin)
- [ ] Admin sees admin nav items with /admin/* links
- [ ] Active nav item has portal accent color highlight
- [ ] Sidebar collapses correctly on all portals

**Cookies:**
- [ ] After login: `skillnest-token` and `skillnest-role` cookies are set
- [ ] After logout: both cookies are cleared
- [ ] After token refresh: `skillnest-token` cookie is updated with new token

**No broken routes:**
- [ ] No `app/(student)` or `app/(instructor)` or `app/(admin)` route groups exist
- [ ] `pnpm typecheck` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] All pages have `loading.tsx` and `error.tsx` siblings
```

---

*SkillNest | Architecture Fix | Confidential*
