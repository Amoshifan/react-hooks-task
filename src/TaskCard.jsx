import EditTask from './EditTask';

function TaskCard({ task, onToggle, onDelete, onEdit, onSave, onCancel }) {
  const overdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    !task.completed;

  return (
    <li className={`task-card ${overdue ? 'overdue' : ''}`}>
      {task.isEditing ? (
        <EditTask task={task} onSave={onSave} onCancel={onCancel} />
      ) : (
        <>
          <div>
            <h3
              className={task.completed ? 'completed' : ''}
              onClick={() => onToggle(task.id)}
            >
              {task.title}
            </h3>

            <div className="task-meta">
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
              {task.dueDate && <span>📅 {task.dueDate}</span>}
            </div>
          </div>

          <div className="task-actions">
            <button onClick={() => onEdit(task.id)}>✏️</button>
            <button onClick={() => onDelete(task.id)}>🗑️</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskCard;
