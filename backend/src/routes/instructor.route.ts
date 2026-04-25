import { Router } from 'express';
import * as instructorController from '../controllers/instructor.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Public — no auth required
router.get('/:id', instructorController.getPublicInstructorProfile);

// Protected — instructor only
router.get('/stats', authenticate, instructorController.getInstructorStats);
router.get('/courses', authenticate, instructorController.getInstructorCourses);

export default router;
