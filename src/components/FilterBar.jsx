import { CATEGORIES, PRIORITIES, STATUSES } from "../data/constants.js";

const selectClasses =
  "w-full appearance-none rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 pr-8 text-sm text-slate-200 transition hover:border-slate-700 focus:border-indigo-500 focus:outline-none";

function FilterSelect({ label, allLabel, value, options, onChange }) {
  return (
    <div className="relative">
      <select
        aria-label={`Filter by ${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClasses}
      >
        <option value="All">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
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
        className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export default function FilterBar({ filters, onChange, onClear }) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "All" ||
    filters.status !== "All" ||
    filters.priority !== "All";

  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <section aria-label="Filters" className="mt-6 flex flex-col gap-3 lg:flex-row">
      <div className="relative flex-1">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          placeholder="Search tasks by title or description..."
          aria-label="Search tasks"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 transition hover:border-slate-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto lg:shrink-0 lg:grid-cols-[repeat(3,minmax(9.5rem,1fr))]">
        <FilterSelect
          label="category"
          allLabel="All Categories"
          value={filters.category}
          options={CATEGORIES}
          onChange={(value) => update("category", value)}
        />
        <FilterSelect
          label="status"
          allLabel="All Statuses"
          value={filters.status}
          options={STATUSES}
          onChange={(value) => update("status", value)}
        />
        <FilterSelect
          label="priority"
          allLabel="All Priorities"
          value={filters.priority}
          options={PRIORITIES}
          onChange={(value) => update("priority", value)}
        />
      </div>

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
          Clear
        </button>
      )}
    </section>
  );
}
