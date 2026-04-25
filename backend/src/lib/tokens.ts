import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import { Role } from '@prisma/client';
import type { JwtPayload } from '../types/auth.types';

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not set');
  return secret;
}

function getJwtRefreshSecret(): string {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error('JWT_REFRESH_SECRET environment variable is not set');
  return secret;
}

export function generateAccessToken(userId: string, role: Role, is_verified: boolean): string {
  const expiresIn = process.env.JWT_EXPIRES_IN ?? '15m';
  return jwt.sign({ userId, role, is_verified, jti: randomUUID() }, getJwtSecret(), {
    expiresIn,
  } as jwt.SignOptions);
}

export function generateRefreshToken(userId: string, role: Role, is_verified: boolean): string {
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN ?? '7d';
  return jwt.sign({ userId, role, is_verified, jti: randomUUID() }, getJwtRefreshSecret(), {
    expiresIn,
  } as jwt.SignOptions);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, getJwtSecret()) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, getJwtRefreshSecret()) as JwtPayload;
}

export function getRefreshTokenExpiry(): Date {
  const days = parseInt(process.env.JWT_REFRESH_EXPIRES_IN?.replace('d', '') ?? '7', 10);
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + days);
  return expiry;
}
