"use client";

import { Search } from "lucide-react";
import { FormEvent, useState } from "react";

const VALID_STATUSES = ["", "TODO", "IN_PROGRESS", "DONE"];

export function SearchFilters({ q, status, serverError = "" }: { q: string; status: string; serverError?: string }) {
  const [error, setError] = useState(serverError);

  function validateSearch(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("q") ?? "").trim();
    const selectedStatus = String(formData.get("status") ?? "");

    if (query.length > 80) {
      event.preventDefault();
      setError("Search text must be 80 characters or fewer.");
      return;
    }

    if (!VALID_STATUSES.includes(selectedStatus)) {
      event.preventDefault();
      setError("Choose a valid task status.");
      return;
    }

    setError("");
  }

  return (
    <form onSubmit={validateSearch} className="card mb-5 grid gap-3 p-3 md:grid-cols-[minmax(0,1fr)_190px_auto] md:items-center" noValidate>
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
            maxLength={80}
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
      {error && <p className="rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-200 md:col-span-3">{error}</p>}
    </form>
  );
}
