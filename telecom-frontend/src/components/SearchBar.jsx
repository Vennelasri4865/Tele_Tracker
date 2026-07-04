import "../styles/SearchBar.css";

function SearchBar({ search, setSearch }) {

  return (

    <div className="search-container">

      <input
        type="text"
        className="search-input"
        placeholder="🔍 Search Customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>

  );

}

export default SearchBar;