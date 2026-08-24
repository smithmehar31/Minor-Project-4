import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";

function TodoApp() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      dueDate,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setDueDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") return;

    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, text: editText.trim() } : item
      )
    );

    setEditingId(null);
    setEditText("");
  };

  const filteredTasks = tasks.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  const completedCount = tasks.filter((item) => item.completed).length;
  const pendingCount = tasks.filter((item) => !item.completed).length;

  return (
    <section>
      <div className="section-heading">
        <div>
          <h2>My To-Do List</h2>
          <p>Keep track of your daily tasks.</p>
        </div>
        <div className="task-stats">
          <span>{pendingCount} Pending</span>
          <span>{completedCount} Completed</span>
        </div>
      </div>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          title="Due date"
        />
        <button type="submit" className="primary-btn">
          Add Task
        </button>
      </form>

      <div className="filter-row">
        <button
          className={filter === "all" ? "filter-btn selected" : "filter-btn"}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={
            filter === "pending" ? "filter-btn selected" : "filter-btn"
          }
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={
            filter === "completed" ? "filter-btn selected" : "filter-btn"
          }
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-box">
            <div className="empty-icon">✓</div>
            <h3>No tasks here</h3>
            <p>Add a task to get started.</p>
          </div>
        ) : (
          filteredTasks.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              editingId={editingId}
              editText={editText}
              setEditText={setEditText}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={startEdit}
              onSave={saveEdit}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default TodoApp;