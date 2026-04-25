'use client';

import { useAuthStore } from '@/store/authStore';
import { ROLE_LABEL, ROLE_ACCENT } from '@/lib/roleRoutes';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  if (!user) return null;

  const accent = ROLE_ACCENT[user.role];
  const roleLabel = ROLE_LABEL[user.role];

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-4xl mx-auto space-y-10">
      {/* Profile Header */}
      <div className="relative">
        {/* Banner */}
        <div
          className="h-40 rounded-2xl overflow-hidden relative"
          style={{
            background: `linear-gradient(135deg, ${accent}30 0%, ${accent}08 50%, transparent 100%)`,
          }}
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] opacity-50" />
        </div>

        {/* Avatar + Basic Info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-12 px-6">
          <div
            className="w-24 h-24 rounded-2xl border-4 border-brand-background flex items-center justify-center text-3xl font-bold shadow-xl overflow-hidden"
            style={{ backgroundColor: `${accent}20`, color: accent }}
          >
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user.name.charAt(0).toUpperCase()
            )}
          </div>
          <div className="flex-1 pb-1">
            <h1 className="text-2xl font-['Sora'] font-bold text-white">{user.name}</h1>
            <p className="text-on-surface-variant text-sm">{user.email}</p>
          </div>
          <span
            className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide"
            style={{
              backgroundColor: `${accent}15`,
              color: accent,
              border: `1px solid ${accent}30`,
            }}
          >
            {roleLabel}
          </span>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <section className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-6 space-y-5">
          <h2 className="text-lg font-['Sora'] font-semibold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-xl" style={{ color: accent }}>person</span>
            Personal Information
          </h2>
          <div className="space-y-4">
            <InfoRow label="Full Name" value={user.name} />
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Phone" value={user.phone || 'Not provided'} />
            <InfoRow label="Member Since" value={new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} />
          </div>
        </section>

        {/* Account Status */}
        <section className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-6 space-y-5">
          <h2 className="text-lg font-['Sora'] font-semibold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-xl" style={{ color: accent }}>verified</span>
            Account Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-on-surface-variant">Verification</span>
              <span className={`flex items-center gap-1.5 text-sm font-medium ${user.is_verified ? 'text-green-400' : 'text-amber-400'}`}>
                <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {user.is_verified ? 'check_circle' : 'pending'}
                </span>
                {user.is_verified ? 'Verified' : 'Pending'}
              </span>
            </div>
            <InfoRow label="Role" value={roleLabel} />
            <InfoRow label="User ID" value={user.id.slice(0, 8) + '...'} />
          </div>
        </section>

        {/* Bio */}
        {user.bio && (
          <section className="md:col-span-2 bg-surface-container-low rounded-2xl border border-outline-variant/15 p-6 space-y-3">
            <h2 className="text-lg font-['Sora'] font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-xl" style={{ color: accent }}>description</span>
              Bio
            </h2>
            <p className="text-on-surface-variant text-sm leading-relaxed">{user.bio}</p>
          </section>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-outline-variant/10 last:border-0">
      <span className="text-sm text-on-surface-variant">{label}</span>
      <span className="text-sm text-on-surface font-medium">{value}</span>
    </div>
  );
}
