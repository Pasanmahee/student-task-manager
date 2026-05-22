"use client";

import { deleteTask, updateTaskStatus } from "@/app/dashboard/actions";
import { formatDistanceToNow } from "date-fns";
import { AlertTriangle, BookOpen, CalendarClock, CheckCircle2, PlayCircle, Trash2 } from "lucide-react";

type TaskItem = {
  id: string;
  title: string;
  description: string | null;
  course: string | null;
  dueDate: Date | null;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH";
  createdAt: Date;
  updatedAt: Date;
  ownerId: string;
};

const TASK_STATUS = {
  TODO: "TODO",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
} as const;

const priorityStyles = {
  LOW: "border-emerald-200 bg-emerald-50 text-emerald-700",
  MEDIUM: "border-amber-200 bg-amber-50 text-amber-700",
  HIGH: "border-rose-200 bg-rose-50 text-rose-700",
};

const statusStyles = {
  TODO: "border-sky-200 bg-sky-50 text-sky-700",
  IN_PROGRESS: "border-indigo-200 bg-indigo-50 text-indigo-700",
  DONE: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

function confirmDelete(title: string) {
  return window.confirm(`Delete task "${title}"? This action cannot be undone.`);
}

export function TaskList({ tasks, emptyMessage = "No tasks found. Add a task or change your search." }: { tasks: TaskItem[]; emptyMessage?: string }) {
  if (tasks.length === 0) {
    return <div className="card border-blue-100 bg-blue-50 p-5 text-center text-blue-800">{emptyMessage}</div>;
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => {
        const due = task.dueDate ? new Date(task.dueDate) : null;
        const overdue = due && task.status !== TASK_STATUS.DONE && due < new Date();
        return (
          <article key={task.id} className="rounded-lg border border-blue-100 bg-white px-4 py-3 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                    {task.priority === "HIGH" && <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
                    {task.priority}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[task.status]}`}>{task.status.replace("_", " ")}</span>
                  {overdue && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Overdue
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold text-gray-950">{task.title}</h3>
                {task.description && <p className="mt-1.5 max-w-2xl text-sm text-gray-700">{task.description}</p>}
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-500">
                  {task.course && (
                    <span className="inline-flex items-center gap-1 text-indigo-700">
                      <BookOpen className="h-4 w-4" aria-hidden="true" /> Course: {task.course}
                    </span>
                  )}
                  {due && (
                    <span className={`inline-flex items-center gap-1 ${overdue ? "text-red-700" : "text-amber-700"}`}>
                      <CalendarClock className="h-4 w-4" aria-hidden="true" /> Due {formatDistanceToNow(due, { addSuffix: true })}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {task.status !== TASK_STATUS.DONE && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.DONE} />
                    <button type="submit" className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100">
                      <CheckCircle2 className="h-4 w-4" /> Complete
                    </button>
                  </form>
                )}
                {task.status === TASK_STATUS.TODO && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.IN_PROGRESS} />
                    <button type="submit" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100">
                      <PlayCircle className="h-4 w-4" /> Start
                    </button>
                  </form>
                )}
                <form action={deleteTask} onSubmit={(event) => {
                  if (!confirmDelete(task.title)) event.preventDefault();
                }}>
                  <input type="hidden" name="id" value={task.id} />
                  <button type="submit" className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100">
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </form>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
