import Link from "next/link";
import { auth } from "@/auth";
import { SearchFilters } from "@/components/SearchFilters";
import { TaskList } from "@/components/TaskList";
import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@prisma/client";
import { formatZodError, taskSearchSchema } from "@/lib/validators";
import { ArrowLeft, ListChecks } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AllTasksPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const params = await searchParams;
  const parsedSearch = taskSearchSchema.safeParse({ q: params.q ?? "", status: params.status ?? "" });
  const q = parsedSearch.success ? parsedSearch.data.q : "";
  const status = parsedSearch.success ? parsedSearch.data.status : "";
  const searchError = parsedSearch.success ? "" : formatZodError(parsedSearch.error);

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
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-indigo-700"><ListChecks className="h-4 w-4" aria-hidden="true" /> Task workspace</p>
          <h1 className="text-2xl font-semibold text-gray-950">All tasks</h1>
          <p className="mt-1 text-gray-600">Search, filter, complete, start, or delete every task from one page.</p>
        </div>
        <Link href="/dashboard" className="btn-muted inline-flex items-center justify-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
      <SearchFilters q={q} status={status} serverError={searchError} />
      <TaskList tasks={tasks} />
    </section>
  );
}
