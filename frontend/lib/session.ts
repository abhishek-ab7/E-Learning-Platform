import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import type { UserRole } from '@/types';

// The secret must match your backend's JWT_SECRET
const secretKey = process.env.JWT_SECRET || 'fallback-secret-key-for-dev-only-change-in-production';
const encodedKey = new TextEncoder().encode(secretKey);

export interface SessionPayload {
  userId: string;
  role: UserRole;
  [key: string]: any;
}

/**
 * Decodes and verifies a JWT token using `jose` which is Edge-runtime compatible.
 */
export async function verifyToken(token: string | undefined = ''): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ['HS256'],
    });
    return payload as unknown as SessionPayload;
  } catch (error) {
    // Token is invalid, expired, or tampered with
    return null;
  }
}

/**
 * Retrieves the current session securely from cookies on the server side.
 * This can be used in Server Components, Route Handlers, and Server Actions.
 */
export async function getServerSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('skillnest-token')?.value;
  return verifyToken(token);
}
