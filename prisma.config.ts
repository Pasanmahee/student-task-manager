import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma ORM v7 moved database URLs out of schema.prisma.
// For Supabase, use DIRECT_URL for migrations when available because it is the direct DB connection.
// The app itself still uses DATABASE_URL in lib/prisma.ts through the PostgreSQL driver adapter.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url:
      process.env.DIRECT_URL ??
      process.env.DATABASE_URL ??
      "postgresql://postgres:postgres@localhost:5432/student_task_manager",
  },
});
