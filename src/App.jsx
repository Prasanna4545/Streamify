import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import MovieList from "./components/MovieList";
import { getGenres, getPopularMovies } from "./services/movieApi";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      setError("");
      try {
        const [genreData, movieData] = await Promise.all([
          getGenres(),
          getPopularMovies(1)
        ]);
        setGenres(genreData);
        setMovies(movieData);
      } catch (fetchError) {
        setError(fetchError.message || "Failed to load movie data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const genreMap = useMemo(
    () => new Map(genres.map((genre) => [genre.id, genre.name])),
    [genres]
  );
  const movieTitles = useMemo(
    () => Array.from(new Set(movies.map((movie) => movie.title).filter(Boolean))),
    [movies]
  );

  const filteredMovies = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    const selectedGenreId = selectedGenre ? Number(selectedGenre) : null;
    const numericMinRating = Number(minRating) || 0;

    return movies.filter((movie) => {
      const matchesSearch = search
        ? movie.title.toLowerCase().includes(search)
        : true;

      const matchesGenre = selectedGenreId
        ? movie.genreIds.includes(selectedGenreId)
        : true;

      const matchesRating = (movie.rating || 0) >= numericMinRating;

      return matchesSearch && matchesGenre && matchesRating;
    });
  }, [movies, searchTerm, selectedGenre, minRating]);

  return (
    <main className="container">
      <header className="header">
        <p className="eyebrow">Movie Discovery Studio</p>
        <h1>Streamify</h1>
        <p>Browse, search, and filter movies with a faster and smarter flow.</p>
        <div className="header-meta">
          <span className="meta-pill">Total: {movies.length}</span>
          <span className="meta-pill">Showing: {filteredMovies.length}</span>
          <span className="meta-pill">Min Rating: {Number(minRating) || 0}</span>
        </div>
      </header>

      <section className="controls">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          movieTitles={movieTitles}
        />
        <FilterPanel
          genres={genres}
          selectedGenre={selectedGenre}
          minRating={minRating}
          onGenreChange={setSelectedGenre}
          onRatingChange={setMinRating}
        />
      </section>

      {isLoading && (
        <div className="status loading">
          <p>Loading movies...</p>
        </div>
      )}

      {!isLoading && error && (
        <div className="status error">
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && (
        <MovieList movies={filteredMovies} genreMap={genreMap} />
      )}
    </main>
  );
};

export default App;
