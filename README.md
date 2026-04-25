# 🎓 SkillNest — Refined Intelligence Learning Platform

SkillNest is a production-grade, full-stack online learning platform built with a focus on premium user experience, robust architecture, and the **Luminescent Atelier** design system.

## 📊 Current Project Status (Week 1 Completion)
The project has reached a stable production-ready state for its core foundation.
- **Branch Synchronization**: The `main` and `develop` branches are fully synchronized and verified.
- **Deployment Ready**: Configured for seamless deployment on **Vercel** (Frontend) and **Railway** (Backend).
- **Stability Fixes**: Resolved critical issues related to authentication race conditions, hydration mismatches, and role-based routing.
- **Audit Success**: Completed a full-stack connection audit ensuring robust API contracts and database integrity.

## 🎨 Design Philosophy: Luminescent Atelier
The platform utilizes a custom "Refined Intelligence" design system that prioritizes:
- **Tonal Layering**: Depth achieved through `surface-container` tokens rather than legacy borders.
- **Editorial Typography**: A sophisticated pairing of **Sora** (Headlines) and **Inter** (Body).
- **Ambient Lighting**: Subtle primary-tinted glows and glassmorphic overlays (`backdrop-blur`).
- **Interaction Excellence**: Micro-animations and smooth layout transitions (e.g., dynamic height accordions).

## 🚀 Technology Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS (Custom Design Tokens)
- **State Management**: TanStack Query (React Query) & Zustand
- **Icons**: Lucide React
- **Typography**: Sora & Inter (Google Fonts)

### Backend
- **Runtime**: Node.js + Express
- **Language**: TypeScript (Strict Mode)
- **ORM**: Prisma
- **Database**: PostgreSQL (Railway Hosted)
- **Authentication**: JWT-based (Access/Refresh Tokens) with Multi-role OTP Verification

## 📂 Project Structure
```text
.
├── frontend/             # Next.js 16 Web Application
│   ├── app/              # App Router Pages & Routes
│   ├── components/       # Design System & Feature Components
│   ├── hooks/            # Custom React Hooks (Data Fetching, Auth)
│   └── store/            # Global State Management (Zustand)
├── backend/              # Node.js Express API
│   ├── src/              # Source code (Controllers, Routes, Middlewares)
│   └── prisma/           # Database Schema & Seed Scripts
└── docs/                 # Implementation Plans, Audit Reports & Testing Guides
```

## ✨ Key Features Implemented
- **Secure Authentication**: Multi-role login (Student, Instructor, Admin) with automated OTP verification and secure session persistence.
- **Role-Based Routing**: Intelligent middleware handling redirection and access control across different user personas.
- **Premium Course Discovery**: Paginated browsing with multi-parameter filtering (Category, Rating, Price, Level).
- **High-Fidelity Course Detail**: Immersive curriculum browsing, instructor profiles, and paginated student reviews.
- **Admin Monitoring Hub**: Comprehensive dashboard for platform statistics and management.
- **Cloudflare Integration**: Optimized for local development and preview environments via secure tunnels.

## 🛠️ Development Workflow (Gitflow)

We follow a Gitflow-inspired branching model to ensure stability:
- **`main`**: Production-ready code (Synced with `develop`).
- **`develop`**: The primary integration branch for new features.
- **`daily`**: Frequent updates and WIP features.
- **`feature/*`**: Individual features branched from `develop`.

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL (or Railway account)

### Installation
1. Clone the repository.
2. Install dependencies for both halves:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Set up environment variables (`.env`) in both directories following the provided `.env.example` files.
4. Initialize the database:
   ```bash
   cd backend
   npx prisma generate
   npx prisma migrate dev
   npm run seed
   ```
5. Run the development servers:
   ```bash
   # In separate terminals
   cd backend && npm run dev
   cd frontend && npm run dev
   ```

## 📚 Documentation & Guides
Detailed technical documentation can be found in the `docs/` folder:
- [API Testing Guide](./docs/API-TESTING-GUIDE.md)
- [Task Testing Guide](./docs/TASK-TESTING-GUIDE.md)

---
*Built with ❤️ for the next generation of online education.*
# E-Learning-Platform
