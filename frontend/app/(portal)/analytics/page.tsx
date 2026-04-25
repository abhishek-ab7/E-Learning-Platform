'use client';

import { useAuthStore } from '@/store/authStore';
import { ROLE_ACCENT } from '@/lib/roleRoutes';

const STATS = [
  { label: 'Total Views', value: '12,847', change: '+14%', icon: 'visibility' },
  { label: 'Completions', value: '1,293', change: '+8%', icon: 'check_circle' },
  { label: 'Avg. Rating', value: '4.8', change: '+0.2', icon: 'star' },
  { label: 'Engagement', value: '76%', change: '+5%', icon: 'trending_up' },
];

export default function AnalyticsPage() {
  const user = useAuthStore((s) => s.user);
  if (!user) return null;

  const accent = ROLE_ACCENT[user.role];

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-['Sora'] font-bold text-white">Analytics</h1>
        <p className="text-on-surface-variant text-sm mt-1">
          {user.role === 'admin' ? 'Platform-wide performance metrics' : 'Your course performance overview'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-5 hover:border-outline-variant/30 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${accent}12` }}
              >
                <span className="material-symbols-outlined text-xl" style={{ color: accent }}>{stat.icon}</span>
              </span>
              <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-['Sora'] font-bold text-white">{stat.value}</p>
            <p className="text-xs text-on-surface-variant mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Placeholder chart area */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-6 h-64 flex items-center justify-center">
        <div className="text-center space-y-2">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant/30">monitoring</span>
          <p className="text-on-surface-variant text-sm">Charts will render with real data integration</p>
        </div>
      </div>
    </div>
  );
}
