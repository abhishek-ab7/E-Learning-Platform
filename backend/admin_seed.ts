import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function run() {
  await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@test.com',
      password_hash: '$2a$12$mDoHVY2JFA8ElVsrmN0r9Ovg.MZ.nOegs2EEuypT/.P6S.ZzR8HJe',
      role: 'ADMIN',
      is_verified: true,
      is_active: true
    }
  });
}
run().finally(() => prisma.$disconnect());
