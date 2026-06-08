import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

import { useTasks } from "../context/TaskContext";

import "./CompletedTasks.css";

const CompletedTasks = () => {
  const { tasks } = useTasks();

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  return (
    <div>
      <h1 className="page-title">
        Completed Tasks
      </h1>

      {completedTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="completed-grid">
          {completedTasks.map((task) => (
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

export default CompletedTasks;