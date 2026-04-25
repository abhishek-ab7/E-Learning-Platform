'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/authStore';
import Button from '@/components/ui/Button';


export default function VerifyOTPClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyOTP, isLoading, error, clearError, dashboardPath } = useAuth();
  const logout = useAuthStore((s) => s.logout);
  
  const email = searchParams.get('email') || '';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  useEffect(() => { clearError(); }, [otp, clearError]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;
    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) newOtp[i] = pastedData[i];
    setOtp(newOtp);
    if (pastedData.length === 6) inputRefs.current[5]?.focus();
    else inputRefs.current[pastedData.length]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return;
    try {
      await verifyOTP({ email, code: otpValue });
      // Hard navigation so middleware sees the updated verified cookie
      window.location.href = dashboardPath;
    } catch { }
  };

  return (
    <div className="min-h-screen bg-brand-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container flex flex-col items-center relative overflow-hidden py-12">
      <main className="flex-1 w-full max-w-md px-6 pt-24 pb-12 flex flex-col justify-center relative z-10">
        {!email ? (
          <div className="text-center space-y-6">
            <h1 className="font-headline text-3xl font-extrabold text-on-background tracking-tight mb-3">Session Needs Verification</h1>
            <button onClick={async () => { await logout(); router.push('/login'); }} className="w-full py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors">Go to Login</button>
          </div>
        ) : (
          <div className="glass-panel p-8 rounded-[2rem] border border-white/5 glow-accent text-center">
            <h1 className="font-headline text-4xl font-extrabold text-on-background mb-8">Security Check</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex justify-between gap-2">
                {otp.map((digit, index) => (
                  <input key={index} ref={(el) => { inputRefs.current[index] = el; }} type="text" maxLength={1} value={digit} onChange={(e) => handleChange(index, e.target.value)} onKeyDown={(e) => handleKeyDown(index, e)} onPaste={handlePaste} className="w-12 h-14 text-center text-xl font-bold bg-[#171f33] border-b-2 border-[#4a4455] rounded-t-lg text-on-surface focus:outline-none focus:border-[#d2bbff] transition-all" />
                ))}
              </div>
              {error && <div className="rounded-lg bg-error-container/20 border border-error/50 px-4 py-3 text-error text-sm">{error}</div>}
              <Button type="submit" variant="primary" isLoading={isLoading} disabled={otp.join('').length !== 6}>Verify Identity</Button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
