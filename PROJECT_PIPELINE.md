# Streamify Implementation Pipeline

## Phase 1: Setup
1. Initialize React project files and folder structure.
2. Add Axios and environment-based API configuration.
3. Create reusable component architecture.

## Phase 2: Data Layer
1. Build `movieApi` service for:
   - fetching movies
   - fetching genres
2. Handle API/network failures and normalize error messages.

## Phase 3: UI Components
1. Create functional components:
   - `SearchBar`
   - `FilterPanel`
   - `MovieCard`
   - `MovieList`
2. Pass data and handlers through props.

## Phase 4: App Logic
1. Use `useState` + `useEffect` in `App.js`.
2. Manage:
   - movie list state
   - loading state
   - error state
   - filter state (`title`, `genre`, `rating`)
3. Add conditional rendering for loading/error/empty results.

## Phase 5: UX and Styling
1. Add responsive layout and simple clean styling.
2. Keep search/filter flow fast and readable.

## Phase 6: Run and Verify
1. Add scripts (`npm run dev`, `npm run build`).
2. Verify:
   - initial movie fetch
   - filtering by title/genre/rating
   - error and loading behavior

