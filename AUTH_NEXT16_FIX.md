# Auth.js / Next.js 16 fix

## What was wrong

The project used the Auth.js v5 App Router export pattern:

```ts
export const { handlers, auth, signIn, signOut } = NextAuth(...)
```

But `package.json` used `next-auth: latest`. At the moment, the stable `latest` tag can install NextAuth v4, where `NextAuth()` does **not** return `{ handlers, auth, signIn, signOut }`. That makes `handlers` undefined and causes:

```txt
Cannot destructure property 'GET' of handlers as it is undefined
```

## Fix applied

`package.json` now pins Auth.js/NextAuth v5 beta:

```json
"next-auth": "5.0.0-beta.31"
```

`.npmrc` includes:

```txt
legacy-peer-deps=true
```

This avoids peer dependency friction when pairing Auth.js v5 beta with Next.js 16.

## Middleware warning

Next.js 16 deprecated the `middleware.ts` file convention and renamed it to `proxy.ts`.
This project does not need request-level proxy protection because `/dashboard` is protected in `app/dashboard/layout.tsx` using `auth()` and `redirect()`.

Therefore, `middleware.ts` and unnecessary `proxy.ts` files should be removed.

## Clean install command

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```
