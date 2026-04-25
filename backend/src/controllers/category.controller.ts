import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';

// ─── GET /api/categories ─────────────────────────────────────────────────────
// Returns all categories with their course count (published only).
// Used for the filter dropdown on the course browse page.

export async function listCategories(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            courses: { where: { is_published: true } },
          },
        },
      },
    });

    res.status(200).json({
      data: categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        icon: c.icon,
        course_count: c._count.courses,
      })),
    });
  } catch (err) {
    next(err);
  }
}
