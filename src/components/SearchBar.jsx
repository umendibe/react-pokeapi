function SearchBar({ search, onSearchChange }) {
    return (
        <div className="search-bar">
            <label htmlFor="search" className="sr-only">
                Bilatu Pokémon bat izenaren arabera
            </label>


            <input
                id="search"
                type="search"
                placeholder="Bilatu izenaren arabera..."
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />


            {search && (
                <button type="button" onClick={() => onSearchChange("")}>
                    Garbitu
                </button>
            )}
        </div>
    );
}


export default SearchBar;
