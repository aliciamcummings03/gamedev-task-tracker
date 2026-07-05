import {
  CATEGORY_STYLES,
  PRIORITY_STYLES,
  STATUS_STYLES,
  STATUSES,
} from "../data/constants.js";

export default function TaskCard({
  task,
  onToggleComplete,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const isDone = task.status === "Done";
  const priority = PRIORITY_STYLES[task.priority];
  const createdDate = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  return (
    <article
      className={`flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-slate-700 ${
        isDone ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md border px-2 py-0.5 text-xs font-medium ${CATEGORY_STYLES[task.category]}`}
          >
            {task.category}
          </span>
          <span className={`flex items-center gap-1.5 text-xs font-medium ${priority.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${priority.dot}`} />
            {task.priority}
          </span>
        </div>

        <button
          onClick={() => onToggleComplete(task.id)}
          aria-label={isDone ? "Mark as not done" : "Mark as done"}
          title={isDone ? "Mark as not done" : "Mark as done"}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
            isDone
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-slate-600 text-transparent hover:border-emerald-500 hover:text-emerald-500"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </button>
      </div>

      <h3
        className={`mt-3 font-semibold leading-snug text-slate-100 ${
          isDone ? "line-through decoration-slate-500" : ""
        }`}
      >
        {task.title}
      </h3>
      {task.description && (
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
          {task.description}
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <div className="relative">
          <select
            aria-label="Change status"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            className={`appearance-none rounded-md border py-1 pl-2 pr-6 text-xs font-medium transition focus:outline-none ${STATUS_STYLES[task.status]}`}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status} className="bg-slate-900 text-slate-200">
                {status}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 opacity-60"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>

        <div className="flex items-center gap-1">
          <span className="mr-1 text-xs text-slate-500">{createdDate}</span>
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit task"
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
              <path d="m15 5 4 4" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete task"
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
