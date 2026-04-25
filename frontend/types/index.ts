export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  is_verified: boolean;
  bio: string | null;
  avatar: string | null;
  created_at: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface ApiError {
  error: {
    message: string;
    code: string;
  };
}

export interface RegisterStudentPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
  role: 'student';
}

export interface RegisterInstructorPayload {
  name: string;
  email: string;
  phone?: string;
  bio: string;
  expertise: string;
  password: string;
  role: 'instructor';
}

export interface LoginPayload {
  email: string;
  password: string;
  role: UserRole;
}

export interface VerifyOTPPayload {
  email: string;
  code: string;
}

export interface ResendOTPPayload {
  email: string;
}
