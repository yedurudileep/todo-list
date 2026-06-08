import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

import { useTasks } from "../context/TaskContext";

import "./ImportantTasks.css";

const ImportantTasks = () => {
  const { tasks } = useTasks();

  const importantTasks = tasks.filter(
    (task) => task.favorite
  );

  return (
    <div>
      <h1 className="page-title">
        Important Tasks
      </h1>

      {importantTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="important-grid">
          {importantTasks.map((task) => (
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

export default ImportantTasks;