import { Router } from 'express';
import * as studentController from '../controllers/student.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/courses', authenticate, studentController.getEnrolledCourses);

export default router;
