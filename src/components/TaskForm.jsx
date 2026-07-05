import { useEffect, useState } from "react";
import { CATEGORIES, PRIORITIES, PRIORITY_STYLES, STATUSES } from "../data/constants.js";

const fieldClasses =
  "w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-indigo-500 focus:outline-none";

export default function TaskForm({ task, onSubmit, onClose }) {
  const isEditing = Boolean(task);
  const [form, setForm] = useState({
    title: task?.title ?? "",
    description: task?.description ?? "",
    category: task?.category ?? "Bug",
    priority: task?.priority ?? "Medium",
    status: task?.status ?? "Not Started",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "title" && error) setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Please give the task a title.");
      return;
    }
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? "Edit task" : "New task"}
    >
      <div
        className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {isEditing ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="task-title" className="mb-1.5 block text-sm font-medium text-slate-300">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Fix camera jitter on level 3"
              autoFocus
              className={fieldClasses}
            />
            {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
          </div>

          <div>
            <label htmlFor="task-description" className="mb-1.5 block text-sm font-medium text-slate-300">
              Description
            </label>
            <textarea
              id="task-description"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Add details, repro steps, or design notes..."
              rows={3}
              className={`${fieldClasses} resize-none`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="task-category" className="mb-1.5 block text-sm font-medium text-slate-300">
                Category
              </label>
              <select
                id="task-category"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className={fieldClasses}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="task-status" className="mb-1.5 block text-sm font-medium text-slate-300">
                Status
              </label>
              <select
                id="task-status"
                value={form.status}
                onChange={(e) => update("status", e.target.value)}
                className={fieldClasses}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-slate-300">
              Priority
            </span>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map((priority) => {
                const isSelected = form.priority === priority;
                return (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => update("priority", priority)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-500/10 text-slate-100"
                        : "border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${PRIORITY_STYLES[priority].dot}`}
                    />
                    {priority}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              {isEditing ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
