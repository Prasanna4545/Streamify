const MovieCard = ({ movie, genreMap }) => {
  const genreNames = movie.genreIds
    .map((genreId) => genreMap.get(genreId))
    .filter(Boolean)
    .join(", ");

  return (
    <article className="movie-card">
      {movie.posterPath ? (
        <img src={movie.posterPath} alt={`${movie.title} poster`} />
      ) : (
        <div className="poster-placeholder">No Poster</div>
      )}
      <div className="movie-card__content">
        <h3>{movie.title}</h3>
        <p className="movie-rating">Rating: {movie.rating?.toFixed(1) ?? "N/A"}</p>
        <p className="movie-genres">{genreNames || "Genre unavailable"}</p>
        <p className="movie-overview">
          {movie.overview || "No description available for this movie."}
        </p>
      </div>
    </article>
  );
};

export default MovieCard;

