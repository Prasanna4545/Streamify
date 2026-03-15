import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000
});

const ensureApiKey = () => {
  if (!API_KEY) {
    throw new Error(
      "Missing TMDB API key. Add VITE_TMDB_API_KEY to your .env file."
    );
  }
};

const mapMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  overview: movie.overview,
  posterPath: movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null,
  rating: movie.vote_average,
  genreIds: movie.genre_ids || []
});

const normalizeError = (error) => {
  if (error.response?.status === 401) {
    return "Invalid API key. Please verify your TMDB key.";
  }
  if (error.response?.status === 429) {
    return "Too many requests. Please try again in a moment.";
  }
  if (error.response) {
    return `API error (${error.response.status}). Could not fetch movies.`;
  }
  if (error.request) {
    return "Network error. Check your internet connection and try again.";
  }
  return error.message || "Unexpected error occurred.";
};

export const getGenres = async () => {
  ensureApiKey();
  try {
    const response = await tmdbClient.get("/genre/movie/list", {
      params: {
        api_key: API_KEY
      }
    });
    return response.data.genres || [];
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export const getPopularMovies = async (page = 1) => {
  ensureApiKey();
  try {
    const response = await tmdbClient.get("/movie/popular", {
      params: {
        api_key: API_KEY,
        page
      }
    });
    return (response.data.results || []).map(mapMovie);
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

