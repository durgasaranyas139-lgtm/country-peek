function SearchBar({
  query,
  onQueryChange,
}) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) =>
          onQueryChange(e.target.value)
        }
        placeholder="Search countries..."
        className="search-bar__input"
        aria-label="Search for a country"
      />
    </div>
  );
}

export default SearchBar;