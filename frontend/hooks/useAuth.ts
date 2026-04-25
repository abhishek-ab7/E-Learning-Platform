import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types';
import { ROLE_HOME } from '@/lib/roleRoutes';

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);
  const registerStudent = useAuthStore((s) => s.registerStudent);
  const registerInstructor = useAuthStore((s) => s.registerInstructor);
  const verifyOTP = useAuthStore((s) => s.verifyOTP);
  const resendOTP = useAuthStore((s) => s.resendOTP);
  const clearError = useAuthStore((s) => s.clearError);

  const isAuthenticated = !!user;
  const role: UserRole | null = user?.role ?? null;

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    role,
    login,
    logout,
    registerStudent,
    registerInstructor,
    verifyOTP,
    resendOTP,
    clearError,
    dashboardPath: (user && !user.is_verified) ? '/verify-otp' : ((role && ROLE_HOME[role]) ? ROLE_HOME[role] : '/login'),
  };
}
