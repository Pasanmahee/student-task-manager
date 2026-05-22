# Live Demo Script: Student Task Manager

## Opening explanation

This app demonstrates a modern full stack architecture:

```txt
Browser UI → Next.js App Router → Auth.js → Server Actions/API Routes → Prisma → Supabase PostgreSQL → Vercel
```

## 10-minute classroom demo

1. Open the landing page and explain the stack.
2. Register a new student account.
3. Login and show the protected dashboard.
4. Create a new high-priority task with a due date.
5. Search for the task by title or course.
6. Mark the task as complete.
7. Open notifications and explain how the app creates system messages.
8. Open `prisma/schema.prisma` and explain User, Task, and Notification models.
9. Open `tests/validators.test.ts` and explain validation testing.
10. Explain how Vercel + Supabase deployment works.

## Questions to ask students

- Why should passwords be hashed before storing them?
- Why should search happen on the server for real applications?
- Why is TypeScript useful in a full stack project?
- What would change if this app had thousands of students?
- How could AI be added to generate a weekly study plan?

## Extension ideas

- Add task categories.
- Add team/classroom workspaces.
- Add email reminders.
- Add Supabase Storage for file attachments.
- Add role-based access control for student and lecturer accounts.
- Add AI study-plan generation.
