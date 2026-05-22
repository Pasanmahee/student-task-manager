# Prisma 7 Fix

This project has been updated for Prisma ORM 7.

## What changed

Prisma 7 no longer allows `url` or `directUrl` inside `prisma/schema.prisma`. The schema now keeps only:

```prisma
datasource db {
  provider = "postgresql"
}
```

Database connection settings are now in `prisma.config.ts`.

The runtime Prisma Client also needs a driver adapter, so `lib/prisma.ts` now uses:

```ts
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });
```

## Supabase environment variables

Use these in `.env`:

```env
DATABASE_URL="postgresql://postgres.xxx:YOUR_PASSWORD@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres"
AUTH_SECRET="replace-with-random-secret"
AUTH_URL="http://localhost:3000"
```

For local dev, `DATABASE_URL` can also be the direct Supabase URL.

## Run again

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```
