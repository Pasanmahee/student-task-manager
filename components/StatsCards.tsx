const statStyles = {
  Total: "border-blue-200 bg-blue-50 text-blue-700",
  "To do": "border-amber-200 bg-amber-50 text-amber-700",
  "In progress": "border-indigo-200 bg-indigo-50 text-indigo-700",
  Done: "border-emerald-200 bg-emerald-50 text-emerald-700",
} as const;

export function StatsCards({ stats }: { stats: { total: number; todo: number; inProgress: number; done: number } }) {
  const cards = [
    ["Total", stats.total],
    ["To do", stats.todo],
    ["In progress", stats.inProgress],
    ["Done", stats.done],
  ] as const;

  return (
    <section className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(([label, value]) => (
        <div key={label} className={`rounded-xl border p-4 ${statStyles[label]}`}>
          <div className="mb-3 h-1.5 w-10 rounded-full bg-current opacity-70" />
          <p className="text-sm font-medium opacity-90">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-950">{value}</p>
        </div>
      ))}
    </section>
  );
}
