# Fix Notes

This version fixes the local `npm run dev` error:

```txt
Module not found: Can't resolve '.prisma/client/default'
```

## What changed

1. Added `postinstall: prisma generate` so Prisma Client is generated after `npm install`.
2. Changed `dev` to run `prisma generate && next dev --turbo`.
3. Removed `middleware.ts`; the dashboard is already protected in `app/dashboard/layout.tsx` using `auth()` and `redirect()`. This avoids importing Prisma/Auth modules into Next.js request middleware/proxy during local startup.
4. Updated the lint script to `eslint .`, which is compatible with newer Next.js versions.

## Commands to run

```bash
cp .env.example .env
# fill DATABASE_URL, DIRECT_URL, AUTH_SECRET, AUTH_URL
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

If dependencies are already installed:

```bash
npm run db:generate
npm run dev
```

## Second fix: Prisma ORM 7 compatibility

The previous version still used the Prisma 6 schema pattern:

```prisma
url       = env("DATABASE_URL")
directUrl = env("DIRECT_URL")
```

Prisma 7 rejects those fields. This updated zip moves connection URLs to `prisma.config.ts` and uses `@prisma/adapter-pg` in both `lib/prisma.ts` and `prisma/seed.ts`.

Run a clean install after extracting this version:

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```
