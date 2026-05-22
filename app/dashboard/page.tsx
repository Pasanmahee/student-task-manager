import { auth } from "@/auth";
import { SearchFilters } from "@/components/SearchFilters";
import { StatsCards } from "@/components/StatsCards";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { prisma } from "@/lib/prisma";
import { getTaskStats } from "@/lib/tasks";
import { TaskStatus } from "@prisma/client";
import { redirect } from "next/navigation";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = params.status ?? "";

  const where = {
    ownerId: session.user.id,
    ...(status ? { status: status as TaskStatus } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" as const } },
            { description: { contains: q, mode: "insensitive" as const } },
            { course: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [tasks, allTasks] = await Promise.all([
    prisma.task.findMany({ where, orderBy: [{ status: "asc" }, { dueDate: "asc" }, { createdAt: "desc" }] }),
    prisma.task.findMany({ where: { ownerId: session.user.id }, select: { status: true } }),
  ]);

  return (
    <div>
      <StatsCards stats={getTaskStats(allTasks)} />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <TaskForm />
        <section>
          <SearchFilters q={q} status={status} />
          <TaskList tasks={tasks} />
        </section>
      </div>
    </div>
  );
}
