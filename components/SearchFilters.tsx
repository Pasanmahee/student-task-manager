import { Search } from "lucide-react";

export function SearchFilters({ q, status }: { q: string; status: string }) {
  return (
    <form className="card mb-5 grid gap-3 p-4 md:grid-cols-[1fr_220px_auto]">
      <label className="relative block">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input name="q" defaultValue={q} className="input pl-12" placeholder="Search by title, description, or course" />
      </label>
      <select name="status" defaultValue={status} className="input">
        <option value="">All statuses</option>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>
      <button className="btn-primary">Search</button>
    </form>
  );
}
