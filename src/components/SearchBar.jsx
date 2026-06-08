import "./SearchBar.css";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="search-bar glass-card">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;