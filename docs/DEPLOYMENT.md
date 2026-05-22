# Deployment: Vercel + Supabase

## Supabase

1. Create a Supabase project.
2. Go to Project Settings → Database → Connection string.
3. Use a pooled/Supavisor connection for `DATABASE_URL`.
4. Use the direct connection for `DIRECT_URL`.

## Vercel

1. Push the project to GitHub.
2. Import the repo in Vercel.
3. Add environment variables:

```env
DATABASE_URL="...pooled Supabase URL..."
DIRECT_URL="...direct Supabase URL..."
AUTH_SECRET="long random secret"
AUTH_URL="https://your-domain.vercel.app"
NEXT_PUBLIC_APP_NAME="Student Task Manager"
```

4. Deploy.
5. Run production migrations:

```bash
npm run db:deploy
```

## Common mistakes

- Forgetting `AUTH_SECRET`.
- Using localhost for `AUTH_URL` in production.
- Using the wrong Supabase database password.
- Not using a pooler URL for serverless deployment.
- Forgetting to run migrations before testing the deployed app.
