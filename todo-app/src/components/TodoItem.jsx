function TodoItem({
  item,
  editingId,
  editText,
  setEditText,
  onToggle,
  onDelete,
  onEdit,
  onSave
}) {
  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date + "T00:00:00").toLocaleDateString();
  };

  return (
    <div className={item.completed ? "task-card completed" : "task-card"}>
      <button className="check-btn" onClick={() => onToggle(item.id)}>
        {item.completed ? "✓" : ""}
      </button>

      <div className="task-info">
        {editingId === item.id ? (
          <div className="edit-row">
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
            />
            <button className="save-btn" onClick={() => onSave(item.id)}>
              Save
            </button>
          </div>
        ) : (
          <>
            <h3>{item.text}</h3>
            {item.dueDate && <p>Due: {formatDate(item.dueDate)}</p>}
            <span className={item.completed ? "status done" : "status"}>
              {item.completed ? "Completed" : "Pending"}
            </span>
          </>
        )}
      </div>

      {editingId !== item.id && (
        <div className="task-actions">
          <button className="small-btn" onClick={() => onEdit(item)}>
            Edit
          </button>
          <button className="small-btn delete" onClick={() => onDelete(item.id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoItem;