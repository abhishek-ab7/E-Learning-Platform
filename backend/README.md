# SkillNest Backend API

## Project Description
SkillNest is a multi-role online learning platform. This repo contains the REST API backend built with Node.js, Express, TypeScript, and Prisma ORM.

## Tech Stack
- Runtime: Node.js 20+
- Framework: Express 4
- Language: TypeScript 5 (strict mode)
- ORM: Prisma 5 + PostgreSQL
- Hosting: Railway

## Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL (or use Railway Postgres)

### Setup
1. Clone the repo
2. Run: `npm install`
3. Copy `.env.example` to `.env` and fill in values
4. Run: `npx prisma generate`
5. Run: `npx prisma db push`
6. Run: `npm run dev`

### Environment Variables
- `PORT`: Server port (default 3001)
- `NODE_ENV`: development or production
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret key for access token signing
- `JWT_REFRESH_SECRET`: Secret key for refresh token signing
- `JWT_EXPIRES_IN`: Access token duration (e.g., 15m)
- `JWT_REFRESH_EXPIRES_IN`: Refresh token duration (e.g., 7d)
- `BCRYPT_SALT_ROUNDS`: Cost factor for password hashing
- `CLOUDINARY_*`: Cloudinary credentials for media storage
- `RAZORPAY_*`: Razorpay credentials for payments
- `SMTP_*`: Mail server credentials for OTP/notifications

## API Endpoints
- `GET /health` — health check, returns status + timestamp

## Deployment
- Platform: Railway
- Live URL: [PASTE RAILWAY URL HERE]
- Build Command: `npm install && npm run build && npx prisma generate`
- Start Command: `node dist/server.js`

## Available Scripts
- `npm run dev` — start dev server with hot reload
- `npm run build` — compile TypeScript to dist/
- `npm run start` — start production server
- `npm run db:migrate` — run Prisma migrations
- `npm run db:studio` — open Prisma Studio
