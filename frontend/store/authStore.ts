import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/lib/api';
import {
  User,
  LoginPayload,
  RegisterStudentPayload,
  RegisterInstructorPayload,
  VerifyOTPPayload,
  ResendOTPPayload,
} from '@/types';

// Sync auth state to cookies for middleware access
function syncCookies(token: string, role: string) {
  document.cookie = `skillnest-token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
  document.cookie = `skillnest-role=${role}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

function clearCookies() {
  document.cookie = 'skillnest-token=; path=/; max-age=0';
  document.cookie = 'skillnest-role=; path=/; max-age=0';
}

interface AuthState {
  user: User | null;
  access_token: string | null;
  refresh_token: string | null;
  isLoading: boolean;
  error: string | null;

  login: (payload: LoginPayload) => Promise<void>;
  registerStudent: (payload: RegisterStudentPayload) => Promise<void>;
  registerInstructor: (payload: RegisterInstructorPayload) => Promise<void>;
  logout: () => Promise<void>;
  verifyOTP: (payload: VerifyOTPPayload) => Promise<void>;
  resendOTP: (payload: ResendOTPPayload) => Promise<void>;
  clearError: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      access_token: null,
      refresh_token: null,
      isLoading: false,
      error: null,

      login: async (payload: LoginPayload) => {
        set({ isLoading: true, error: null });
        try {
          const { data: resData } = await api.post<{ data: { user: User; accessToken: string; refreshToken: string } }>(
            '/api/auth/login',
            payload
          );
          const { user, accessToken, refreshToken } = resData.data;
          
          // Normalize role to lowercase for frontend consistency
          user.role = user.role.toLowerCase() as any;

          localStorage.setItem('access_token', accessToken);
          localStorage.setItem('refresh_token', refreshToken);
          syncCookies(accessToken, user.role);
          set({
            user,
            access_token: accessToken,
            refresh_token: refreshToken,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message = extractErrorMessage(err);
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      registerStudent: async (payload: RegisterStudentPayload) => {
        set({ isLoading: true, error: null });
        try {
          const { data: resData } = await api.post<{ data: { user: User; accessToken: string; refreshToken: string } }>(
            '/api/auth/register',
            payload
          );
          const { user, accessToken, refreshToken } = resData.data;
          user.role = user.role.toLowerCase() as any;

          localStorage.setItem('access_token', accessToken);
          localStorage.setItem('refresh_token', refreshToken);
          syncCookies(accessToken, user.role);
          set({
            user,
            access_token: accessToken,
            refresh_token: refreshToken,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message = extractErrorMessage(err);
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      registerInstructor: async (payload: RegisterInstructorPayload) => {
        set({ isLoading: true, error: null });
        try {
          const { data: resData } = await api.post<{ data: { user: User; accessToken: string; refreshToken: string } }>(
            '/api/auth/register',
            payload
          );
          const { user, accessToken, refreshToken } = resData.data;
          user.role = user.role.toLowerCase() as any;

          localStorage.setItem('access_token', accessToken);
          localStorage.setItem('refresh_token', refreshToken);
          syncCookies(accessToken, user.role);
          set({
            user,
            access_token: accessToken,
            refresh_token: refreshToken,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message = extractErrorMessage(err);
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      logout: async () => {
        const { refresh_token } = get();
        try {
          if (refresh_token) {
            await api.post('/api/auth/logout', { refreshToken: refresh_token });
          }
        } finally {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          clearCookies();
          set({ user: null, access_token: null, refresh_token: null });
        }
      },

      verifyOTP: async (payload: VerifyOTPPayload) => {
        set({ isLoading: true, error: null });
        try {
          const { data: resData } = await api.post<{ data: { message: string; user?: User; accessToken?: string; refreshToken?: string } }>('/api/auth/verify-otp', payload);
          
          if (resData.data.accessToken && resData.data.refreshToken) {
            localStorage.setItem('access_token', resData.data.accessToken);
            localStorage.setItem('refresh_token', resData.data.refreshToken);
            const currentUser = get().user;
            if (currentUser) syncCookies(resData.data.accessToken, currentUser.role);
            set({ access_token: resData.data.accessToken, refresh_token: resData.data.refreshToken });
          }
          if (resData.data.user) {
            const normalizedUser = { 
              ...resData.data.user, 
              role: resData.data.user.role.toLowerCase() as any 
            };
            set({ user: normalizedUser });
          } else {
            // Alternatively, just mark the current user as verified
            const currentUser = get().user;
            if (currentUser) {
              set({ user: { ...currentUser, is_verified: true } });
            }
          }
          set({ isLoading: false });
        } catch (err: unknown) {
          const message = extractErrorMessage(err);
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      resendOTP: async (payload: ResendOTPPayload) => {
        set({ isLoading: true, error: null });
        try {
          await api.post('/api/auth/send-otp', payload);
          set({ isLoading: false });
        } catch (err: unknown) {
          const message = extractErrorMessage(err);
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      clearError: () => set({ error: null }),
      setUser: (user: User) => set({ user }),
    }),
    {
      name: 'skillnest-auth',
      // Only persist user and tokens — not isLoading or error
      partialize: (state: AuthState) => ({
        user: state.user,
        access_token: state.access_token,
        refresh_token: state.refresh_token,
      }),
      version: 1,
      migrate: (persistedState: any, version: number) => {
        if (version === 0 && persistedState.user) {
          // Normalize role to lowercase from older versions
          persistedState.user.role = persistedState.user.role?.toLowerCase();
        }
        return persistedState;
      },
    }
  )
);

function extractErrorMessage(err: unknown): string {
  if (
    err &&
    typeof err === 'object' &&
    'response' in err &&
    (err as { response?: { data?: { error?: { message?: string } } } }).response?.data?.error?.message
  ) {
    return (err as { response: { data: { error: { message: string } } } }).response.data.error.message;
  }
  return 'Something went wrong. Please try again.';
}
