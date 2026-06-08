import "./FilterBar.css";

const FilterBar = ({
  filter,
  setFilter,
}) => {
  return (
    <div className="filter-bar glass-card">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>

      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>

      <button
        className={filter === "high" ? "active" : ""}
        onClick={() => setFilter("high")}
      >
        High Priority
      </button>
    </div>
  );
};

export default FilterBar;