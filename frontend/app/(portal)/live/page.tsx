'use client';

import { useAuthStore } from '@/store/authStore';
import { ROLE_ACCENT } from '@/lib/roleRoutes';

const UPCOMING_SESSIONS = [
  {
    id: '1',
    title: 'Advanced Neural Networks Q&A',
    instructor: 'Dr. Alan Turing',
    date: 'Oct 24, 2025',
    time: '14:00 EST',
    duration: '60 min',
    attendees: 42,
    status: 'upcoming' as const,
  },
  {
    id: '2',
    title: 'Portfolio Review Workshop',
    instructor: 'Sarah Jenkins',
    date: 'Oct 26, 2025',
    time: '10:00 EST',
    duration: '90 min',
    attendees: 28,
    status: 'upcoming' as const,
  },
  {
    id: '3',
    title: 'Data Visualization Best Practices',
    instructor: 'Michael Chen',
    date: 'Oct 28, 2025',
    time: '16:00 EST',
    duration: '45 min',
    attendees: 35,
    status: 'upcoming' as const,
  },
];

export default function LivePage() {
  const user = useAuthStore((s) => s.user);
  if (!user) return null;

  const accent = ROLE_ACCENT[user.role];
  const isInstructor = user.role === 'instructor';

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-['Sora'] font-bold text-white flex items-center gap-3">
            Live Sessions
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: accent }} />
              <span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: accent }} />
            </span>
          </h1>
          <p className="text-on-surface-variant text-sm mt-1">
            {isInstructor ? 'Manage and host your live sessions' : 'Join interactive live sessions with your instructors'}
          </p>
        </div>
        {isInstructor && (
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg active:scale-95"
            style={{ backgroundColor: accent }}
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Schedule Session
          </button>
        )}
      </div>

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {UPCOMING_SESSIONS.map((session) => (
          <div
            key={session.id}
            className="bg-surface-container-low rounded-2xl border border-outline-variant/15 hover:border-outline-variant/30 transition-all hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.5)] overflow-hidden group cursor-pointer"
          >
            {/* Session header accent bar */}
            <div className="h-1" style={{ backgroundColor: accent }} />
            
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="font-['Sora'] font-semibold text-white text-base line-clamp-2 group-hover:text-primary transition-colors">
                  {session.title}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-500/15 text-green-400 border border-green-500/20 shrink-0 ml-2">
                  Live
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">person</span>
                  {session.instructor}
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {session.date} · {session.time}
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  {session.duration}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/10">
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">group</span>
                  {session.attendees} registered
                </div>
                <button
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ backgroundColor: `${accent}15`, color: accent }}
                >
                  {isInstructor ? 'Manage' : 'Join'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
