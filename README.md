# Streamify

Dynamic React movie discovery app built with Vite and TMDB API integration. Users can browse popular movies, search by title, filter by genre, and apply a minimum rating filter.

## Table of Contents
- Overview
- Features
- Tech Stack
- Requirements
- Project Flowchart
- Architecture and Data Flow
- Folder Structure
- Setup Instructions
- Environment Variables
- Available Scripts
- Validation and Filtering Logic
- Error Handling
- Responsive UI and UX Notes
- Troubleshooting
- Future Improvements

## Overview
Streamify fetches movie data from TMDB, normalizes it in a service layer, and renders an interactive UI using reusable React components.

Main user flow:
1. App loads and fetches genres + popular movies.
2. User types in search, picks suggestion, and/or applies filters.
3. UI updates instantly using memoized filtering.
4. Movie cards display poster, title, rating, genres, and overview.

## Features
- Fetches popular movies from TMDB.
- Fetches TMDB genre list and maps IDs to readable names.
- Search by movie title.
- Search validation:
  - Max 80 characters.
  - Allows letters, numbers, spaces, and basic punctuation.
- Search suggestions dropdown:
  - Appears from 1 character input.
  - Click suggestion to auto-fill search.
  - Clear button to reset search quickly.
- Filter by genre.
- Filter by minimum rating (range slider).
- Loading, error, and empty states.
- Dynamic and attractive UI redesign:
  - Hero section with live stats.
  - Animated cards and polished controls.
  - Responsive layout for desktop/tablet/mobile.

## Tech Stack
- React 18 (functional components + hooks)
- Vite 6 (bundler/dev server)
- Axios (HTTP client)
- CSS (custom theme and animations)

## Requirements

### Functional Requirements
- Display movie list from TMDB popular movies endpoint.
- Allow filtering by:
  - title text
  - genre
  - minimum rating
- Show user feedback states:
  - loading
  - API/network error
  - no matching results
- Use reusable child components and props for communication.

### Non-Functional Requirements
- Responsive design across common screen sizes.
- Clear and user-friendly messages.
- Fast filtering with `useMemo`.
- API error normalization and graceful failure.

### System Requirements
- Node.js LTS (recommended 18+)
- npm
- TMDB API key
- Modern browser (Chrome/Edge/Firefox)

## Project Flowchart
```mermaid
flowchart TD
  A[User Opens App] --> B[App.jsx useEffect]
  B --> C{Fetch Initial Data}
  C -->|Success| D[Get Genres + Popular Movies]
  C -->|Failure| E[Set Error State]
  D --> F[Store movies and genres in state]
  F --> G[Build genreMap and movieTitles with useMemo]
  G --> H[Render SearchBar + FilterPanel]
  H --> I[User Inputs Search/Genre/Rating]
  I --> J[Compute filteredMovies with useMemo]
  J --> K{Result}
  K -->|Matches Found| L[Render MovieList -> MovieCard]
  K -->|No Matches| M[Show Empty State]
  E --> N[Show Error State]
```

## Architecture and Data Flow

### Component Hierarchy
- `App.jsx`
  - `SearchBar.jsx`
  - `FilterPanel.jsx`
  - `MovieList.jsx`
    - `MovieCard.jsx`

### Data Layer
`src/services/movieApi.js`:
- `getGenres()` -> `/genre/movie/list`
- `getPopularMovies(page)` -> `/movie/popular`
- Maps raw TMDB movie objects into app-friendly shape.
- Normalizes API/network errors into readable messages.

### State Management (App)
- `movies`: fetched movie list.
- `genres`: fetched genre list.
- `searchTerm`: search input value.
- `selectedGenre`: current genre filter.
- `minRating`: slider value.
- `isLoading`: loading UI state.
- `error`: error message.

### Derived/Memoized Data
- `genreMap`: genre ID -> name mapping.
- `movieTitles`: unique list used for search suggestions.
- `filteredMovies`: final movie list after search + filters.

## Folder Structure
```text
movie_stream/
  public/
  src/
    components/
      FilterPanel.jsx
      MovieCard.jsx
      MovieList.jsx
      SearchBar.jsx
    services/
      movieApi.js
    App.jsx
    main.jsx
    styles.css
  .env
  .env.example
  index.html
  package.json
  vite.config.js
  README.md
```

## Setup Instructions
1. Clone/download this project.
2. Open terminal in project root.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create `.env` file from `.env.example`.
5. Add your TMDB API key:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```
6. Start development server:
   ```bash
   npm run dev
   ```

## Environment Variables
| Variable | Required | Description |
|---|---|---|
| `VITE_TMDB_API_KEY` | Yes | TMDB API key used for genre and popular movie endpoints |

## Available Scripts
- `npm run dev` -> start local development server.
- `npm run build` -> create production build in `dist/`.
- `npm run preview` -> preview production build locally.

## Validation and Filtering Logic

### Search Validation
Implemented in `SearchBar.jsx`:
- Rejects input over 80 characters.
- Rejects unsupported characters.
- Shows inline validation error text.

### Search Suggestions
Implemented in `SearchBar.jsx`:
- Suggestions appear when user types at least 1 character.
- Suggestions are matched from fetched movie titles.
- Clicking a suggestion sets search value.

### Filtering Pipeline
Implemented in `App.jsx`:
1. Normalize search to lowercase trimmed text.
2. Convert selected genre and rating into numeric values.
3. Keep movie only if:
   - title matches search text,
   - genre matches selected genre (if selected),
   - rating >= selected minimum rating.

## Error Handling
`movieApi.js` returns clear user-facing errors:
- Missing API key.
- 401 invalid API key.
- 429 rate limit.
- Generic API status failures.
- Network connectivity issues.

## Responsive UI and UX Notes
- Two-column controls on desktop, stacked on smaller screens.
- Movie cards use hover elevation and entry animation.
- Long movie overviews are visually clamped for clean layout.
- Header includes dynamic stats:
  - total movies loaded
  - movies matching current filters
  - selected minimum rating

## Troubleshooting

### `npm run dev` fails in PowerShell with script policy error
If you see `npm.ps1 cannot be loaded because running scripts is disabled`:
- Use:
  ```bash
  npm.cmd run dev
  ```
- Or set PowerShell policy (CurrentUser scope):
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

### Missing TMDB key
If app shows API key error:
- Ensure `.env` exists in project root.
- Ensure variable name is exactly `VITE_TMDB_API_KEY`.
- Restart dev server after editing `.env`.

### Build issues
- Run `npm install` again.
- Then run `npm run build` (or `npm.cmd run build` in restricted PowerShell).

## Future Improvements
- Pagination and infinite scroll for movie list.
- Keyboard navigation for suggestions (arrow keys + enter).
- Debounced search for larger datasets.
- Unit tests for filtering and service layer.
- End-to-end tests for critical user flows.
