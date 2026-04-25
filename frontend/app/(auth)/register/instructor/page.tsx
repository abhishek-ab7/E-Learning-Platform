'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

interface FormState {
  name: string;
  email: string;
  phone: string;
  bio: string;
  expertise: string;
  password: string;
  confirmPassword: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  bio?: string;
  expertise?: string;
  password?: string;
  confirmPassword?: string;
}

export default function InstructorRegisterPage() {
  const router = useRouter();
  const { registerInstructor, isLoading, error, clearError, isAuthenticated } = useAuth();

  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', bio: '', expertise: '', password: '', confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (isAuthenticated) router.replace('/verify-otp?from=register');
  }, [isAuthenticated, router]);

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

    if (!form.bio.trim()) errors.bio = 'Bio is required';
    else if (form.bio.trim().length < 20) errors.bio = 'Bio must be at least 20 characters';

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
      await registerInstructor({
        name: form.name.trim(),
        email: form.email,
        phone: form.phone || undefined,
        bio: form.bio.trim(),
        expertise: form.expertise.trim() || 'UI Design',
        password: form.password,
        role: 'instructor',
      });
      router.push(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch {
      // Error shown from store.error
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-background font-body flex flex-col antialiased selection:bg-primary selection:text-on-primary">
      <main className="flex-grow flex items-center justify-center py-20 px-6 sm:px-12 lg:px-24">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left Content: Value Proposition */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h1 className="font-headline text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Apply to teach on <br/>
                <span className="bg-gradient-to-br from-[#F97316] to-[#ea580c] bg-clip-text text-transparent">SkillNest</span>
              </h1>
              <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-md">
                Join our curated community of elite instructors. Share your expertise, shape the future, and monetize your knowledge on a platform built for premium learning experiences.
              </p>
            </div>
            {/* Instructor Benefits */}
            <div className="space-y-8 pt-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/15 flex items-center justify-center text-[#F97316]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-white mb-2">Set your own price</h3>
                  <p className="text-sm text-on-surface-variant">You have full control over the value of your content. Price your courses according to your expertise.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/15 flex items-center justify-center text-[#F97316]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pie_chart</span>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-white mb-2">Keep 80% revenue</h3>
                  <p className="text-sm text-on-surface-variant">We believe creators should earn the lion's share. Enjoy industry-leading payout rates on every sale.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/15 flex items-center justify-center text-[#F97316]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>draw</span>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-white mb-2">Teach your way</h3>
                  <p className="text-sm text-on-surface-variant">No rigid templates. Use our advanced tools to craft interactive, multi-modal learning journeys.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Content: Application Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-outline-variant/15 p-8 sm:p-12 shadow-[0_32px_64px_-12px_rgba(45,212,191,0.08)] relative overflow-hidden">
              {/* Decorative subtle glow */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#F97316] rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none"></div>
              
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10" noValidate>
                <div className="space-y-2">
                  <h2 className="font-headline text-3xl font-bold text-white">Instructor Application</h2>
                  <p className="text-sm text-on-surface-variant">Tell us about yourself and your expertise.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="name">Full name</label>
                    <div className="relative">
                      <input 
                        className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 ${fieldErrors.name ? 'border-error' : 'border-outline-variant/30'}`}
                        id="name" placeholder="Jane Doe" type="text"
                        value={form.name} onChange={handleChange('name')}
                      />
                      {fieldErrors.name && <p className="text-xs text-error mt-1">{fieldErrors.name}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="email">Email</label>
                    <div className="relative">
                      <input 
                        className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 ${fieldErrors.email ? 'border-error' : 'border-outline-variant/30'}`}
                        id="email" placeholder="jane@example.com" type="email"
                        value={form.email} onChange={handleChange('email')}
                      />
                      {fieldErrors.email && <p className="text-xs text-error mt-1">{fieldErrors.email}</p>}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="password">Password</label>
                    <div className="relative">
                      <input 
                        className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 ${fieldErrors.password ? 'border-error' : 'border-outline-variant/30'}`}
                        id="password" placeholder="••••••••" type="password"
                        value={form.password} onChange={handleChange('password')}
                      />
                      {fieldErrors.password && <p className="text-xs text-error mt-1">{fieldErrors.password}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="confirmPassword">Confirm Password</label>
                    <div className="relative">
                      <input 
                        className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 ${fieldErrors.confirmPassword ? 'border-error' : 'border-outline-variant/30'}`}
                        id="confirmPassword" placeholder="••••••••" type="password"
                        value={form.confirmPassword} onChange={handleChange('confirmPassword')}
                      />
                      {fieldErrors.confirmPassword && <p className="text-xs text-error mt-1">{fieldErrors.confirmPassword}</p>}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="phone">Phone (optional)</label>
                  <div className="relative">
                    <input 
                      className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 ${fieldErrors.phone ? 'border-error' : 'border-outline-variant/30'}`}
                      id="phone" placeholder="+1 (555) 000-0000" type="tel"
                      value={form.phone} onChange={handleChange('phone')}
                    />
                    {fieldErrors.phone && <p className="text-xs text-error mt-1">{fieldErrors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="expertise">Expertise / Skills</label>
                  <div className={`w-full bg-surface-container border-0 border-b-2 focus-within:border-[#F97316] transition-colors py-3 px-0 flex flex-wrap gap-2 items-center ${fieldErrors.expertise ? 'border-error' : 'border-outline-variant/30'}`}>
                    <div className="flex items-center bg-surface-container-high rounded-full px-3 py-1 text-xs border border-outline-variant/20 text-on-surface">
                      UI Design
                      <button className="ml-2 text-on-surface-variant hover:text-white" type="button">
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </div>
                    <div className="flex items-center bg-surface-container-high rounded-full px-3 py-1 text-xs border border-outline-variant/20 text-on-surface">
                      Figma
                      <button className="ml-2 text-on-surface-variant hover:text-white" type="button">
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </div>
                    <input 
                      className="bg-transparent border-0 p-0 focus:ring-0 text-sm w-32 placeholder-on-surface-variant/50 text-white" 
                      id="expertise" placeholder="Type and hit enter..." type="text"
                      value={form.expertise} onChange={handleChange('expertise')}
                    />
                  </div>
                  {fieldErrors.expertise && <p className="text-xs text-error mt-1">{fieldErrors.expertise}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="block font-label text-sm font-medium text-on-surface-variant" htmlFor="bio">Bio</label>
                  <textarea 
                    className={`w-full bg-surface-container border-0 border-b-2 text-white focus:ring-0 focus:border-[#F97316] transition-colors py-3 px-0 placeholder-on-surface-variant/50 resize-none ${fieldErrors.bio ? 'border-error' : 'border-outline-variant/30'}`}
                    id="bio" placeholder="Briefly describe your professional background and what you intend to teach..." rows={4}
                    value={form.bio} onChange={handleChange('bio')}
                  />
                  {fieldErrors.bio && <p className="text-xs text-error mt-1">{fieldErrors.bio}</p>}
                </div>
                
                {error && (
                  <div className="rounded-lg bg-error-container/20 border border-error/50 px-4 py-3">
                    <p className="text-sm text-error text-center">{error}</p>
                  </div>
                )}
                
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-br from-[#F97316] to-[#ea580c] text-white font-headline font-semibold py-4 px-8 rounded-lg shadow-[0_8px_32px_-8px_rgba(249,115,22,0.4)] hover:shadow-[0_12px_48px_-12px_rgba(249,115,22,0.6)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                  >
                    {isLoading ? 'Submitting Application...' : 'Submit application'}
                  </button>
                  <p className="mt-6 text-xs text-on-surface-variant text-center max-w-sm">
                    All applications are reviewed by our curation team to ensure quality. You will hear back within 3-5 business days.
                  </p>
                  <p className="mt-2 text-xs text-on-surface-variant text-center max-w-sm">
                    Already have an account? <Link href="/login" className="text-[#F97316] font-bold hover:underline">Sign in</Link>
                  </p>
                  <p className="mt-1 text-xs text-on-surface-variant text-center max-w-sm">
                    Want to learn instead? <Link href="/register" className="text-primary font-bold hover:underline">Register as student</Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

