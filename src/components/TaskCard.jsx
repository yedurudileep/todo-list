import { FaTrash, FaCheck, FaStar, FaEdit } from "react-icons/fa";

import { useTasks } from "../context/TaskContext";

import "./TaskCard.css";

const TaskCard = ({ task }) => {
  const { deleteTask, toggleComplete, toggleFavorite, setEditingTask } =
    useTasks();

  // Edit Task
  const handleEdit = () => {
    const updatedTitle = prompt("Edit Task Title", task.title);

    if (!updatedTitle) return;

    editTask({
      ...task,
      title: updatedTitle,
    });
  };

  return (
    <div
      className={`task-card glass-card ${task.completed ? "completed" : ""}`}
    >
      <div className="task-top">
        <div>
          <h3>{task.title}</h3>

          <p>{task.description}</p>
        </div>

        <button
          className={`favorite-btn ${task.favorite ? "active" : ""}`}
          onClick={() => toggleFavorite(task.id)}
        >
          <FaStar />
        </button>
      </div>

      <div className="task-tags">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <span className="category">{task.category}</span>
      </div>

      <div className="due-date">Due: {task.dueDate || "No Date"}</div>

      <div className="task-actions">
        <button
          className="complete-btn"
          onClick={() => toggleComplete(task.id)}
        >
          <FaCheck />
        </button>
        <button className="edit-btn" onClick={() => setEditingTask(task)}>
          <FaEdit />
        </button>

        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
