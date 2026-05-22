import { Search } from "lucide-react";

export function SearchFilters({ q, status }: { q: string; status: string }) {
  return (
    <form className="card mb-5 grid gap-3 p-4 md:grid-cols-[minmax(0,1fr)_220px_auto]">
      <label className="relative block min-w-0 overflow-hidden rounded-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 shrink-0 text-slate-400" />
        <input
          name="q"
          defaultValue={q}
          className="input w-full pl-12"
          placeholder="Search by title, description, or course"
          aria-label="Search tasks"
        />
      </label>
      <select name="status" defaultValue={status} className="input" aria-label="Filter by status">
        <option value="">All statuses</option>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>
      <button className="btn-primary">Search</button>
    </form>
  );
}
