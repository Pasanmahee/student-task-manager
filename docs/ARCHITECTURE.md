# Architecture

## Main layers

```txt
Frontend
- Next.js App Router pages
- React components
- Tailwind CSS

Authentication
- Auth.js / NextAuth credentials provider
- JWT session strategy
- Protected dashboard server layout

Backend
- Route handlers for registration and auth
- Server actions for task and notification mutations

Database
- Supabase PostgreSQL
- Prisma schema, migrations, and client

Testing
- Vitest for validators and helper logic
- Playwright starter for E2E browser testing

Deployment
- Vercel for Next.js
- Supabase for PostgreSQL
```

## Data models

- `User`: student account
- `Task`: title, description, course, priority, status, due date and due time stored as a single `DateTime`
- `Notification`: system and task-related messages

## Security choices

- Passwords are hashed with bcryptjs.
- Dashboard routes are protected in `app/dashboard/layout.tsx` with `auth()` and `redirect()`. No `middleware.ts` or `proxy.ts` file is required.
- All task queries are filtered by `ownerId`.
- Form input is validated with Zod.
- Database access is type-safe through Prisma.


## Route structure

- `/dashboard`: overview page with stats, task creation form, and latest four tasks.
- `/dashboard/tasks`: full task workspace with search, status filter, complete/start/delete actions.
- `/dashboard/notifications`: notification center.
