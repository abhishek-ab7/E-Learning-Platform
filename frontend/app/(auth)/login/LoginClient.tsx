'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'student',    label: 'Student' },
  { value: 'instructor', label: 'Instructor' },
  { value: 'admin',      label: 'Admin' },
];

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const { login, isLoading, error, clearError, isAuthenticated, dashboardPath, user } = useAuth();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    if (isAuthenticated && user?.is_verified) {
      // Hard navigation ensures the browser sends the fresh cookie to middleware
      window.location.href = callbackUrl ?? dashboardPath;
    }
  }, [isAuthenticated, user?.is_verified, dashboardPath, callbackUrl, router]);

  useEffect(() => { clearError(); }, [email, password, selectedRole, clearError]);

  function validate(): boolean {
    const errors: { email?: string; password?: string } = {};
    if (!email) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address';
    if (!password) errors.password = 'Password is required';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login({ email, password, role: selectedRole });
      const freshUser = useAuthStore.getState().user;
      if (freshUser && !freshUser.is_verified) {
        router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
      } else {
        // Hard navigation so middleware sees the fresh cookie on next request
        window.location.href = callbackUrl ?? dashboardPath;
      }
    } catch { }
  }

  return (
    <div className="min-h-screen bg-brand-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container flex flex-col items-center relative overflow-hidden">
      <header className="fixed top-0 w-full z-50 flex items-center justify-center px-6 h-20 bg-gradient-to-b from-[#0b1326] to-transparent">
        <div className="text-2xl font-headline font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#d2bbff] to-[#7c3aed]">
          SkillNest
        </div>
      </header>

      <main className="flex-1 w-full max-w-md px-6 pt-24 pb-12 flex flex-col justify-center relative z-10">
        <div className="mb-12 text-center">
          <h1 className="font-headline text-4xl font-extrabold text-on-background tracking-tight mb-2">Welcome Back</h1>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-[280px] mx-auto">
            Access your personalized workspace and continue your learning journey.
          </p>
        </div>

        <div className="bg-surface-container-low p-1.5 rounded-full flex gap-1 mb-8 border border-outline-variant/10">
          {ROLES.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => { setSelectedRole(r.value); clearError(); }}
              className={cn(
                'flex-1 py-2.5 px-4 rounded-full text-xs font-medium uppercase tracking-widest transition-all duration-300',
                selectedRole === r.value ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-high'
              )}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="glass-panel p-8 rounded-[2rem] border border-white/5 glow-accent">
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={fieldErrors.email} placeholder="name@skillnest.ai" required prefixIcon={<span className="material-symbols-outlined text-xl">mail</span>} />
            <Input label="Security Key" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={fieldErrors.password} placeholder="••••••••" required prefixIcon={<span className="material-symbols-outlined text-xl">lock</span>} />
            {error && <div className="rounded-lg bg-error-container/20 border border-error/50 px-4 py-3"><p className="text-sm text-error text-center">{error}</p></div>}
            <Button type="submit" variant="primary" isLoading={isLoading}>Login</Button>
          </form>
        </div>

        <div className="mt-12 text-center flex flex-col gap-2">
          <p className="text-on-surface-variant text-sm">Don&apos;t have an account? <Link href="/register" className="text-primary font-bold ml-1 hover:underline underline-offset-4">Sign up</Link></p>
        </div>
      </main>
    </div>
  );
}
