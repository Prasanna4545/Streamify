import MovieCard from "./MovieCard";

const MovieList = ({ movies, genreMap }) => {
  if (!movies.length) {
    return (
      <div className="empty-state">
        <p>No movies match your filters. Try a different search.</p>
      </div>
    );
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
      ))}
    </section>
  );
};

export default MovieList;

