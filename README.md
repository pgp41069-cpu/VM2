# TaskFlow

A clean, professional task management app built with React + Vite. Frontend-only for now — data persists in localStorage until a backend is integrated.

## Features

- **Create tasks** with title, description, priority (Urgent / High / Medium / Low), category, and due date
- **Edit tasks** inline — click any active task to modify it
- **Complete / reopen** tasks with a single click
- **Delete** tasks with a confirmation step to prevent accidents
- **Search** across titles, descriptions, and categories
- **Filter** by status (All / Active / Completed / Overdue), priority, and category
- **Sort** by newest, priority, due date, or alphabetically
- **Stats bar** showing active / done / overdue counts with a completion progress bar
- **Overdue detection** — past-due tasks are flagged automatically
- **Dark mode** — respects system preference via `prefers-color-scheme`
- **Keyboard accessible** — Enter to submit, Escape to cancel, visible focus rings
- **Responsive** — works on desktop and mobile
- **Reduced motion** — respects `prefers-reduced-motion`
- **Input validation** — title required, character limits enforced, helpful error messages

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview   # preview the build locally
```

## Project Structure

```
src/
├── components/
│   ├── EmptyState.jsx / .module.css
│   ├── StatsBar.jsx   / .module.css
│   ├── TaskForm.jsx   / .module.css
│   ├── TaskItem.jsx   / .module.css
│   └── Toolbar.jsx    / .module.css
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   └── helpers.js
├── App.jsx / App.module.css
├── index.css
└── main.jsx
```

## Backend Integration Notes

The app currently uses `useLocalStorage` in `src/hooks/useLocalStorage.js` for persistence. To integrate a backend:

1. Replace `useLocalStorage` calls in `App.jsx` with your API fetch/mutation hooks
2. The task shape expected by components:

```js
{
  id: string,
  title: string,
  description: string,
  priority: 'urgent' | 'high' | 'medium' | 'low',
  category: string,
  dueDate: string | '',        // 'YYYY-MM-DD'
  completed: boolean,
  createdAt: string,            // ISO datetime
  completedAt: string | null,   // ISO datetime
}
```

## License

MIT
