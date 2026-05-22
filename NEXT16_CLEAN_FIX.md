# Next.js 16 clean fix

This version removes all root-level `middleware.ts` and `proxy.ts` files.

Why:
- Next.js 16 deprecates the old `middleware.ts` convention in favour of `proxy.ts`.
- This project does not need either file, because `/dashboard` is protected inside `app/dashboard/layout.tsx` using server-side Auth.js.
- Running Auth.js/Prisma through Edge proxy/middleware can trigger runtime errors such as `node:util/types` not being available in the Edge runtime.

Also fixed:
- Added `data-scroll-behavior="smooth"` to `<html>` in `app/layout.tsx`.
- Updated `tsconfig.json` with `.next/dev/types/**/*.ts` and `jsx: "react-jsx"` so Next.js does not rewrite it on startup.

If you are applying this manually to an older extracted folder, delete these files if they exist:

```bash
rm -f middleware.ts proxy.ts src/middleware.ts src/proxy.ts
rm -rf .next
```

Then run:

```bash
npm run dev
```
