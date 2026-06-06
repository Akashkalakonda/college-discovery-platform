# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This is the **infrastructure-only foundation** for a college discovery and comparison platform. Feature pages, business APIs, persisted comparison tables, and the future Predictor Tool are intentionally not implemented yet — `src/app/page.tsx` is a placeholder. Don't be surprised that most of the app is scaffolding rather than features.

## Commands

```bash
npm run dev              # start dev server (http://localhost:3000)
npm run build            # prisma generate && next build
npm run lint             # eslint .
npm run format           # prettier --write .
npm run format:check     # prettier --check .

npm run prisma:generate  # regenerate Prisma client (run after editing schema.prisma)
npm run prisma:migrate   # prisma migrate dev (create/apply a dev migration)
npm run prisma:deploy    # prisma migrate deploy (apply pending migrations, no prompts)
npm run db:seed          # prisma db seed -> runs prisma/seed.ts
npm run db:reset         # prisma migrate reset (drops & reseeds)
npm run db:studio        # open Prisma Studio
```

There is no test runner configured (no Jest/Vitest, no `*.test.*` files). Don't assume one exists.

Setup requires a `.env` (see `.env.example`) with a Neon Postgres connection (`DATABASE_URL` + pooled `DIRECT_URL`), an `AUTH_SECRET` (`npx auth secret`), and Google OAuth credentials — all validated eagerly through `src/config/env.ts` (Zod schema; throws at import time if anything is missing).

## Architecture

**Stack**: Next.js 15 App Router (React 19, TypeScript), Tailwind CSS v4, shadcn/ui (`base-nova` style, see `components.json`), Prisma 6 against Neon Postgres, Auth.js v5 (`next-auth@beta`) with database sessions, Zod for validation.

**Auth**: Google OAuth is the _only_ configured provider — there is no credentials/password flow, and none should be added casually (no password hashing infra exists). Config lives in `src/auth.ts` (exports `handlers`, `auth`, `signIn`, `signOut` from `NextAuth(...)` with `PrismaAdapter` and `session.strategy = "database"`). The catch-all route at `src/app/api/auth/[...nextauth]/route.ts` just re-exports `handlers.GET`/`handlers.POST`.

**Database / Prisma**: `src/lib/prisma.ts` is the canonical singleton client (guards against multiple instances in dev via `globalThis`). `src/server/db/prisma.ts` is a thin re-export of the same singleton — both exist, prefer importing from `@/lib/prisma`. The schema (`prisma/schema.prisma`) has two halves:

- **Auth.js models** (`User`, `Account`, `Session`, `VerificationToken`) — standard Auth.js/Prisma adapter shape, database-session strategy.
- **Domain models** (`College`, `Course`, `Review`, `SavedCollege`) — `College` is the hub, with `slug`-based lookups (indexed), `Course`/`Review` cascade-delete from their parent college, and `SavedCollege` is a join table on `(userId, collegeId)`.

Seed data lives in `prisma/seed-data/colleges.ts` (typed via `CollegeSeed`) and is applied through `prisma/seed.ts` via idempotent `upsert` on `slug` (replacing nested `courses`/`reviews` each run). It is realistic placeholder data, **not** an official college dataset — don't treat it as authoritative.

**Comparison feature** (not yet built): per the README, comparison must stay **URL-based** (e.g. `/compare?ids=1,2,3`) — there is intentionally no `CompareSet` model or persisted comparison state. Don't add one.

**Predictor Tool** (not yet built): planned as a _separate future feature module_ — don't fold it into existing structures preemptively.

**UI components**: shadcn/ui primitives live in `src/components/ui/` (generated via the shadcn CLI per `components.json` — regenerate/add via that tool rather than hand-rolling duplicates). `src/lib/utils.ts` exports the standard `cn()` class-merge helper. Global styles/theme tokens (oklch palette, radii, sidebar/chart colors) are in `src/app/globals.css`, layered through Tailwind v4 `@theme inline`.

**Path alias**: `@/*` maps to `src/*` (see `tsconfig.json` and `components.json` aliases).

**Formatting**: Prettier is configured with no semicolons, double quotes, and `prettier-plugin-tailwindcss` (auto-sorts Tailwind classes) — run `npm run format` rather than hand-formatting to match.
