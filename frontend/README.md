# SkillNest Frontend

## Project Description
SkillNest frontend built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Supports three user portals: Student, Instructor, and Admin.

## Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript 5 (strict mode)
- Styling: Tailwind CSS with custom SkillNest brand tokens
- Hosting: Vercel

## Design System: Luminescent Atelier
The frontend implements the **Luminescent Atelier** design language, characterized by:
- **Tonal Layering**: Usage of `surface-container` tokens for depth instead of hard borders.
- **Typography**: Sora (Headline) and Inter (Body) pairing.
- **Aesthetics**: Glassmorphism, ambient gradient blurs, and high-fidelity interactive components.
- **Tokens**: Managed via `tailwind.config.js` and CSS variables.

## Local Development

### Prerequisites
- Node.js 20+

### Setup
1. Clone the repo
2. Run: `npm install`
3. Copy `.env.example` to `.env.local` and fill in values
4. Run: `npm run dev`

### Environment Variables
- `NEXT_PUBLIC_API_URL`: Backend API base URL
- `NEXTAUTH_SECRET`: Secret for NextAuth session encryption
- `NEXTAUTH_URL`: Canonical URL of the frontend app

## Portal Routes
- Student Portal: `/dashboard`, `/courses`, `/learn`
- Instructor Portal: `/instructor/dashboard`, `/instructor/courses`
- Admin Portal: `/admin/dashboard`, `/admin/users`
- Auth: `/login`, `/register`, `/register/instructor`, `/verify-otp`

## Available Scripts
- `npm run dev` — start dev server on localhost:3000
- `npm run build` — production build
- `npm run type-check` — TypeScript type check (no emit)
- `npm run lint` — ESLint check
