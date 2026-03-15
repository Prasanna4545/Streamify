const FilterPanel = ({
  genres,
  selectedGenre,
  minRating,
  onGenreChange,
  onRatingChange
}) => {
  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="genre-filter">Genre</label>
        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="rating-filter">Minimum Rating: {minRating || 0}</label>
        <input
          id="rating-filter"
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={minRating}
          onChange={(event) => onRatingChange(event.target.value)}
        />
      </div>
    </div>
  );
};

export default FilterPanel;

