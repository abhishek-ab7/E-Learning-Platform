import { Role } from '@prisma/client';

export interface JwtPayload {
  userId: string;
  role: Role;
  is_verified: boolean;
  iat?: number;
  exp?: number;
}

export interface RegisterStudentInput {
  name: string;
  email: string;
  password?: string;
  phone?: string;
}

export interface RegisterInstructorInput extends RegisterStudentInput {
  bio: string;
  expertise: string;
}

export interface LoginInput {
  email: string;
  password?: string;
  role?: Role;
}
