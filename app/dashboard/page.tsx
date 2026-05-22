import Link from "next/link";
import { auth } from "@/auth";
import { StatsCards } from "@/components/StatsCards";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { prisma } from "@/lib/prisma";
import { getTaskStats } from "@/lib/tasks";
import { ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [latestTasks, allTasks] = await Promise.all([
    prisma.task.findMany({
      where: { ownerId: session.user.id },
      orderBy: [{ createdAt: "desc" }],
      take: 4,
    }),
    prisma.task.findMany({ where: { ownerId: session.user.id }, select: { status: true } }),
  ]);

  return (
    <div>
      <StatsCards stats={getTaskStats(allTasks)} />
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <TaskForm />
        <section>
          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">Dashboard preview</p>
              <h2 className="text-xl font-black text-white">Latest tasks</h2>
              <p className="mt-1 text-sm text-slate-400">Showing only the newest few tasks. Open All Tasks to search and manage the full list.</p>
            </div>
            <Link href="/dashboard/tasks" className="btn-primary inline-flex min-w-[150px] items-center justify-center gap-2 whitespace-nowrap">
              <span>View all tasks</span> <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
          <TaskList tasks={latestTasks} emptyMessage="No recent tasks yet. Add your first task from the form." />
        </section>
      </div>
    </div>
  );
}
