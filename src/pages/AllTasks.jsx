import { useState } from "react";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import EmptyState from "../components/EmptyState";

import { useTasks } from "../context/TaskContext";

import "./AllTasks.css";

const AllTasks = () => {
  const { tasks } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "completed") {
      return matchesSearch && task.completed;
    }

    if (filter === "pending") {
      return matchesSearch && !task.completed;
    }

    if (filter === "high") {
      return (
        matchesSearch &&
        task.priority === "High"
      );
    }

    return matchesSearch;
  });

  return (
    <div>
      <h1 className="page-title">All Tasks</h1>

      <TaskForm />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      {filteredTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTasks;