import { useEffect, useState, useContext } from 'react';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';
import useTasks from './useTasks';
import { ThemeProvider, ThemeContext } from './ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

function AppContent() {
  const { tasks, setTasks } = useTasks();
  const [sortBy, setSortBy] = useState('priority');

  // Notifications permission
  useEffect(() => {
    if ('Notification' in window) {
      Notification.requestPermission();
    }
  }, []);

  // Reminder check
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach(task => {
        if (!task.dueDate || task.completed) return;

        const due = new Date(task.dueDate);
        if (due.toDateString() === now.toDateString()) {
          new Notification('⏰ Task Reminder', {
            body: task.title,
          });
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);

  const toggleTask = (id) =>
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));

  const deleteTask = (id) =>
    setTasks(tasks.filter(t => t.id !== id));

  const startEdit = (id) =>
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, isEditing: true } : t
    ));

  const saveEdit = (id, title, priority, dueDate) =>
    setTasks(tasks.map(t =>
      t.id === id
        ? { ...t, title, priority, dueDate, isEditing: false }
        : t
    ));

  const cancelEdit = (id) =>
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, isEditing: false } : t
    ));

  const priorityOrder = { High: 1, Medium: 2, Low: 3 };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'priority') {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return 0;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <ThemeToggle />
      </header>

      <TaskForm onAddTask={addTask} />

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="priority">Sort by Priority</option>
        <option value="dueDate">Sort by Due Date</option>
      </select>

      <ul className="task-list">
        {sortedTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={startEdit}
            onSave={saveEdit}
            onCancel={cancelEdit}
          />
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
