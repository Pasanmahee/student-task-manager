import { createTask } from "@/app/dashboard/actions";
import { TaskPriority, TaskStatus } from "@prisma/client";
import { CalendarDays, Clock3, PlusCircle } from "lucide-react";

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
  icon: React.ReactNode;
  children: React.ReactNode;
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

export function TaskForm() {
  return (
    <form action={createTask} className="card p-4">
      <h2 className="mb-3 text-lg font-black text-white">Add new task</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <input name="title" className="input md:col-span-2" placeholder="Task title" required />
        <input name="course" className="input" placeholder="Course / module" />

        <label className="block min-w-0">
          <FieldLabel icon={<CalendarDays className="h-3.5 w-3.5" />}>Due date</FieldLabel>
          <input name="dueDate" type="date" className="input native-picker-input" aria-label="Due date" />
        </label>

        <label className="block min-w-0">
          <FieldLabel icon={<Clock3 className="h-3.5 w-3.5" />}>Due time</FieldLabel>
          <select name="dueTime" className="input" aria-label="Due time" defaultValue="">
            <option value="">No time</option>
            {timeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <select name="priority" className="input" defaultValue={TaskPriority.MEDIUM} aria-label="Priority">
          <option value={TaskPriority.LOW}>Low priority</option>
          <option value={TaskPriority.MEDIUM}>Medium priority</option>
          <option value={TaskPriority.HIGH}>High priority</option>
        </select>
        <select name="status" className="input" defaultValue={TaskStatus.TODO} aria-label="Status">
          <option value={TaskStatus.TODO}>To do</option>
          <option value={TaskStatus.IN_PROGRESS}>In progress</option>
          <option value={TaskStatus.DONE}>Done</option>
        </select>
        <textarea name="description" className="input md:col-span-2" rows={3} placeholder="Short description" />
      </div>
      <button className="btn-primary mt-3 inline-flex items-center gap-2">
        <PlusCircle className="h-4 w-4" /> Add task
      </button>
    </form>
  );
}
