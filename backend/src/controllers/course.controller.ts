import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { prisma } from '../config/db';
import { parseCourseFilters } from '../lib/parseCourseFilters';
import { buildCourseOrderBy } from '../lib/buildOrderBy';

import { CourseListQuery, PaginatedResponse, CourseListItem } from '../types/course.types';

// ─── HELPER: build Prisma WHERE clause from parsed filters ────────────────────

function buildCourseWhere(
  filters: ReturnType<typeof parseCourseFilters>
): Prisma.CourseWhereInput {
  const where: Prisma.CourseWhereInput = {
    is_published: true,  // Public endpoints ONLY show published courses
  };

  if (filters.category_id)    where.category_id    = filters.category_id;
  if (filters.level)          where.level           = filters.level;
  if (filters.is_free !== undefined) where.is_free  = filters.is_free;

  if (filters.price_min !== undefined || filters.price_max !== undefined) {
    where.price = {};
    if (filters.price_min !== undefined) where.price.gte = new Prisma.Decimal(filters.price_min);
    if (filters.price_max !== undefined) where.price.lte = new Prisma.Decimal(filters.price_max);
  }

  if (filters.rating_min !== undefined) {
    where.rating = { gte: new Prisma.Decimal(filters.rating_min) };
  }

  if (filters.duration_min !== undefined || filters.duration_max !== undefined) {
    where.duration_minutes = {};
    if (filters.duration_min !== undefined) where.duration_minutes.gte = filters.duration_min;
    if (filters.duration_max !== undefined) where.duration_minutes.lte = filters.duration_max;
  }

  return where;
}

// ─── HELPER: shared include clause for course list queries ────────────────────

const COURSE_LIST_INCLUDE = {
  category: { select: { id: true, name: true, slug: true } },
  instructor: { select: { id: true, name: true, avatar: true } },
} satisfies Prisma.CourseInclude;

// ─── GET /api/courses ─────────────────────────────────────────────────────────

export async function listCourses(
  req: Request<object, object, object, CourseListQuery>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const filters = parseCourseFilters(req.query);
    const where = buildCourseWhere(filters);
    const orderBy = buildCourseOrderBy(filters.sort);

    const skip = (filters.page - 1) * filters.limit;

    // Run count and data queries in parallel
    const [total, courses] = await Promise.all([
      prisma.course.count({ where }),
      prisma.course.findMany({
        where,
        orderBy,
        skip,
        take: filters.limit,
        include: COURSE_LIST_INCLUDE,
      }),
    ]);

    const total_pages = Math.ceil(total / filters.limit);

    const response: PaginatedResponse<CourseListItem> = {
      data: courses.map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        cover_image: c.cover_image,
        price: c.price.toString(),
        is_free: c.is_free,
        rating: c.rating.toString(),
        enrolment_count: c.enrolment_count,
        duration_minutes: c.duration_minutes,
        level: c.level,
        language: c.language,
        created_at: c.created_at,
        category: c.category,
        instructor: c.instructor,
      })),
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        total_pages,
        has_next: filters.page < total_pages,
        has_prev: filters.page > 1,
      },
    };

    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

// ─── GET /api/courses/search?q= ───────────────────────────────────────────────
// Full-text search across course title, description, and instructor name.

export async function searchCourses(
  req: Request<object, object, object, { q?: string; page?: string; limit?: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const q = req.query.q?.trim();
    const page  = Math.max(1, parseInt(req.query.page  ?? '1',  10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit ?? '12', 10) || 12));

    if (!q || q.length < 2) {
      res.status(400).json({ error: { message: 'Search query must be at least 2 characters', code: 'QUERY_TOO_SHORT' } });
      return;
    }

    const where: Prisma.CourseWhereInput = {
      is_published: true,
      OR: [
        { title:       { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        {
          instructor: {
            name: { contains: q, mode: 'insensitive' },
          },
        },
      ],
    };

    const skip = (page - 1) * limit;

    const [total, courses] = await Promise.all([
      prisma.course.count({ where }),
      prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { rating: 'desc' },
        include: COURSE_LIST_INCLUDE,
      }),
    ]);

    const total_pages = Math.ceil(total / limit);

    res.status(200).json({
      query: q,
      data: courses.map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        cover_image: c.cover_image,
        price: c.price.toString(),
        is_free: c.is_free,
        rating: c.rating.toString(),
        enrolment_count: c.enrolment_count,
        duration_minutes: c.duration_minutes,
        level: c.level,
        language: c.language,
        created_at: c.created_at,
        category: c.category,
        instructor: c.instructor,
      })),
      pagination: {
        page,
        limit,
        total,
        total_pages,
        has_next: page < total_pages,
        has_prev: page > 1,
      },
    });
  } catch (err) {
    next(err);
  }
}

// ─── GET /api/courses/:id ─────────────────────────────────────────────────────
// Returns full course detail: modules + lessons (video_url hidden unless enrolled).
// Optional: if authenticated, adds is_enrolled flag.

export async function getCourseById(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        instructor: {
          select: {
            id: true,
            name: true,
            bio: true,
            avatar: true,
            _count: {
              select: {
                courses_taught: { where: { is_published: true } },
                enrolments: true,
              },
            },
          },
        },
        modules: {
          orderBy: { display_order: 'asc' },
          include: {
            lessons: {
              orderBy: { display_order: 'asc' },
              select: {
                id: true,
                title: true,
                duration_minutes: true,
                display_order: true,
                is_free_preview: true,
                // video_url NOT selected here — will be added conditionally below
              },
            },
          },
        },
        tags: {
          include: { tag: { select: { id: true, name: true } } },
        },
        _count: {
          select: { reviews: true },
        },
      },
    });

    if (!course) {
      res.status(404).json({ error: { message: 'Course not found', code: 'COURSE_NOT_FOUND' } });
      return;
    }

    if (!course.is_published) {
      res.status(404).json({ error: { message: 'Course not found', code: 'COURSE_NOT_FOUND' } });
      return;
    }

    // Check if the requesting user is enrolled (optional auth)
    let is_enrolled = false;
    const userId = req.user?.userId;

    if (userId) {
      const enrolment = await prisma.enrolment.findUnique({
        where: { student_id_course_id: { student_id: userId, course_id: id } },
        select: { id: true },
      });
      is_enrolled = !!enrolment;
    }

    // If enrolled, fetch video_urls for lessons
    let lessonVideoUrls: Record<string, string | null> = {};
    if (is_enrolled) {
      const lessons = await prisma.lesson.findMany({
        where: { module: { course_id: id } },
        select: { id: true, video_url: true },
      });
      lessonVideoUrls = Object.fromEntries(lessons.map((l) => [l.id, l.video_url]));
    }

    // Calculate instructor avg rating across all their courses
    const instructorAvgRating = await prisma.course.aggregate({
      where: { instructor_id: course.instructor_id, is_published: true },
      _avg: { rating: true },
    });

    // Build instructor total students count (distinct enrolments across all their courses)
    const instructorTotalStudents = await prisma.enrolment.count({
      where: { course: { instructor_id: course.instructor_id } },
    });

    res.status(200).json({
      id: course.id,
      title: course.title,
      description: course.description,
      cover_image: course.cover_image,
      price: course.price.toString(),
      is_free: course.is_free,
      is_published: course.is_published,
      rating: course.rating.toString(),
      enrolment_count: course.enrolment_count,
      duration_minutes: course.duration_minutes,
      level: course.level,
      language: course.language,
      created_at: course.created_at,
      category: course.category,
      instructor: {
        id: course.instructor.id,
        name: course.instructor.name,
        bio: course.instructor.bio,
        avatar: course.instructor.avatar,
        total_courses: course.instructor._count.courses_taught,
        total_students: instructorTotalStudents,
        average_rating: (instructorAvgRating._avg.rating ?? 0).toString(),
      },
      modules: course.modules.map((m) => ({
        id: m.id,
        title: m.title,
        display_order: m.display_order,
        lessons: m.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          duration_minutes: l.duration_minutes,
          display_order: l.display_order,
          is_free_preview: l.is_free_preview,
          // Only include video_url if the student is enrolled OR it's a free preview
          video_url: is_enrolled
            ? (lessonVideoUrls[l.id] ?? null)
            : l.is_free_preview
              ? (lessonVideoUrls[l.id] ?? null)
              : null,
        })),
      })),
      tags: course.tags.map((t) => t.tag.name),
      review_count: course._count.reviews,
      is_enrolled,
    });
  } catch (err) {
    next(err);
  }
}

// ─── GET /api/courses/:id/reviews ─────────────────────────────────────────────
// Paginated reviews for a course. Publicly accessible.

export async function getCourseReviews(
  req: Request<{ id: string }, object, object, { page?: string; limit?: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const page  = Math.max(1, parseInt(req.query.page  ?? '1',  10) || 1);
    const limit = Math.min(20, Math.max(1, parseInt(req.query.limit ?? '10', 10) || 10));

    // Confirm course exists and is published
    const course = await prisma.course.findFirst({
      where: { id, is_published: true },
      select: { id: true, rating: true, _count: { select: { reviews: true } } },
    });

    if (!course) {
      res.status(404).json({ error: { message: 'Course not found', code: 'COURSE_NOT_FOUND' } });
      return;
    }

    const skip = (page - 1) * limit;
    const total = course._count.reviews;

    const reviews = await prisma.review.findMany({
      where: { course_id: id },
      skip,
      take: limit,
      orderBy: { created_at: 'desc' },
      include: {
        student: { select: { id: true, name: true, avatar: true } },
      },
    });

    res.status(200).json({
      course_id: id,
      average_rating: course.rating.toString(),
      data: reviews.map((r) => ({
        id: r.id,
        rating: r.rating,
        review_text: r.review_text,
        created_at: r.created_at,
        student: r.student,
      })),
      pagination: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
        has_next: page < Math.ceil(total / limit),
        has_prev: page > 1,
      },
    });
  } catch (err) {
    next(err);
  }
}

// ─── POST /api/courses/:id/reviews ───────────────────────────────────────────
// Submit a review for an enrolled course. Recalculates the cached course rating.
// Requires: authentication (STUDENT role). One review per student per course.

export async function createReview(
  req: Request<{ id: string }, object, { rating?: unknown; review_text?: unknown }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id: courseId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: { message: 'Authentication required', code: 'UNAUTHORIZED' } });
      return;
    }

    // Validate body
    const rating = Number(req.body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      res.status(400).json({ error: { message: 'Rating must be an integer between 1 and 5', code: 'INVALID_RATING' } });
      return;
    }

    const review_text = typeof req.body.review_text === 'string'
      ? req.body.review_text.trim() || null
      : null;

    // Confirm course exists and is published
    const course = await prisma.course.findFirst({
      where: { id: courseId, is_published: true },
      select: { id: true },
    });

    if (!course) {
      res.status(404).json({ error: { message: 'Course not found', code: 'COURSE_NOT_FOUND' } });
      return;
    }

    // Verify the student is enrolled
    const enrolment = await prisma.enrolment.findUnique({
      where: { student_id_course_id: { student_id: userId, course_id: courseId } },
      select: { id: true },
    });

    if (!enrolment) {
      res.status(403).json({ error: { message: 'You must be enrolled to review this course', code: 'NOT_ENROLLED' } });
      return;
    }

    // Create review — unique constraint (course_id, student_id) enforces one-per-student
    let review;
    try {
      review = await prisma.review.create({
        data: {
          course_id: courseId,
          student_id: userId,
          rating,
          review_text,
        },
        include: {
          student: { select: { id: true, name: true, avatar: true } },
        },
      });
    } catch (err: unknown) {
      // Prisma unique constraint violation code
      if ((err as { code?: string }).code === 'P2002') {
        res.status(409).json({ error: { message: 'You have already reviewed this course', code: 'ALREADY_REVIEWED' } });
        return;
      }
      throw err;
    }

    // ─── Rating Cache Recalculation ──────────────────────────────────────────
    // Recompute average from all reviews and persist to the denormalized column.
    const agg = await prisma.review.aggregate({
      where: { course_id: courseId },
      _avg: { rating: true },
    });

    const newAvg = agg._avg.rating ?? 0;

    await prisma.course.update({
      where: { id: courseId },
      data: { rating: new Prisma.Decimal(newAvg) },
    });

    res.status(201).json({
      id: review.id,
      rating: review.rating,
      review_text: review.review_text,
      created_at: review.created_at,
      course_id: courseId,
      new_course_rating: newAvg.toString(),
      student: review.student,
    });
  } catch (err) {
    next(err);
  }
}
