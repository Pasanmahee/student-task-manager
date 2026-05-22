# Student Task Manager

> **Prisma 7 note:** this project uses the Prisma ORM 7 configuration style. Database URLs are in `prisma.config.ts`, not inside `prisma/schema.prisma`, and runtime queries use `@prisma/adapter-pg`.


A presentation-ready live demo project for teaching **modern full stack development** to university students.

## Stack

- **Next.js App Router + TypeScript**
- **Tailwind CSS**
- **Supabase PostgreSQL**
- **Prisma ORM**
- **Auth.js / NextAuth credentials login**
- **Vercel deployment**
- **Vitest unit tests + Playwright E2E starter**

## Features

- Register and login pages
- Protected dashboard
- Dashboard preview showing only the latest few tasks
- Separate **All Tasks** page for the full task list
- Task CRUD
- Search tasks by title, description, course, and status
- Separate date picker and time picker for due dates
- Priority, due dates, completion status
- Notification center for task reminders and system messages
- Browser notification permission helper
- Responsive UI for classroom demo
- Seed data
- Validation with Zod
- Tests
- Deployment guide for Vercel + Supabase

## 1. Install

```bash
npm install
```

## 2. Environment setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill these values:

```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
AUTH_SECRET="generate-a-long-random-secret"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Student Task Manager"
```

For Supabase + Prisma, use the **pooler/Supavisor URL** for `DATABASE_URL` and the direct database URL for `DIRECT_URL`.

## 3. Setup database

`npm install` runs `prisma generate` automatically through the `postinstall` script. If you already installed dependencies before adding your `.env`, run it manually once.

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

Seed login:

```txt
Email: demo@student.local
Password: Student@123
```

## 4. Run locally

```bash
npm run dev
```

If you see `Module not found: Can't resolve .prisma/client/default`, run:

```bash
npm run db:generate
```

This means Prisma Client has not been generated inside `node_modules` yet.

Open: `http://localhost:3000`

## 5. Run tests

```bash
npm run test
npm run typecheck
```

Optional E2E:

```bash
npx playwright install
npm run test:e2e
```

## 6. Deploy to Vercel + Supabase

1. Create a Supabase project.
2. Copy the database connection strings.
3. Create a Vercel project from this GitHub repository.
4. Add environment variables in Vercel:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `AUTH_SECRET`
   - `AUTH_URL=https://your-vercel-domain.vercel.app`
   - `NEXT_PUBLIC_APP_NAME=Student Task Manager`
5. Set Vercel build command:

```bash
npm run build
```

6. Run production migrations before/inside deployment:

```bash
npm run db:deploy
```

## Teaching flow

1. Show architecture: browser → Next.js UI → API/server actions → Prisma → Supabase PostgreSQL.
2. Register a user.
3. Create tasks with different priorities, due dates, and due times.
4. Explain why the dashboard shows only the latest few tasks.
5. Open **All Tasks** and search/filter the full list.
6. Mark tasks complete.
7. Open notifications.
8. Show database models in `prisma/schema.prisma`.
9. Show tests and explain why testing matters.
10. Explain Vercel deployment and Supabase connection pooling.

## Credibility notes

This demo follows official Next.js App Router conventions, Prisma’s Next.js/PostgreSQL workflow, and Supabase’s recommendation to use connection pooling/Supavisor for serverless database connections. The dashboard is protected inside the server layout instead of `middleware.ts` because Next.js 16 renamed middleware to Proxy, and importing Prisma/Auth logic into request-level proxy code can cause runtime and client-generation issues during local demos.

## Important Auth.js note for Next.js 16

This demo uses the Auth.js v5 App Router API, so `next-auth` is pinned to `5.0.0-beta.31`. Do not replace it with `next-auth: latest`, because the stable latest tag can install NextAuth v4, where `handlers` is not exported from `NextAuth()`.

If you see `Cannot destructure property 'GET' of handlers as it is undefined`, run:

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

Next.js 16 deprecates `middleware.ts` in favor of `proxy.ts`. This app intentionally protects dashboard routes inside `app/dashboard/layout.tsx`, so no middleware/proxy file is needed.

## Next.js 16 clean-start note

If you previously extracted an older version of this project into the same folder, delete old Edge files before running:

```bash
rm -f middleware.ts proxy.ts src/middleware.ts src/proxy.ts
rm -rf .next
npm run dev
```

This final version protects `/dashboard` in `app/dashboard/layout.tsx`, so no middleware/proxy file is required.


## Latest update

This version adds a separate due time picker, moves the complete searchable task list to `/dashboard/tasks`, keeps only the newest four tasks on the main dashboard, fixes the search icon alignment/overflow issue, and expands the seed data with classroom-friendly sample tasks.


## Latest UI fix

- Fixed native time picker text/icon overlap.
- Date and time icons are now shown in field labels, not inside the input field.
- Time remains a real native `input type="time"` control with 5-minute steps.

## Validation and safety update

This version includes inline task-form validation, search validation, login/register checks, server-side action validation, and a browser confirmation before deleting a task. See `VALIDATIONS_DELETE_CONFIRM_FIX.md` for details.
