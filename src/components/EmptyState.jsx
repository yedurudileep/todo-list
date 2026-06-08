import { FaClipboardList } from "react-icons/fa";

import "./EmptyState.css";

const EmptyState = () => {
  return (
    <div className="empty-state glass-card">
      <FaClipboardList />

      <h2>No Tasks Found</h2>

      <p>
        Start by creating your first task
      </p>
    </div>
  );
};

export default EmptyState;