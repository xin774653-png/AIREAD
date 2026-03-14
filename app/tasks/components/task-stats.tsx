type TaskStatsProps = {
  total: number;
  active: number;
  overdue: number;
};

export function TaskStats({ total, active, overdue }: TaskStatsProps) {
  const items = [
    {
      label: "Total tasks",
      value: total,
      tone: "text-zinc-900",
      accent: "bg-zinc-900",
    },
    {
      label: "Active",
      value: active,
      tone: "text-sky-700",
      accent: "bg-sky-500",
    },
    {
      label: "Overdue",
      value: overdue,
      tone: "text-rose-700",
      accent: "bg-rose-500",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.label}
          className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-500">{item.label}</p>
            <span className={`h-2.5 w-2.5 rounded-full ${item.accent}`} />
          </div>
          <p className={`text-3xl font-semibold tracking-tight ${item.tone}`}>
            {item.value}
          </p>
        </article>
      ))}
    </div>
  );
}
