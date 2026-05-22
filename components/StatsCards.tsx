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
        <div key={label} className="card p-4">
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-1 text-3xl font-black text-white">{value}</p>
        </div>
      ))}
    </section>
  );
}
