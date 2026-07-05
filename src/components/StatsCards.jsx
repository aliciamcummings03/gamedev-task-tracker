export default function StatsCards({ tasks }) {
  const total = tasks.length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const done = tasks.filter((t) => t.status === "Done").length;
  const highPriorityOpen = tasks.filter(
    (t) => t.priority === "High" && t.status !== "Done"
  ).length;
  const completion = total > 0 ? Math.round((done / total) * 100) : 0;

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      sub: "across all categories",
      iconColor: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
      icon: (
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4" />
      ),
    },
    {
      label: "In Progress",
      value: inProgress,
      sub: "actively being worked",
      iconColor: "border-blue-500/30 bg-blue-500/10 text-blue-400",
      icon: <path d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z" />,
    },
    {
      label: "Completed",
      value: done,
      sub: `${completion}% of all tasks`,
      iconColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
      icon: (
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />
      ),
    },
    {
      label: "High Priority",
      value: highPriorityOpen,
      sub: "still open",
      iconColor: "border-red-500/30 bg-red-500/10 text-red-400",
      icon: (
        <path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      ),
    },
  ];

  return (
    <section
      aria-label="Task statistics"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-slate-800 bg-slate-900 p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${stat.iconColor}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5"
                aria-hidden="true"
              >
                {stat.icon}
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-2xl font-bold leading-tight">{stat.value}</p>
              <p className="truncate text-xs font-medium text-slate-400">
                {stat.label}
              </p>
            </div>
          </div>
          <p className="mt-2 truncate text-xs text-slate-500">{stat.sub}</p>
        </div>
      ))}
    </section>
  );
}
