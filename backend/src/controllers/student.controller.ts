import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';

export async function getEnrolledCourses(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: { message: 'Unauthorized', code: 'UNAUTHORIZED' } });
      return;
    }

    const enrolments = await prisma.enrolment.findMany({
      where: { student_id: userId },
      include: {
        course: {
          include: {
            category: { select: { id: true, name: true, slug: true } },
            instructor: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
      orderBy: { enrolled_at: 'desc' },
    });

    res.status(200).json(enrolments.map(e => ({
      id: e.id,
      enrolled_at: e.enrolled_at,
      progress_percent: 0, // Placeholder until progress tracking is implemented
      course: {
        ...e.course,
        price: e.course.price.toString(),
        rating: e.course.rating.toString(),
      },
    })));
  } catch (error) {
    next(error);
  }
}
