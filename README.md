# 🎮 GameDev Task Tracker

A clean, responsive task tracking app built for game developers. Organize bugs, feature ideas, map design tasks, gameplay tweaks, UI work, and testing notes for your game projects — all in one dashboard, saved right in your browser.

![App Screenshot](screenshot.png)
<!-- Replace screenshot.png with a real screenshot of the app -->

## ✨ Features

- **Add, edit, and delete tasks** with a polished modal form
- **Mark tasks as complete** with a single click
- **Six game-dev categories**: Bug, Feature, Map Design, Gameplay, UI, and Testing
- **Three priority levels**: Low, Medium, and High
- **Four workflow statuses**: Not Started, In Progress, Testing, and Done — changeable right from the task card
- **Filter** tasks by category, status, and priority
- **Search** tasks by title or description
- **Live stats dashboard** showing totals, in-progress work, completion rate, and open high-priority tasks
- **LocalStorage persistence** — your tasks survive page refreshes, no account needed
- **Sample tasks included** so the board looks alive on first launch
- **Fully responsive** layout for desktop, tablet, and mobile

## 🛠️ Tech Stack

- [React 18](https://react.dev/) — UI components and state management
- [Vite](https://vite.dev/) — fast dev server and build tooling
- [Tailwind CSS 4](https://tailwindcss.com/) — utility-first styling
- JavaScript (ES2022+)
- LocalStorage API — client-side persistence

No backend, no login, no API keys. Clone it and run it.

## 🚀 Run It Locally

```bash
# 1. Clone the repository
git clone https://github.com/aliciamcummings03/gamedev-task-tracker.git
cd gamedev-task-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`) in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## 🎯 What This Project Demonstrates

- **Component architecture** — small, focused React components with clear props (`Header`, `StatsCards`, `FilterBar`, `TaskList`, `TaskCard`, `TaskForm`)
- **State management with hooks** — `useState`, `useEffect`, and `useMemo` for derived data like filtered task lists
- **Controlled forms** — a reusable modal form that handles both creating and editing tasks, with validation
- **Client-side persistence** — reading and writing LocalStorage safely, with graceful fallback to sample data
- **Composable filtering** — search, category, status, and priority filters that combine cleanly
- **Responsive, accessible UI** — semantic HTML, ARIA labels, keyboard support (Escape closes the modal), and a layout that adapts from mobile to desktop
- **Modern styling** — a consistent dark dashboard theme built with Tailwind utility classes

## 🗺️ Future Improvements

- Drag-and-drop kanban board view grouped by status
- Sort options (by date, priority, or title)
- Due dates with overdue highlighting
- Multiple project boards (e.g. one per game)
- Tags and task attachments (screenshots of bugs)
- Export / import tasks as JSON
- Light mode toggle
- Unit tests with Vitest and React Testing Library

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx        # App title bar + New Task button
│   ├── StatsCards.jsx    # Dashboard summary cards
│   ├── FilterBar.jsx     # Search box + filter dropdowns
│   ├── TaskList.jsx      # Task grid + empty states
│   ├── TaskCard.jsx      # Individual task card
│   └── TaskForm.jsx      # Add/edit modal form
├── data/
│   ├── constants.js      # Categories, priorities, statuses + styles
│   └── sampleTasks.js    # Starter tasks for first launch
├── App.jsx               # State, filtering, and LocalStorage logic
├── main.jsx              # React entry point
└── index.css             # Tailwind import + small global styles
```

---

Built as a frontend portfolio project — no AI features, no backend, just clean React.
