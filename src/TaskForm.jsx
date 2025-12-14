import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!title.trim()) {
      setError('Task title required');
      return;
    }

    onAddTask({
      id: Date.now(),
      title,
      priority,
      dueDate,
      completed: false,
    });

    setTitle('');
    setPriority('Medium');
    setDueDate('');
    setError('');
  };

  return (
    <div className="task-form">
      <input
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
      />

      <button onClick={handleAdd}>Add Task</button>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default TaskForm;
