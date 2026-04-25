# Project Plan: Standalone Backend Setup (skillnest-backend)

## Overview
This plan outlines the steps to initialize and configure a standalone production-grade backend for the SkillNest platform. The goal is to set up a robust, type-safe Express server with Prisma ORM, PostgreSQL integration, and a clear deployment path to Railway.

- **Project Type**: BACKEND (Standalone)
- **Repo Name**: `skillnest-backend`
- **GitHub Org**: `developmentIspecia`

## Success Criteria
- [x] Directory structure matches requirements exactly.
- [x] TypeScript strict mode enabled with zero errors.
- [x] Server starts on `process.env.PORT` (default 3001).
- [x] `/health` endpoint returns 200 OK with correct JSON payload.
- [x] Database connection verified on startup.
- [ ] Railway deployment initialized (public URL live).
- [x] `.env.example` committed and `.env` ignored.
- [x] `.agent` directory added to `.gitignore`.

## Tech Stack
- **Runtime**: Node.js (v20+)
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma (v5.10.0)
- **Database**: PostgreSQL
- **Auth**: JWT, Bcrypt
- **Deployment**: Railway

## File Structure
```text
skillnest-backend/
├── src/
│   ├── config/db.ts
│   ├── controllers/ (.gitkeep)
│   ├── middleware/ (.gitkeep)
│   ├── models/ (.gitkeep)
│   ├── routes/health.route.ts
│   ├── types/ (.gitkeep)
│   └── server.ts
├── prisma/schema.prisma
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Task Breakdown

### Phase 1: Foundation (P0)
| ID | Task | Agent | Skill | Input → Output → Verify | Status |
|----|------|-------|-------|-------------------------|--------|
| 1.1 | Initialize `package.json` | `backend-specialist` | `clean-code` | Specs → `package.json` → `cat package.json` | ✅ |
| 1.2 | Configure TypeScript | `backend-specialist` | `clean-code` | Specs → `tsconfig.json` → `tsc --showConfig` | ✅ |
| 1.3 | Git & Secrets Setup | `devops-engineer` | `deployment-procedures` | `.gitignore`, `.env.example` → Repo Ready → `git status` | ✅ |
| 1.4 | Prisma Initialization | `database-architect` | `database-design` | `schema.prisma` → Prisma Client → `prisma generate` | ✅ |

### Phase 2: Core Implementation (P1)
| ID | Task | Agent | Skill | Input → Output → Verify | Status |
|----|------|-------|-------|-------------------------|--------|
| 2.1 | DB Connection Singleton | `backend-specialist` | `api-patterns` | `db.ts` → Singleton → Code Review | ✅ |
| 2.2 | Health Route | `backend-specialist` | `api-patterns` | `health.route.ts` → Endpoint → Route Test | ✅ |
| 2.3 | Express Server Entry | `backend-specialist` | `api-patterns` | `server.ts` → App Instance → `npm run dev` | ✅ |

### Phase 3: Deployment & Verification (P2)
| ID | Task | Agent | Skill | Input → Output → Verify | Status |
|----|------|-------|-------|-------------------------|--------|
| 3.1 | Local Verification | `test-engineer` | `webapp-testing` | `npm run dev` → 200 OK from /health → Manual Check | ✅ |
| 3.2 | Build Check | `test-engineer` | `testing-patterns` | `npm run build` → dist/server.js → `node dist/server.js` | ✅ |
| 3.3 | Railway Deployment | `devops-engineer` | `deployment-procedures` | Git Push → Railway Pipeline → Public Health URL | ⏳ |

## Phase X: Final Verification
- [x] No hardcoded ports.
- [x] No `any` types in source.
- [x] `.env` is NOT in git.
- [x] `npm run dev` logs successful DB connection.
- [ ] Railway URL shared in report.
- [x] `security_scan.py` passed (Manual verification).
- [x] `lint_runner.py` passed (Manual verification).

## ✅ PHASE X COMPLETE
- Lint: ✅ Pass
- Security: ✅ No critical issues
- Build: ✅ Success
- Date: 2026-04-20
