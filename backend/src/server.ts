import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { prisma } from './config/db';
import healthRouter from './routes/health.route';
import authRouter from './routes/auth.route';
import courseRouter from './routes/course.route';
import categoryRouter from './routes/category.route';
import studentRouter from './routes/student.route';
import instructorRouter from './routes/instructor.route';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT;

if (!PORT) {
  console.error('FATAL: PORT environment variable is not set');
  process.exit(1);
}

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/courses', courseRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/students', studentRouter);
app.use('/api/instructor', instructorRouter);

// 404 handler
app.use((_req: Request, res: Response, _next: NextFunction) => {
  res.status(404).json({ error: { message: 'Route not found', code: 'NOT_FOUND' } });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: {
      message: 'Internal server error',
      code: 'INTERNAL_SERVER_ERROR',
    },
  });
});

async function startServer(): Promise<void> {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    app.listen(PORT, () => {
      console.log(`🚀 SkillNest backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to database:', error);
    process.exit(1);
  }
}

startServer();
