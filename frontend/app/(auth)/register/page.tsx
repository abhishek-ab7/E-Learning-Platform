'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface FormState {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

export default function StudentRegisterPage() {
  const router = useRouter();
  const { registerStudent, isLoading, error, clearError, isAuthenticated } = useAuth();

  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (isAuthenticated) router.replace('/verify-otp?from=register');
  }, [isAuthenticated, router]);

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      clearError();
    };
  }

  function validate(): boolean {
    const errors: FieldErrors = {};
    if (!form.name.trim()) errors.name = 'Full name is required';
    else if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

    if (!form.email) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address';

    if (form.phone && !/^\+?[0-9]{7,15}$/.test(form.phone)) {
      errors.phone = 'Enter a valid phone number';
    }

    if (!form.password) errors.password = 'Password is required';
    else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[A-Z])(?=.*[0-9])/.test(form.password)) {
      errors.password = 'Must include at least one uppercase letter and one number';
    }

    if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords do not match';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await registerStudent({
        name: form.name.trim(),
        email: form.email,
        phone: form.phone || undefined,
        password: form.password,
        role: 'student',
      });
      router.push(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch {
      // Error shown from store.error
    }
  }

  return (
    <div className="min-h-screen bg-brand-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container flex flex-col items-center relative overflow-hidden py-12">
      {/* Decorative Intelligence Pulse */}
      <div className="fixed bottom-[-100px] left-[-100px] w-96 h-96 bg-primary-container/10 rounded-full blur-[100px] -z-10" />
      <div className="fixed top-[-50px] right-[-50px] w-80 h-80 bg-secondary-container/5 rounded-full blur-[80px] -z-10" />

      <header className="absolute top-0 w-full z-50 flex items-center justify-center px-6 h-20 bg-gradient-to-b from-[#0b1326] to-transparent">
        <div className="text-2xl font-headline font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#d2bbff] to-[#7c3aed]">
          SkillNest
        </div>
      </header>

      <main className="flex-1 w-full max-w-md px-6 pt-16 pb-12 flex flex-col justify-center relative z-10">
        <div className="mb-12 text-center">
          <h1 className="font-headline text-4xl font-extrabold text-on-background tracking-tight mb-2">Join Us</h1>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-[280px] mx-auto">
            Create your student account to unlock premium learning experiences.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-[2rem] border border-white/5 glow-accent">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <Input label="Full name" value={form.name} onChange={handleChange('name')}
              error={fieldErrors.name} placeholder="Alice Johnson" required 
              prefixIcon={<span className="material-symbols-outlined text-xl">person</span>} />
            <Input label="Email address" type="email" value={form.email} onChange={handleChange('email')}
              error={fieldErrors.email} placeholder="alice@example.com" required autoComplete="email"
              prefixIcon={<span className="material-symbols-outlined text-xl">mail</span>} />
            <Input label="Phone number (optional)" type="tel" value={form.phone} onChange={handleChange('phone')}
              error={fieldErrors.phone} placeholder="+91 99990 00001"
              prefixIcon={<span className="material-symbols-outlined text-xl">call</span>} />
            <Input label="Password" type="password" value={form.password} onChange={handleChange('password')}
              error={fieldErrors.password} placeholder="Min. 8 chars, 1 uppercase, 1 number" required autoComplete="new-password"
              prefixIcon={<span className="material-symbols-outlined text-xl">lock</span>} />
            <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={handleChange('confirmPassword')}
              error={fieldErrors.confirmPassword} placeholder="Re-enter your password" required autoComplete="new-password"
              prefixIcon={<span className="material-symbols-outlined text-xl">lock_reset</span>} />

            {error && (
              <div className="rounded-lg bg-error-container/20 border border-error/50 px-4 py-3">
                <p className="text-sm text-error text-center">{error}</p>
              </div>
            )}

            <Button type="submit" variant="primary" isLoading={isLoading} className="mt-4">
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>
        </div>

        <div className="mt-12 text-center flex flex-col gap-2">
          <p className="text-on-surface-variant text-sm">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-bold ml-1 hover:underline underline-offset-4">Sign in</Link>
          </p>
          <p className="text-on-surface-variant text-xs">
            Want to teach?{' '}
            <Link href="/register/instructor" className="text-instructor font-bold hover:underline underline-offset-4">Apply as instructor</Link>
          </p>
        </div>
      </main>

      <div className="fixed bottom-8 right-8 flex items-center gap-3 bg-surface-container/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 opacity-50 z-20">
        <div className="relative flex items-center justify-center">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <div className="absolute w-2 h-2 bg-primary rounded-full animate-ping opacity-75"></div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">System Active</span>
      </div>
    </div>
  );
}
