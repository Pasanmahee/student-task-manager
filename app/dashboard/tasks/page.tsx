import Link from "next/link";
import { auth } from "@/auth";
import { SearchFilters } from "@/components/SearchFilters";
import { TaskList } from "@/components/TaskList";
import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@prisma/client";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";

export default async function AllTasksPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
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

  const tasks = await prisma.task.findMany({
    where,
    orderBy: [{ status: "asc" }, { dueDate: "asc" }, { createdAt: "desc" }],
  });

  return (
    <section>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">Task workspace</p>
          <h1 className="text-3xl font-black text-white">All tasks</h1>
          <p className="mt-1 text-slate-400">Search, filter, complete, start, or delete every task from one page.</p>
        </div>
        <Link href="/dashboard" className="btn-muted inline-flex items-center justify-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
      <SearchFilters q={q} status={status} />
      <TaskList tasks={tasks} />
    </section>
  );
}
