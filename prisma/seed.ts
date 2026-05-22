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

  await prisma.task.createMany({
    data: [
      {
        ownerId: demo.id,
        title: "Prepare full stack presentation",
        description: "Create slides and a short live demo for the university session.",
        course: "Web Development",
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
      },
      {
        ownerId: demo.id,
        title: "Revise database normalization",
        description: "Review 1NF, 2NF, 3NF and real examples.",
        course: "Database Systems",
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
      },
      {
        ownerId: demo.id,
        title: "Submit lab reflection",
        description: "Write what was learned from the lab activity.",
        course: "Software Engineering",
        status: TaskStatus.DONE,
        priority: TaskPriority.LOW,
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
