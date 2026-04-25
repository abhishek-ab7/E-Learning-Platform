import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../lib/tokens';
import { prisma } from '../config/db';
import { TokenExpiredError } from 'jsonwebtoken';
import { Role } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: { userId: string; role: Role };
    }
  }
}

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: { message: 'Authentication required', code: 'UNAUTHORIZED' } });
      return;
    }

    const token = authHeader.split(' ')[1];
    
    let payload;
    try {
      payload = verifyAccessToken(token);
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        res.status(401).json({ error: { message: 'Token has expired', code: 'TOKEN_EXPIRED' } });
        return;
      }
      res.status(401).json({ error: { message: 'Invalid or expired token', code: 'INVALID_TOKEN' } });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, role: true, is_active: true, is_verified: true }
    });

    if (!user) {
      res.status(401).json({ error: { message: 'User not found', code: 'USER_NOT_FOUND' } });
      return;
    }

    if (!user.is_active) {
      res.status(403).json({ error: { message: 'Account suspended', code: 'ACCOUNT_SUSPENDED' } });
      return;
    }

    req.user = { userId: user.id, role: user.role };
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export function optionalAuthenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next();
    return;
  }
  const token = authHeader.split(' ')[1];
  if (!token) { next(); return; }
  try {
    const payload = verifyAccessToken(token) as { userId: string; role: Role };
    req.user = payload;
  } catch {
    // Invalid token — ignore silently for optional auth
  }
  next();
}
