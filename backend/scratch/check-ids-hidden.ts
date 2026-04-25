
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const courses = await prisma.course.findMany({ select: { id: true } });
  courses.forEach(c => {
    console.log(`'${c.id}' - length: ${c.id.length}`);
  });
}
main().finally(() => prisma.$disconnect());
