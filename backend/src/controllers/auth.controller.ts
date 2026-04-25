import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { hashPassword, comparePassword } from '../lib/password';
import { generateAccessToken, generateRefreshToken, getRefreshTokenExpiry, verifyRefreshToken } from '../lib/tokens';
import { sendOtpEmail } from '../lib/mailer';
import { Role } from '@prisma/client';

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const roleInput = (req.body.role as string || req.query.role as string)?.toLowerCase();
    
    if (!roleInput || !['student', 'instructor'].includes(roleInput)) {
      res.status(400).json({ error: { message: 'Invalid or restricted role parameter', code: 'INVALID_ROLE' } });
      return;
    }

    const role = roleInput.toUpperCase() as Role;
    const { name, email, password, phone, bio, expertise } = req.body;

    // Common validations
    if (!name || name.length < 2 || name.length > 100) {
      res.status(400).json({ error: { message: 'Name must be between 2 and 100 characters', code: 'VALIDATION_ERROR' } });
      return;
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      res.status(400).json({ error: { message: 'Valid email is required', code: 'VALIDATION_ERROR' } });
      return;
    }

    if (!password || password.length < 8) {
      res.status(400).json({ error: { message: 'Password must be at least 8 characters', code: 'VALIDATION_ERROR' } });
      return;
    }

    // Role specific validations
    if (role === 'INSTRUCTOR') {
      if (!bio || bio.length < 20) {
        res.status(400).json({ error: { message: 'Instructor bio must be at least 20 characters', code: 'VALIDATION_ERROR' } });
        return;
      }
      if (!expertise || expertise.length < 3) {
        res.status(400).json({ error: { message: 'Instructor expertise must be at least 3 characters', code: 'VALIDATION_ERROR' } });
        return;
      }
    }

    const normalizedEmail = email.toLowerCase();

    // Check existing email
    const existingUser = await prisma.user.findFirst({
      where: { email: { equals: normalizedEmail, mode: 'insensitive' } }
    });

    if (existingUser) {
      res.status(409).json({ error: { message: 'Email already exists', code: 'EMAIL_TAKEN' } });
      return;
    }

    const passwordHash = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        name,
        password_hash: passwordHash,
        role,
        phone,
        bio: role === 'INSTRUCTOR' ? bio : null,
        expertise: role === 'INSTRUCTOR' ? expertise : null,
        is_verified: false,
        is_active: true,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        is_verified: true,
        avatar: true
      }
    });

    // Automatically send OTP upon registration
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await prisma.oTP.create({ data: { code, userId: user.id, expiresAt: otpExpiresAt } });
    await sendOtpEmail(normalizedEmail, code);

    const accessToken = generateAccessToken(user.id, user.role, user.is_verified);
    const refreshToken = generateRefreshToken(user.id, user.role, user.is_verified);
    const expiresAt = getRefreshTokenExpiry();

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt,
      }
    });

    res.status(201).json({
      data: {
        user,
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      res.status(400).json({ error: { message: 'Email, password, and role are required', code: 'VALIDATION_ERROR' } });
      return;
    }

    const targetRole = role.toUpperCase() as Role;
    const normalizedEmail = email.toLowerCase();

    const user = await prisma.user.findFirst({
      where: { 
        email: { equals: normalizedEmail, mode: 'insensitive' }
      }
    });

    if (!user) {
      res.status(401).json({ error: { message: 'Invalid credentials', code: 'INVALID_CREDENTIALS' } });
      return;
    }

    if (user.role !== targetRole) {
      res.status(401).json({ error: { message: 'Role mismatch for this user', code: 'ROLE_MISMATCH' } });
      return;
    }

    if (!user.is_active) {
      res.status(403).json({ error: { message: 'Account is suspended', code: 'ACCOUNT_SUSPENDED' } });
      return;
    }

    const isValidPassword = await comparePassword(password, user.password_hash);
    if (!isValidPassword) {
      res.status(401).json({ error: { message: 'Invalid credentials', code: 'INVALID_CREDENTIALS' } });
      return;
    }

    // Automatically send OTP if user is not verified yet
    if (!user.is_verified) {
      await prisma.oTP.updateMany({
        where: { userId: user.id, isUsed: false },
        data: { isUsed: true },
      });
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
      await prisma.oTP.create({ data: { code, userId: user.id, expiresAt: otpExpiresAt } });
      await sendOtpEmail(normalizedEmail, code);
    }

    const accessToken = generateAccessToken(user.id, user.role, user.is_verified);
    const refreshToken = generateRefreshToken(user.id, user.role, user.is_verified);
    const expiresAt = getRefreshTokenExpiry();

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt,
      }
    });

    res.status(200).json({
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_verified: user.is_verified,
          avatar: user.avatar
        },
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function getMe(req: Request, res: Response): Promise<void> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        is_verified: true,
        is_active: true,
        bio: true,
        expertise: true,
        avatar: true,
        created_at: true,
      }
    });

    if (!user) {
      res.status(404).json({ error: { message: 'User not found', code: 'USER_NOT_FOUND' } });
      return;
    }

    res.status(200).json({ data: { user } });
  } catch (error) {
    console.error('getMe error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function refreshToken(req: Request, res: Response): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ error: { message: 'Refresh token is required', code: 'VALIDATION_ERROR' } });
      return;
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch (error) {
      res.status(401).json({ error: { message: 'Invalid or expired refresh token', code: 'INVALID_REFRESH_TOKEN' } });
      return;
    }

    const dbToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken }
    });

    if (!dbToken) {
      res.status(401).json({ error: { message: 'Invalid or expired refresh token', code: 'TOKEN_REVOKED' } });
      return;
    }

    if (dbToken.expiresAt < new Date()) {
      await prisma.refreshToken.delete({ where: { token: refreshToken } });
      res.status(401).json({ error: { message: 'Invalid or expired refresh token', code: 'REFRESH_TOKEN_EXPIRED' } });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId }
    });

    if (!user || !user.is_active) {
      res.status(401).json({ error: { message: 'User not found or suspended', code: 'USER_NOT_FOUND' } });
      return;
    }

    await prisma.refreshToken.delete({ where: { token: refreshToken } });

    const newAccessToken = generateAccessToken(user.id, user.role, user.is_verified);
    const newRefreshToken = generateRefreshToken(user.id, user.role, user.is_verified);
    const expiresAt = getRefreshTokenExpiry();

    await prisma.refreshToken.create({
      data: {
        token: newRefreshToken,
        userId: user.id,
        expiresAt,
      }
    });

    res.status(200).json({
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      }
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function logout(req: Request, res: Response): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ error: { message: 'Refresh token is required', code: 'VALIDATION_ERROR' } });
      return;
    }

    await prisma.refreshToken.deleteMany({
      where: { token: refreshToken }
    });

    res.status(200).json({ data: { message: 'Logged out successfully' } });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function sendOtp(req: Request, res: Response): Promise<void> {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400).json({ error: { message: 'Email is required', code: 'VALIDATION_ERROR' } });
      return;
    }

    const normalizedEmail = email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    
    if (!user) {
      res.status(404).json({ error: { message: 'User not found', code: 'USER_NOT_FOUND' } });
      return;
    }

    await prisma.oTP.updateMany({
      where: { userId: user.id, isUsed: false },
      data: { isUsed: true },
    });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.oTP.create({ data: { code, userId: user.id, expiresAt } });
    await sendOtpEmail(normalizedEmail, code);

    res.status(200).json({ data: { message: 'OTP sent to your email address' } });
  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}

export async function verifyOtp(req: Request, res: Response): Promise<void> {
  try {
    const { email, code } = req.body;
    if (!email || !code) {
      res.status(400).json({ error: { message: 'Email and code are required', code: 'VALIDATION_ERROR' } });
      return;
    }

    const normalizedEmail = email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    
    if (!user) {
      res.status(404).json({ error: { message: 'User not found', code: 'USER_NOT_FOUND' } });
      return;
    }

    const otp = await prisma.oTP.findFirst({
      where: { userId: user.id, code, isUsed: false },
      orderBy: { created_at: 'desc' },
    });

    if (!otp || otp.expiresAt < new Date()) {
      res.status(400).json({ error: { message: 'Invalid or expired OTP', code: 'OTP_INVALID' } });
      return;
    }

    await prisma.oTP.update({ where: { id: otp.id }, data: { isUsed: true } });
    await prisma.user.update({ where: { id: user.id }, data: { is_verified: true } });

    const accessToken = generateAccessToken(user.id, user.role, true);
    const refreshToken = generateRefreshToken(user.id, user.role, true);
    const expiresAt = getRefreshTokenExpiry();

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt,
      }
    });

    res.status(200).json({ 
      data: { 
        message: 'Email verified successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_verified: true,
          avatar: user.avatar
        },
        accessToken,
        refreshToken
      } 
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ error: { message: 'Internal server error', code: 'INTERNAL_ERROR' } });
  }
}
