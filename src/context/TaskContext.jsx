import { createContext, useContext, useState } from "react";

import { toast } from "react-hot-toast";

import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext();

export const TaskProvider = ({
  children,
}) => {
  const [tasks, setTasks] =
    useLocalStorage("tasks", []);

  // Editing State
  const [editingTask, setEditingTask] =
    useState(null);

  // Add Task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      completed: false,
      favorite: false,
      ...task,
    };

    setTasks([newTask, ...tasks]);

    toast.success("Task Added");
  };

  // Delete Task
  const deleteTask = (id) => {
    const filtered = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(filtered);

    toast.success("Task Deleted");
  };

  // Complete Task
  const toggleComplete = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            completed: !task.completed,
          }
        : task
    );

    setTasks(updated);
  };

  // Favorite
  const toggleFavorite = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            favorite: !task.favorite,
          }
        : task
    );

    setTasks(updated);
  };

  // Update Task
  const updateTask = (updatedTask) => {
    const updated = tasks.map((task) =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    );

    setTasks(updated);

    setEditingTask(null);

    toast.success("Task Updated");
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleComplete,
        toggleFavorite,

        editingTask,
        setEditingTask,
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () =>
  useContext(TaskContext);