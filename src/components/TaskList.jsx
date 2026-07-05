import TaskCard from "./TaskCard.jsx";

export default function TaskList({
  tasks,
  totalCount,
  onToggleComplete,
  onStatusChange,
  onEdit,
  onDelete,
  onNewTask,
}) {
  if (tasks.length === 0) {
    const isFiltered = totalCount > 0;
    return (
      <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-2xl">
          {isFiltered ? "🔍" : "🎮"}
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-200">
          {isFiltered ? "No tasks match your filters" : "No tasks yet"}
        </h2>
        <p className="mt-1 max-w-sm text-sm text-slate-400">
          {isFiltered
            ? "Try adjusting the search or filter options to find what you're looking for."
            : "Add your first task to start tracking bugs, features, and level design work."}
        </p>
        {!isFiltered && (
          <button
            onClick={onNewTask}
            className="mt-5 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Add your first task
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <p className="mt-6 text-sm text-slate-400">
        Showing <span className="font-semibold text-slate-200">{tasks.length}</span>{" "}
        of {totalCount} {totalCount === 1 ? "task" : "tasks"}
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onStatusChange={onStatusChange}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}
