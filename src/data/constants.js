export const CATEGORIES = [
  "Bug",
  "Feature",
  "Map Design",
  "Gameplay",
  "UI",
  "Testing",
];

export const PRIORITIES = ["Low", "Medium", "High"];

export const STATUSES = ["Not Started", "In Progress", "Testing", "Done"];

// Badge styles for each category (full class names so Tailwind can find them)
export const CATEGORY_STYLES = {
  Bug: "bg-red-500/10 text-red-400 border-red-500/30",
  Feature: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  "Map Design": "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Gameplay: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  UI: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  Testing: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30",
};

export const PRIORITY_STYLES = {
  Low: { dot: "bg-emerald-400", text: "text-emerald-400" },
  Medium: { dot: "bg-amber-400", text: "text-amber-400" },
  High: { dot: "bg-red-400", text: "text-red-400" },
};

export const STATUS_STYLES = {
  "Not Started": "bg-slate-500/10 text-slate-400 border-slate-500/30",
  "In Progress": "bg-blue-500/10 text-blue-400 border-blue-500/30",
  Testing: "bg-violet-500/10 text-violet-400 border-violet-500/30",
  Done: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
};
