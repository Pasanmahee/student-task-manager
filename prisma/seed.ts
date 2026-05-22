import "dotenv/config";
import { PrismaClient, TaskPriority, TaskStatus } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Add it to .env before running db:seed.");
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("Student@123", 12);

  const demo = await prisma.user.upsert({
    where: { email: "demo@student.local" },
    update: {},
    create: {
      name: "Demo Student",
      email: "demo@student.local",
      passwordHash,
      notifications: {
        create: [
          {
            title: "Welcome to Student Task Manager",
            message: "Create tasks, filter your workload, and complete your study goals.",
            type: "SYSTEM",
          },
        ],
      },
    },
  });

  await prisma.task.deleteMany({ where: { ownerId: demo.id } });

  await prisma.task.createMany({
    data: [
      {
        ownerId: demo.id,
        title: "Complete React Components",
        description: "Build reusable UI components for the dashboard, task cards, and forms.",
        course: "JS",
        status: TaskStatus.DONE,
        priority: TaskPriority.HIGH,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      },
      {
        ownerId: demo.id,
        title: "Test Login and Register Flow",
        description: "Check whether new students can register, log in, and access the protected dashboard.",
        course: "Authentication",
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 30),
      },
      {
        ownerId: demo.id,
        title: "Deploy Project to Vercel",
        description: "Connect the GitHub repo, add environment variables, and deploy with Supabase PostgreSQL.",
        course: "Cloud Deployment",
        status: TaskStatus.TODO,
        priority: TaskPriority.HIGH,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 4),
      },
      {
        ownerId: demo.id,
        title: "Study Prisma Relations",
        description: "Learn how User, Task, and Notification models are connected using Prisma relations.",
        course: "Database Systems",
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
      },
      {
        ownerId: demo.id,
        title: "Prepare Database Diagram",
        description: "Draw a simple ER diagram showing users, tasks, and notifications.",
        course: "Database Systems",
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 6),
      },
      {
        ownerId: demo.id,
        title: "Add Search Feature Demo",
        description: "Demonstrate how students can filter tasks by keyword and status on the All Tasks page.",
        course: "Web Development",
        status: TaskStatus.DONE,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24),
      },
      {
        ownerId: demo.id,
        title: "Write README Documentation",
        description: "Add setup steps, tech stack, demo login, testing commands, and deployment notes.",
        course: "Professional Practice",
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 8),
      },
      {
        ownerId: demo.id,
        title: "Review Auth.js Session Handling",
        description: "Understand how server-side session protection works in the dashboard layout.",
        course: "Security",
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 9),
      },
    ],
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
