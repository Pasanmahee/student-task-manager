"use client";

import { Loader2, Search, X } from "lucide-react";
import { FormEvent, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const VALID_STATUSES = ["", "TODO", "IN_PROGRESS", "DONE"] as const;

type SearchFiltersProps = {
  q: string;
  status: string;
  serverError?: string;
};

export function SearchFilters({ q, status, serverError = "" }: SearchFiltersProps) {
  const router = useRouter();
  const [query, setQuery] = useState(q ?? "");
  const [selectedStatus, setSelectedStatus] = useState(status ?? "");
  const [error, setError] = useState(serverError);
  const [isPending, startTransition] = useTransition();

  const hasActiveFilter = useMemo(() => query.trim().length > 0 || selectedStatus.length > 0, [query, selectedStatus]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanQuery = query.trim();

    if (cleanQuery.length > 80) {
      setError("Search text must be 80 characters or fewer.");
      return;
    }

    if (!VALID_STATUSES.includes(selectedStatus as (typeof VALID_STATUSES)[number])) {
      setError("Choose a valid task status.");
      return;
    }

    const params = new URLSearchParams();
    if (cleanQuery) params.set("q", cleanQuery);
    if (selectedStatus) params.set("status", selectedStatus);

    setError("");
    startTransition(() => {
      router.push(params.toString() ? `/dashboard/tasks?${params.toString()}` : "/dashboard/tasks");
      router.refresh();
    });
  }

  function clearFilters() {
    setQuery("");
    setSelectedStatus("");
    setError("");
    startTransition(() => {
      router.push("/dashboard/tasks");
      router.refresh();
    });
  }

  return (
    <form onSubmit={submitSearch} className="card mb-5 grid gap-3 border-l-4 border-l-indigo-500 p-3 lg:grid-cols-[minmax(0,1fr)_190px_auto_auto] lg:items-center" noValidate>
      <label className="block min-w-0">
        <span className="sr-only">Search tasks</span>
        <div className="search-shell">
          <Search className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <input
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="search-input"
            placeholder="Search by title, description, or course"
            aria-label="Search tasks"
            maxLength={80}
          />
        </div>
      </label>

      <select
        name="status"
        value={selectedStatus}
        onChange={(event) => setSelectedStatus(event.target.value)}
        className="input"
        aria-label="Filter by status"
      >
        <option value="">All statuses</option>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="DONE">Done</option>
      </select>

      <button type="submit" disabled={isPending} className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60">
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Search className="h-4 w-4" aria-hidden="true" />}
        {isPending ? "Searching..." : "Search"}
      </button>

      {hasActiveFilter && (
        <button type="button" onClick={clearFilters} disabled={isPending} className="btn-muted inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60">
          <X className="h-4 w-4" /> Clear
        </button>
      )}

      {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700 lg:col-span-4">{error}</p>}
    </form>
  );
}
