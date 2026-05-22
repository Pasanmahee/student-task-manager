"use client";

import { createTask, type TaskFormState } from "@/app/dashboard/actions";
import { AlignLeft, BookOpen, CalendarDays, CheckCircle2, Clock3, Flag, PlusCircle, Type } from "lucide-react";
import type { ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";

const initialTaskFormState: TaskFormState = {
  ok: false,
  message: "",
  errors: {},
  values: {},
};

const TASK_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;
const TASK_STATUSES = ["TODO", "IN_PROGRESS", "DONE"] as const;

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

function FieldLabel({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-300">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 text-sky-300">
        {icon}
      </span>
      {children}
    </span>
  );
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="mt-1.5 text-xs font-semibold text-red-200">{messages[0]}</p>;
}

function fieldClass(messages?: string[]) {
  return messages?.length ? "input border-red-400/70" : "input";
}

export function TaskForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(createTask, initialTaskFormState);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form ref={formRef} action={formAction} className="card p-4" noValidate>
      <h2 className="mb-3 text-lg font-black text-white">Add new task</h2>

      {state.message && (
        <p className={`mb-3 rounded-xl p-3 text-sm font-semibold ${state.ok ? "bg-emerald-500/15 text-emerald-200" : "bg-red-500/15 text-red-200"}`}>
          {state.message}
        </p>
      )}

      <div className="task-form-grid">
        <label className="field-block md:col-span-2">
          <FieldLabel icon={<Type className="h-3.5 w-3.5" />}>Task title</FieldLabel>
          <input
            name="title"
            className={fieldClass(state.errors.title)}
            placeholder="Enter a clear task title"
            defaultValue={state.values.title ?? ""}
            minLength={3}
            maxLength={80}
            required
            aria-invalid={Boolean(state.errors.title)}
          />
          <FieldError messages={state.errors.title} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<BookOpen className="h-3.5 w-3.5" />}>Course / module</FieldLabel>
          <input
            name="course"
            className={fieldClass(state.errors.course)}
            placeholder="Example: Web Development"
            defaultValue={state.values.course ?? ""}
            maxLength={60}
            aria-invalid={Boolean(state.errors.course)}
          />
          <FieldError messages={state.errors.course} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<Flag className="h-3.5 w-3.5" />}>Priority</FieldLabel>
          <select name="priority" className={fieldClass(state.errors.priority)} defaultValue={state.values.priority ?? "MEDIUM"} aria-label="Priority">
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>{priority.charAt(0) + priority.slice(1).toLowerCase()} priority</option>
            ))}
          </select>
          <FieldError messages={state.errors.priority} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<CalendarDays className="h-3.5 w-3.5" />}>Due date</FieldLabel>
          <input
            name="dueDate"
            type="date"
            className={`${fieldClass(state.errors.dueDate)} native-picker-input`}
            aria-label="Due date"
            defaultValue={state.values.dueDate ?? ""}
            aria-invalid={Boolean(state.errors.dueDate)}
          />
          <FieldError messages={state.errors.dueDate} />
        </label>

        <label className="field-block">
          <FieldLabel icon={<Clock3 className="h-3.5 w-3.5" />}>Due time</FieldLabel>
          <select
            name="dueTime"
            className={fieldClass(state.errors.dueTime)}
            aria-label="Due time"
            defaultValue={state.values.dueTime ?? ""}
            aria-invalid={Boolean(state.errors.dueTime)}
          >
            <option value="">No time</option>
            {timeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError messages={state.errors.dueTime} />
        </label>

        <label className="field-block md:col-span-2">
          <FieldLabel icon={<CheckCircle2 className="h-3.5 w-3.5" />}>Status</FieldLabel>
          <select name="status" className={fieldClass(state.errors.status)} defaultValue={state.values.status ?? "TODO"} aria-label="Status">
            <option value={TASK_STATUSES[0]}>To do</option>
            <option value={TASK_STATUSES[1]}>In progress</option>
            <option value={TASK_STATUSES[2]}>Done</option>
          </select>
          <FieldError messages={state.errors.status} />
        </label>

        <label className="field-block md:col-span-2">
          <FieldLabel icon={<AlignLeft className="h-3.5 w-3.5" />}>Description</FieldLabel>
          <textarea
            name="description"
            className={fieldClass(state.errors.description)}
            rows={3}
            placeholder="Short description"
            defaultValue={state.values.description ?? ""}
            maxLength={500}
            aria-invalid={Boolean(state.errors.description)}
          />
          <FieldError messages={state.errors.description} />
        </label>
      </div>
      <button disabled={isPending} className="btn-primary mt-3 inline-flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
        <PlusCircle className="h-4 w-4" /> {isPending ? "Adding..." : "Add task"}
      </button>
    </form>
  );
}
