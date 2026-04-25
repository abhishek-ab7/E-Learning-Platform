'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { UserRole } from '@/types';
import { useAuthStore } from '@/store/authStore';
import {
  ROLE_NAV_ITEMS,
  ROLE_ACCENT,
  ROLE_LABEL,
} from '@/lib/roleRoutes';

interface PortalShellProps {
  role: UserRole;
  user: {
    name: string;
    email: string;
    avatar?: string;
  };
  children: React.ReactNode;
}

export default function PortalShell({ role, user, children }: PortalShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizedRole = role?.toLowerCase() as UserRole;
  const navItems = ROLE_NAV_ITEMS[normalizedRole] || [];
  const accent = ROLE_ACCENT[normalizedRole] || '#7C3AED';
  const roleLabel = ROLE_LABEL[normalizedRole] || 'User';

  const handleLogout = () => {
    logout();
    // Clear middleware cookies
    document.cookie = 'skillnest-token=; path=/; max-age=0';
    document.cookie = 'skillnest-role=; path=/; max-age=0';
    router.push('/login');
  };

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-brand-background">
      {/* ─── Mobile Overlay ─── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ─── Sidebar ─── */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64 flex flex-col
          bg-[#0b1326] border-r border-white/5 shadow-2xl
          transition-transform duration-300 ease-out
          md:translate-x-0 md:static md:z-auto
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="p-6 pb-2">
          <Link href="/dashboard" className="block group">
            <h1 className="text-white text-2xl font-['Sora'] font-black tracking-tight group-hover:opacity-80 transition-opacity">
              SkillNest
            </h1>
            <p className="text-slate-500 text-xs mt-1">Intelligence refined</p>
          </Link>
        </div>

        {/* Role Badge */}
        <div className="px-6 pb-4">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide"
            style={{
              backgroundColor: `${accent}15`,
              color: accent,
              border: `1px solid ${accent}30`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            {roleLabel}
          </span>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  font-['Sora'] font-medium text-sm tracking-tight
                  transition-all duration-200 group
                  ${active
                    ? 'bg-white/5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]'
                    : 'text-slate-500 hover:text-white hover:bg-white/[0.03] hover:translate-x-0.5'
                  }
                `}
                style={active ? { color: accent } : undefined}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={
                    active
                      ? { fontVariationSettings: "'FILL' 1", color: accent }
                      : undefined
                  }
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${accent}20`,
                      color: accent,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 space-y-2 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.03] transition-all duration-200 text-sm font-['Sora'] font-medium tracking-tight"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ─── Main Content Area ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Nav */}
        <header className="h-16 bg-surface-variant/80 backdrop-blur-xl border-b border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] flex items-center justify-between px-4 md:px-8 shrink-0">
          {/* Left: Mobile hamburger + Search */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              <span className="material-symbols-outlined">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
              <input
                className="bg-transparent border-none text-white focus:ring-0 focus:outline-none placeholder-slate-500 font-['Inter'] text-sm tracking-tight w-48 lg:w-64"
                placeholder="Search..."
                type="text"
              />
            </div>
          </div>

          {/* Right: Actions + Avatar */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-300 active:scale-95 p-2 rounded-full">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <button className="hidden md:flex text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-300 active:scale-95 p-2 rounded-full">
              <span className="material-symbols-outlined text-xl">help</span>
            </button>

            {/* User pill */}
            <Link
              href="/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden border border-white/10">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-semibold text-on-surface-variant">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <span className="hidden lg:block text-sm font-medium text-on-surface font-['Sora'] tracking-tight max-w-[120px] truncate">
                {user.name}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
