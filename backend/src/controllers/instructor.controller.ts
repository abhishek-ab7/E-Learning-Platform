import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';

// ─── GET /api/instructors/:id — Public profile ────────────────────────────────
// Returns instructor's public data: name, bio, avatar, courses, stats.
// No authentication required.

export async function getPublicInstructorProfile(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;

    const instructor = await prisma.user.findFirst({
      where: { id, role: 'INSTRUCTOR', is_active: true },
      select: {
        id: true,
        name: true,
        bio: true,
        avatar: true,
        expertise: true,
        created_at: true,
        courses_taught: {
          where: { is_published: true },
          orderBy: { rating: 'desc' },
          take: 6,
          include: {
            category: { select: { id: true, name: true, slug: true } },
          },
        },
        _count: {
          select: {
            courses_taught: { where: { is_published: true } },
          },
        },
      },
    });

    if (!instructor) {
      res.status(404).json({ error: { message: 'Instructor not found', code: 'INSTRUCTOR_NOT_FOUND' } });
      return;
    }

    // Aggregate stats
    const [totalStudents, avgRating] = await Promise.all([
      prisma.enrolment.count({ where: { course: { instructor_id: id } } }),
      prisma.course.aggregate({
        where: { instructor_id: id, is_published: true },
        _avg: { rating: true },
      }),
    ]);

    res.status(200).json({
      id: instructor.id,
      name: instructor.name,
      bio: instructor.bio,
      avatar: instructor.avatar,
      expertise: instructor.expertise,
      member_since: instructor.created_at,
      total_courses: instructor._count.courses_taught,
      total_students: totalStudents,
      average_rating: (avgRating._avg.rating ?? 0).toString(),
      courses: instructor.courses_taught.map((c) => ({
        id: c.id,
        title: c.title,
        cover_image: c.cover_image,
        price: c.price.toString(),
        is_free: c.is_free,
        rating: c.rating.toString(),
        enrolment_count: c.enrolment_count,
        duration_minutes: c.duration_minutes,
        level: c.level,
        category: c.category,
      })),
    });
  } catch (error) {
    next(error);
  }
}

export async function getInstructorStats(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: { message: 'Unauthorized', code: 'UNAUTHORIZED' } });
      return;
    }

    // Check if user is instructor
    const instructor = await prisma.user.findFirst({
      where: { id: userId, role: 'INSTRUCTOR' }
    });

    if (!instructor) {
      res.status(403).json({ error: { message: 'Forbidden', code: 'FORBIDDEN' } });
      return;
    }

    const courses = await prisma.course.findMany({
      where: { instructor_id: userId },
      include: {
        _count: { select: { enrolments: true } },
      }
    });

    const totalStudents = courses.reduce((acc, c) => acc + c._count.enrolments, 0);
    const activeCourses = courses.filter(c => c.is_published).length;
    const avgRating = courses.length > 0 
      ? courses.reduce((acc, c) => acc + Number(c.rating), 0) / courses.length 
      : 0;

    // Simplified revenue: enrolment_count * price
    const totalRevenue = courses.reduce((acc, c) => acc + (c.enrolment_count * Number(c.price)), 0);

    res.status(200).json({
      total_students: totalStudents,
      total_revenue: totalRevenue,
      average_rating: avgRating,
      active_courses: activeCourses,
    });
  } catch (error) {
    next(error);
  }
}

export async function getInstructorCourses(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: { message: 'Unauthorized', code: 'UNAUTHORIZED' } });
      return;
    }

    const courses = await prisma.course.findMany({
      where: { instructor_id: userId },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        instructor: { select: { id: true, name: true, avatar: true } },
      },
      orderBy: { created_at: 'desc' },
    });

    res.status(200).json(courses.map(c => ({
      ...c,
      price: c.price.toString(),
      rating: c.rating.toString(),
    })));
  } catch (error) {
    next(error);
  }
}
