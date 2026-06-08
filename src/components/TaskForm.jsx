import { useEffect, useState } from "react";

import { useTasks } from "../context/TaskContext";

import "./TaskForm.css";

const TaskForm = () => {
  const {
    addTask,
    editingTask,
    updateTask,
  } = useTasks();

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      priority: "Medium",
      category: "Work",
      dueDate: "",
    });

  // Autofill Edit Data
  useEffect(() => {
    if (editingTask) {
      setFormData(editingTask);
    }
  }, [editingTask]);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim())
      return;

    // Edit Mode
    if (editingTask) {
      updateTask(formData);
    } else {
      addTask(formData);
    }

    // Reset Form
    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      category: "Work",
      dueDate: "",
    });
  };

  return (
    <form
      className="task-form glass-card"
      onSubmit={handleSubmit}
    >
      <h2>
        {editingTask
          ? "Edit Task"
          : "Create New Task"}
      </h2>

      {/* TITLE */}

      <div className="form-group">
        <label>Task Title</label>

        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      {/* DESCRIPTION */}

      <div className="form-group">
        <label>Description</label>

        <textarea
          name="description"
          placeholder="Enter task description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      {/* ROW */}

      <div className="form-row">

        {/* PRIORITY */}

        <div className="form-group">
          <label>Priority</label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {/* CATEGORY */}

        <div className="form-group">
          <label>Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option>Work</option>
            <option>Personal</option>
            <option>Study</option>
            <option>Health</option>
          </select>
        </div>
      </div>

      {/* DATE */}

      <div className="form-group">
        <label>Due Date</label>

        <input
          type="datetime-local"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />
      </div>

      {/* BUTTON */}

      <button
        type="submit"
        className="submit-btn"
      >
        {editingTask
          ? "Update Task"
          : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;