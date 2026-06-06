# College Discovery Platform

Foundation for a college discovery and comparison platform built with Next.js App Router, Prisma, Auth.js, and shadcn/ui.

This repository currently contains infrastructure only. Feature pages, business APIs, persisted comparison tables, and the future Predictor Tool are intentionally not implemented.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Prisma
- Neon PostgreSQL
- Auth.js v5 / NextAuth
- Google OAuth
- Zod

## Prerequisites

- Node.js 18.18 or newer
- npm
- Neon PostgreSQL database
- Google OAuth credentials

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

3. Fill in `.env` with Neon and Google OAuth values.

4. Generate the Auth.js secret:

   ```bash
   npx auth secret
   ```

5. Generate the Prisma client:

   ```bash
   npm run prisma:generate
   ```

6. Run the initial migration:

   ```bash
   npm run prisma:migrate -- --name init
   ```

7. Seed the database:

   ```bash
   npm run db:seed
   ```

8. Start the development server:

   ```bash
   npm run dev
   ```

The app runs at `http://localhost:3000`.

## Database Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run db:seed
npm run db:reset
npm run db:studio
```

## Architecture Notes

- Google OAuth is the only configured authentication provider.
- Credentials auth, password storage, and password hashing are not included.
- Auth.js configuration lives in `src/auth.ts`.
- Prisma access is centralized through `src/lib/prisma.ts`.
- Comparison should remain URL-based, for example `/compare?ids=1,2,3`.
- No `CompareSet` or persisted comparison models are present.
- The Predictor Tool is future-only and should be added later as a separate feature module.
- Seed data is generated, realistic test data and is not an official college dataset.
