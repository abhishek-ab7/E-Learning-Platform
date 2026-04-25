import { Router } from 'express';
import { register, login, getMe, refreshToken, logout, sendOtp, verifyOtp } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Public
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);

// Protected — requires valid JWT
router.get('/me', authenticate, getMe);

export default router;
