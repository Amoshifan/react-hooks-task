import { useState } from 'react';

function EditTask({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate || '');

  return (
    <>
      <input value={title} onChange={e => setTitle(e.target.value)} />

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

      <button onClick={() => onSave(task.id, title, priority, dueDate)}>💾</button>
      <button onClick={() => onCancel(task.id)}>❌</button>
    </>
  );
}

export default EditTask;
