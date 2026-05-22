import { createTask } from "@/app/dashboard/actions";
import { TaskPriority, TaskStatus } from "@prisma/client";
import { CalendarDays, Clock3, PlusCircle } from "lucide-react";

export function TaskForm() {
  return (
    <form action={createTask} className="card p-5">
      <h2 className="mb-4 text-xl font-black text-white">Add new task</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <input name="title" className="input md:col-span-2" placeholder="Task title" required />
        <input name="course" className="input" placeholder="Course / module" />

        <label className="relative block">
          <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input name="dueDate" type="date" className="input pl-12" aria-label="Due date" />
        </label>

        <label className="relative block">
          <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input name="dueTime" type="time" className="input pl-12" aria-label="Due time" />
        </label>

        <select name="priority" className="input" defaultValue={TaskPriority.MEDIUM}>
          <option value={TaskPriority.LOW}>Low priority</option>
          <option value={TaskPriority.MEDIUM}>Medium priority</option>
          <option value={TaskPriority.HIGH}>High priority</option>
        </select>
        <select name="status" className="input" defaultValue={TaskStatus.TODO}>
          <option value={TaskStatus.TODO}>To do</option>
          <option value={TaskStatus.IN_PROGRESS}>In progress</option>
          <option value={TaskStatus.DONE}>Done</option>
        </select>
        <textarea name="description" className="input md:col-span-2" rows={3} placeholder="Short description" />
      </div>
      <button className="btn-primary mt-4 inline-flex items-center gap-2">
        <PlusCircle className="h-5 w-5" /> Add task
      </button>
    </form>
  );
}
