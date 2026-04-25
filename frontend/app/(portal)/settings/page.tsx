'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { ROLE_ACCENT } from '@/lib/roleRoutes';
import Button from '@/components/ui/Button';

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'security'>('general');

  if (!user) return null;

  const accent = ROLE_ACCENT[user.role];

  const tabs = [
    { id: 'general' as const, label: 'General', icon: 'tune' },
    { id: 'notifications' as const, label: 'Notifications', icon: 'notifications' },
    { id: 'security' as const, label: 'Security', icon: 'shield' },
  ];

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-['Sora'] font-bold text-white">Settings</h1>
        <p className="text-on-surface-variant text-sm mt-1">Manage your account preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-surface-container-low rounded-xl p-1 border border-outline-variant/10 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-white/5 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]'
                : 'text-on-surface-variant hover:text-white hover:bg-white/[0.03]'
            }`}
            style={activeTab === tab.id ? { color: accent } : undefined}
          >
            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-6 space-y-6">
        {activeTab === 'general' && (
          <>
            <h2 className="text-lg font-['Sora'] font-semibold text-white">General Preferences</h2>
            <div className="space-y-5">
              <SettingRow
                icon="dark_mode"
                title="Dark Mode"
                description="Use dark theme (currently active)"
                accent={accent}
              >
                <ToggleSwitch defaultChecked />
              </SettingRow>
              <SettingRow
                icon="translate"
                title="Language"
                description="Interface language"
                accent={accent}
              >
                <span className="text-sm text-on-surface-variant">English</span>
              </SettingRow>
              <SettingRow
                icon="schedule"
                title="Timezone"
                description="Your local timezone"
                accent={accent}
              >
                <span className="text-sm text-on-surface-variant">{Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
              </SettingRow>
            </div>
          </>
        )}

        {activeTab === 'notifications' && (
          <>
            <h2 className="text-lg font-['Sora'] font-semibold text-white">Notification Preferences</h2>
            <div className="space-y-5">
              <SettingRow icon="email" title="Email Notifications" description="Receive course updates via email" accent={accent}>
                <ToggleSwitch defaultChecked />
              </SettingRow>
              <SettingRow icon="forum" title="Discussion Replies" description="Notify when someone replies to you" accent={accent}>
                <ToggleSwitch defaultChecked />
              </SettingRow>
              <SettingRow icon="campaign" title="Announcements" description="Platform and course announcements" accent={accent}>
                <ToggleSwitch />
              </SettingRow>
              <SettingRow icon="local_fire_department" title="Streak Reminders" description="Daily learning streak reminders" accent={accent}>
                <ToggleSwitch defaultChecked />
              </SettingRow>
            </div>
          </>
        )}

        {activeTab === 'security' && (
          <>
            <h2 className="text-lg font-['Sora'] font-semibold text-white">Security Settings</h2>
            <div className="space-y-5">
              <SettingRow icon="lock" title="Change Password" description="Update your security key" accent={accent}>
                <Button variant="secondary">Update</Button>
              </SettingRow>
              <SettingRow icon="phonelink_lock" title="Two-Factor Authentication" description="Add extra security to your account" accent={accent}>
                <ToggleSwitch />
              </SettingRow>
              <SettingRow icon="devices" title="Active Sessions" description="Manage your logged-in devices" accent={accent}>
                <Button variant="secondary">View</Button>
              </SettingRow>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SettingRow({
  icon,
  title,
  description,
  accent,
  children,
}: {
  icon: string;
  title: string;
  description: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-outline-variant/10 last:border-0">
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${accent}12` }}
        >
          <span className="material-symbols-outlined text-xl" style={{ color: accent }}>{icon}</span>
        </div>
        <div>
          <p className="text-sm font-medium text-on-surface">{title}</p>
          <p className="text-xs text-on-surface-variant">{description}</p>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

function ToggleSwitch({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
        checked ? 'bg-primary' : 'bg-surface-container-high'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}
