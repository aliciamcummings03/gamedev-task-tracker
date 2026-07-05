import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import StatsCards from "./components/StatsCards.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";
import { sampleTasks } from "./data/sampleTasks.js";

const STORAGE_KEY = "gamedev-task-tracker-tasks";

const DEFAULT_FILTERS = {
  search: "",
  category: "All",
  status: "All",
  priority: "All",
};

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // Corrupted or unavailable storage — fall back to the samples
  }
  return sampleTasks;
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      const matchesCategory =
        filters.category === "All" || task.category === filters.category;
      const matchesStatus =
        filters.status === "All" || task.status === filters.status;
      const matchesPriority =
        filters.priority === "All" || task.priority === filters.priority;
      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    });
  }, [tasks, filters]);

  function openNewTaskForm() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTask(null);
  }

  function handleSubmit(formData) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id ? { ...task, ...formData } : task
        )
      );
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...formData,
      };
      setTasks((prev) => [newTask, ...prev]);
    }
    closeForm();
  }

  function deleteTask(id) {
    if (window.confirm("Delete this task? This can't be undone.")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Done" ? "In Progress" : "Done" }
          : task
      )
    );
  }

  function changeStatus(id, status) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header onNewTask={openNewTaskForm} />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <StatsCards tasks={tasks} />
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(DEFAULT_FILTERS)}
        />
        <TaskList
          tasks={filteredTasks}
          totalCount={tasks.length}
          onToggleComplete={toggleComplete}
          onStatusChange={changeStatus}
          onEdit={openEditForm}
          onDelete={deleteTask}
          onNewTask={openNewTaskForm}
        />
      </main>

      {isFormOpen && (
        <TaskForm task={editingTask} onSubmit={handleSubmit} onClose={closeForm} />
      )}
    </div>
  );
}
