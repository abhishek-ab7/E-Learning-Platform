import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createAdmin() {
  const passwordHash = await bcrypt.hash('Admin@123', 12);
  try {
    const admin = await prisma.user.upsert({
      where: { email: 'admin@skillnest.edu' },
      update: { role: 'ADMIN' },
      create: {
        name: 'System Admin',
        email: 'admin@skillnest.edu',
        password_hash: passwordHash,
        role: 'ADMIN',
        is_verified: true,
        is_active: true,
      },
    });
    console.log('✅ Admin user created/updated:', admin.email);
  } catch (error) {
    console.error('❌ Failed to create admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
