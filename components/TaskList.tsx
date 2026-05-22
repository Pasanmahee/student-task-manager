"use client";

import { deleteTask, updateTaskStatus } from "@/app/dashboard/actions";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle2, Clock, Trash2 } from "lucide-react";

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
  LOW: "bg-emerald-400/15 text-emerald-200",
  MEDIUM: "bg-amber-400/15 text-amber-200",
  HIGH: "bg-red-400/15 text-red-200",
};

function confirmDelete(title: string) {
  return window.confirm(`Delete task "${title}"? This action cannot be undone.`);
}

export function TaskList({ tasks, emptyMessage = "No tasks found. Add a task or change your search." }: { tasks: TaskItem[]; emptyMessage?: string }) {
  if (tasks.length === 0) {
    return <div className="card p-5 text-center text-slate-300">{emptyMessage}</div>;
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => {
        const due = task.dueDate ? new Date(task.dueDate) : null;
        const overdue = due && task.status !== TASK_STATUS.DONE && due < new Date();
        return (
          <article key={task.id} className="card p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${priorityStyles[task.priority]}`}>{task.priority}</span>
                  <span className="rounded-full bg-slate-700/70 px-3 py-1 text-xs font-bold text-slate-200">{task.status.replace("_", " ")}</span>
                  {overdue && <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-200">Overdue</span>}
                </div>
                <h3 className="text-xl font-black text-white">{task.title}</h3>
                {task.description && <p className="mt-1.5 max-w-2xl text-sm text-slate-300">{task.description}</p>}
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-400">
                  {task.course && <span>Course: {task.course}</span>}
                  {due && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4" /> Due {formatDistanceToNow(due, { addSuffix: true })}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {task.status !== TASK_STATUS.DONE && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.DONE} />
                    <button type="submit" className="btn-muted inline-flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4" /> Complete
                    </button>
                  </form>
                )}
                {task.status === TASK_STATUS.TODO && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.IN_PROGRESS} />
                    <button type="submit" className="btn-muted text-sm">Start</button>
                  </form>
                )}
                <form action={deleteTask} onSubmit={(event) => {
                  if (!confirmDelete(task.title)) event.preventDefault();
                }}>
                  <input type="hidden" name="id" value={task.id} />
                  <button type="submit" className="btn-muted inline-flex items-center gap-2 text-sm text-red-200">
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
