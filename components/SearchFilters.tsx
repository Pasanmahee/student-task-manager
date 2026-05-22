import { Search } from "lucide-react";

export function SearchFilters({ q, status }: { q: string; status: string }) {
  return (
    <form className="card mb-5 grid gap-3 p-3 md:grid-cols-[minmax(0,1fr)_190px_auto] md:items-center">
      <label className="block min-w-0">
        <span className="sr-only">Search tasks</span>
        <div className="search-shell">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <input
            name="q"
            defaultValue={q}
            className="search-input"
            placeholder="Search by title, description, or course"
            aria-label="Search tasks"
          />
        </div>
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
