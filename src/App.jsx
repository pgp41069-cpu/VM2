import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId, sortTasks, isOverdue } from './utils/helpers';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import Toolbar from './components/Toolbar';
import StatsBar from './components/StatsBar';
import EmptyState from './components/EmptyState';
import styles from './App.module.css';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('taskflow_tasks', []);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: 'all', priority: 'all', category: 'all' });
  const [sortBy, setSortBy] = useState('created');
  const [editingTask, setEditingTask] = useState(null);

  const addTask = useCallback((formData) => {
    const newTask = {
      id: generateId(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    setTasks((prev) => [newTask, ...prev]);
  }, [setTasks]);

  const updateTask = useCallback((formData) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === editingTask.id
          ? { ...t, ...formData, updatedAt: new Date().toISOString() }
          : t
      )
    );
    setEditingTask(null);
  }, [editingTask, setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : null,
            }
          : t
      )
    );
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  }, [setTasks, editingTask]);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }, [setTasks]);

  const hasFilters = search || filter.status !== 'all' || filter.priority !== 'all' || filter.category !== 'all';
  const completedCount = tasks.filter((t) => t.completed).length;

  const filteredTasks = useMemo(() => {
    let result = tasks;

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.description && t.description.toLowerCase().includes(q)) ||
          (t.category && t.category.toLowerCase().includes(q))
      );
    }

    // Status filter
    if (filter.status === 'active') result = result.filter((t) => !t.completed);
    if (filter.status === 'completed') result = result.filter((t) => t.completed);
    if (filter.status === 'overdue') result = result.filter((t) => !t.completed && isOverdue(t.dueDate));

    // Priority filter
    if (filter.priority !== 'all') result = result.filter((t) => t.priority === filter.priority);

    // Category filter
    if (filter.category !== 'all') result = result.filter((t) => t.category === filter.category);

    return sortTasks(result, sortBy);
  }, [tasks, search, filter, sortBy]);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--accent)"/>
              <path d="M9 16.5l4 4 10-10" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <h1 className={styles.logoText}>TaskFlow</h1>
          </div>
          <p className={styles.tagline}>Organize, prioritize, accomplish.</p>
        </div>
      </header>

      <main className={styles.main}>
        <TaskForm
          onSubmit={editingTask ? updateTask : addTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        {tasks.length > 0 && (
          <>
            <StatsBar tasks={tasks} />

            <Toolbar
              search={search}
              onSearchChange={setSearch}
              filter={filter}
              onFilterChange={setFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </>
        )}

        <div className={styles.list}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={setEditingTask}
              />
            ))
          ) : (
            <EmptyState hasFilters={hasFilters} />
          )}
        </div>

        {completedCount > 0 && (
          <div className={styles.footer}>
            <button className={styles.clearBtn} onClick={clearCompleted}>
              Clear {completedCount} completed {completedCount === 1 ? 'task' : 'tasks'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
