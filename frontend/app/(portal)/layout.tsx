'use client';

import { useAuthStore } from '@/store/authStore';
import PortalShell from '@/components/portal/PortalShell';

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);

  // Middleware handles redirect for unauthenticated users.
  // While hydrating, show nothing to prevent content flash.
  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center bg-brand-background">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container-high" />
          <div className="h-3 w-24 rounded bg-surface-container-high" />
        </div>
      </div>
    );
  }

  return (
    <PortalShell
      role={user.role}
      user={{ name: user.name, email: user.email, avatar: user.avatar ?? undefined }}
    >
      {children}
    </PortalShell>
  );
}
