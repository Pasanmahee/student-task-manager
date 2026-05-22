"use client";

import { deleteTask, updateTask, updateTaskStatus, type TaskFormState } from "@/app/dashboard/actions";
import { formatDistanceToNow } from "date-fns";
import {
  AlertTriangle,
  AlignLeft,
  BookOpen,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flag,
  Loader2,
  Pencil,
  PlayCircle,
  Save,
  Trash2,
  Type,
  XCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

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

const TASK_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;
const TASK_STATUSES = ["TODO", "IN_PROGRESS", "DONE"] as const;

const initialEditState: TaskFormState = {
  ok: false,
  message: "",
  errors: {},
  values: {},
};

const timeOptions = Array.from({ length: 96 }, (_, index) => {
  const totalMinutes = index * 15;
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const value = `${String(hours24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;
  const label = `${hours12}:${String(minutes).padStart(2, "0")} ${period}`;
  return { value, label };
});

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

function toDateValue(date: Date | null) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}-${String(parsed.getDate()).padStart(2, "0")}`;
}

function toTimeValue(date: Date | null) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return `${String(parsed.getHours()).padStart(2, "0")}:${String(parsed.getMinutes()).padStart(2, "0")}`;
}

function FieldLabel({ children, icon }: { children: ReactNode; icon: ReactNode }) {
  return (
    <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-blue-800">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-blue-700">{icon}</span>
      {children}
    </span>
  );
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="mt-1.5 text-xs font-semibold text-red-700">{messages[0]}</p>;
}

function fieldClass(messages?: string[]) {
  return messages?.length ? "input input-error" : "input";
}

function ActionButton({ children, pendingText, className }: { children: ReactNode; pendingText: string; className: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${className} cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {pending ? pendingText : children}
    </button>
  );
}

type DeleteModalTask = Pick<TaskItem, "id" | "title" | "course" | "status" | "priority">;

function DeleteTaskModal({ task, onClose }: { task: DeleteModalTask | null; onClose: () => void }) {
  useEffect(() => {
    if (!task) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, task]);

  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6" role="dialog" aria-modal="true" aria-labelledby="delete-task-title">
      <button
        type="button"
        aria-label="Close delete confirmation"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-slate-950/45"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-rose-100 bg-white p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-700">
            <Trash2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">Delete task</p>
            <h3 id="delete-task-title" className="mt-1 text-lg font-semibold text-gray-950">
              Delete “{task.title}”?
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              This task will be permanently removed from your list. This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50 p-3">
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${priorityStyles[task.priority]}`}>{task.priority}</span>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[task.status]}`}>{task.status.replace("_", " ")}</span>
          </div>
          {task.course && <p className="mt-2 text-sm text-gray-600">Course: <span className="font-medium text-gray-900">{task.course}</span></p>}
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <XCircle className="h-4 w-4" aria-hidden="true" />
            Cancel
          </button>
          <form action={deleteTask}>
            <input type="hidden" name="id" value={task.id} />
            <ActionButton pendingText="Deleting..." className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-600 bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 sm:w-auto">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete task
            </ActionButton>
          </form>
        </div>
      </div>
    </div>
  );
}

function EditTaskForm({ task, onCancel, onSaved }: { task: TaskItem; onCancel: () => void; onSaved: () => void }) {
  const [state, formAction, isPending] = useActionState(updateTask, initialEditState);

  useEffect(() => {
    if (state.ok) onSaved();
  }, [onSaved, state.ok]);

  return (
    <form action={formAction} className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4" noValidate>
      <input type="hidden" name="id" value={task.id} />
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Selected task
          </p>
          <h4 className="text-base font-semibold text-blue-950">Edit task details</h4>
        </div>
        <button type="button" onClick={onCancel} className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
          <XCircle className="h-4 w-4" aria-hidden="true" /> Cancel
        </button>
      </div>

      {state.message && (
        <p className={`mb-3 rounded-lg p-3 text-sm font-medium ${state.ok ? "border border-emerald-200 bg-emerald-50 text-emerald-700" : "border border-red-200 bg-red-50 text-red-700"}`}>
          {state.message}
        </p>
      )}

      <div className="task-form-grid">
        <label className="field-block md:col-span-2">
          <FieldLabel icon={<Type className="h-3.5 w-3.5" />}>Task title</FieldLabel>
          <input name="title" className={fieldClass(state.errors.title)} defaultValue={state.values.title ?? task.title} minLength={3} maxLength={80} required aria-invalid={Boolean(state.errors.title)} />
          <FieldError messages={state.errors.title} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<BookOpen className="h-3.5 w-3.5" />}>Course / module</FieldLabel>
          <input name="course" className={fieldClass(state.errors.course)} defaultValue={state.values.course ?? task.course ?? ""} maxLength={60} aria-invalid={Boolean(state.errors.course)} />
          <FieldError messages={state.errors.course} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<Flag className="h-3.5 w-3.5" />}>Priority</FieldLabel>
          <select name="priority" className={fieldClass(state.errors.priority)} defaultValue={state.values.priority ?? task.priority} aria-label="Priority">
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>{priority.charAt(0) + priority.slice(1).toLowerCase()} priority</option>
            ))}
          </select>
          <FieldError messages={state.errors.priority} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<CalendarDays className="h-3.5 w-3.5" />}>Due date</FieldLabel>
          <input name="dueDate" type="date" className={`${fieldClass(state.errors.dueDate)} native-picker-input`} defaultValue={state.values.dueDate ?? toDateValue(task.dueDate)} aria-invalid={Boolean(state.errors.dueDate)} />
          <FieldError messages={state.errors.dueDate} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<Clock3 className="h-3.5 w-3.5" />}>Due time</FieldLabel>
          <select name="dueTime" className={fieldClass(state.errors.dueTime)} defaultValue={state.values.dueTime ?? toTimeValue(task.dueDate)} aria-label="Due time" aria-invalid={Boolean(state.errors.dueTime)}>
            <option value="">No time</option>
            {timeOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <FieldError messages={state.errors.dueTime} />
        </label>

        <label className="field-block md:col-span-2">
          <FieldLabel icon={<CheckCircle2 className="h-3.5 w-3.5" />}>Status</FieldLabel>
          <select name="status" className={fieldClass(state.errors.status)} defaultValue={state.values.status ?? task.status} aria-label="Status">
            <option value={TASK_STATUSES[0]}>To do</option>
            <option value={TASK_STATUSES[1]}>In progress</option>
            <option value={TASK_STATUSES[2]}>Done</option>
          </select>
          <FieldError messages={state.errors.status} />
        </label>

        <label className="field-block md:col-span-2">
          <FieldLabel icon={<AlignLeft className="h-3.5 w-3.5" />}>Description</FieldLabel>
          <textarea name="description" className={fieldClass(state.errors.description)} rows={3} defaultValue={state.values.description ?? task.description ?? ""} maxLength={500} aria-invalid={Boolean(state.errors.description)} />
          <FieldError messages={state.errors.description} />
        </label>
      </div>

      <button type="submit" disabled={isPending} className="btn-primary mt-3 inline-flex cursor-pointer items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
        {isPending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}

export function TaskList({ tasks, emptyMessage = "No tasks found. Add a task or change your search." }: { tasks: TaskItem[]; emptyMessage?: string }) {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [deleteTaskModal, setDeleteTaskModal] = useState<DeleteModalTask | null>(null);

  if (tasks.length === 0) {
    return <div className="card border-blue-100 bg-blue-50 p-5 text-center text-blue-800">{emptyMessage}</div>;
  }

  return (
    <>
      <div className="grid gap-3">
      {tasks.map((task) => {
        const due = task.dueDate ? new Date(task.dueDate) : null;
        const overdue = due && task.status !== TASK_STATUS.DONE && due < new Date();
        const isEditing = editingTaskId === task.id;
        return (
          <article key={task.id} className={`rounded-lg border bg-white px-4 py-3 shadow-sm transition ${isEditing ? "border-blue-400 ring-2 ring-blue-100" : "border-blue-100"}`}>
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0 flex-1">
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
              <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:min-w-[320px] md:shrink-0 md:justify-end md:[&>form]:inline-flex">
                <button type="button" onClick={() => setEditingTaskId(isEditing ? null : task.id)} className={`inline-flex min-w-[92px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition ${isEditing ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700" : "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"}`}>
                  <Pencil className="h-4 w-4" aria-hidden="true" /> {isEditing ? "Editing" : "Edit"}
                </button>

                {task.status !== TASK_STATUS.DONE && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.DONE} />
                    <ActionButton pendingText="Completing..." className="inline-flex min-w-[112px] items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100">
                      <CheckCircle2 className="h-4 w-4" /> Complete
                    </ActionButton>
                  </form>
                )}
                {task.status === TASK_STATUS.TODO && (
                  <form action={updateTaskStatus}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="status" value={TASK_STATUS.IN_PROGRESS} />
                    <ActionButton pendingText="Starting..." className="inline-flex min-w-[92px] items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100">
                      <PlayCircle className="h-4 w-4" /> Start
                    </ActionButton>
                  </form>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteTaskModal({ id: task.id, title: task.title, course: task.course, status: task.status, priority: task.priority })}
                  className="inline-flex min-w-[92px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                </button>
              </div>
            </div>

            {isEditing && <EditTaskForm task={task} onCancel={() => setEditingTaskId(null)} onSaved={() => setEditingTaskId(null)} />}
          </article>
        );
      })}
      </div>
      <DeleteTaskModal task={deleteTaskModal} onClose={() => setDeleteTaskModal(null)} />
    </>
  );
}
