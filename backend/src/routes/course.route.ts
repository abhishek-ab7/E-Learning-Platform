import { Router } from 'express';
import { listCourses, searchCourses, getCourseById, getCourseReviews, createReview } from '../controllers/course.controller';
import { authenticate, optionalAuthenticate } from '../middleware/auth.middleware';

const router = Router();

// CRITICAL: /search MUST come before /:id — otherwise Express matches "search" as an ID
router.get('/search', searchCourses);

// Reviews: GET (public paginated) and POST (auth required — enrolled students only)
router.get('/:id/reviews', getCourseReviews);
router.post('/:id/reviews', authenticate, createReview);

// Optional auth on /:id — adds is_enrolled flag if token is present
router.get('/:id', optionalAuthenticate, getCourseById);

router.get('/', listCourses);

export default router;
