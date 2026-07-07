# Product Explorer

A small React app for browsing products from the [Fake Store API](https://fakestoreapi.com), built as a take-home assignment.

## Stack

- React 19 (functional components + hooks only)
- React Router v7
- Vite
- Plain CSS (no UI framework)

## Setup

```bash
npm install
npm run dev
```

Opens on `http://localhost:5173`. No environment variables or API keys needed — Fake Store API is public.

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # oxlint
```

## Features

- Product grid with image, title, category, price and rating.
- Loading and error states for the initial fetch, with a retry button on error.
- Search by title (debounced 400ms).
- Filter by category (categories are derived from the fetched products).
- Sort by price and rating, both directions.
- Pagination (8 items per page).
- Product details page (`/products/:id`) via React Router.
- Favourites: toggle from the grid or the details page, persisted in `localStorage`, no duplicates.
- Recently viewed: last 5 unique products visited, persisted across refreshes, shown above the grid on the list page.
- Search term / category / sort order / page persist through the URL, so they survive navigating to a product and back (including browser back/forward).
- Empty state when a search/filter combination returns nothing.
- Responsive layout (grid collapses, details page stacks on mobile).
- Dark mode toggle, persisted in `localStorage`.

## Folder structure

```
src/
  api/            fetch wrappers for the Fake Store API
  components/     presentational, reusable pieces (card, grid, search bar, etc.)
  hooks/          useProducts, useFavourites, useRecentlyViewed, useLocalStorage, useDebounce
  pages/          route-level components (list, details, favourites, 404)
  App.jsx         routes + shared state wiring
  main.jsx        entry point, router setup
```

## Design decisions / assumptions

- **No global state library.** Favourites and recently-viewed are only needed in a couple of places, so they're plain hooks lifted to `App.jsx` and passed down as props. Context or Redux would be overkill here.
- **Filters live in the URL**, not in component state or Context. This was the simplest way to satisfy "persist search/category/sort when navigating away and back" — it comes for free with `useSearchParams`, and it also means a filtered/sorted view is shareable via URL and works with the browser's back button.
- **All products are fetched once** on the list page and filtered/sorted/paginated on the client. The Fake Store API doesn't support query params for search or sorting, and with ~20 products total there's no real performance cost to doing it client-side.
- **Favourites store the full product object**, not just the id. This keeps the Favourites page simple (no refetching), at the cost of slightly stale data if a product's price changes — acceptable for this API, which is static.
- **Categories are derived from the fetched product list** rather than calling the separate `/products/categories` endpoint, to avoid a second request for something we already have.
- Assumed "pagination or infinite scrolling" meant either is acceptable — went with numbered pagination since it plays more predictably with the URL-based persistence than an infinite scroll would.

## Challenges

- Keeping the search input responsive while debouncing, without fighting the URL as the source of truth. Solved by keeping a local `searchInput` state for what's typed, syncing it from the URL param when the URL changes externally (e.g. back button), and only pushing to the URL after the debounce fires.
- Fake Store API's rating field is nested (`rating.rate`, `rating.count`) and not present on every response the same way, so display code guards against it being undefined.

## What I'd improve with another day

- Add unit tests (React Testing Library) for the filtering/sorting logic and the favourites hook — that logic is pure enough to test well in isolation.
- Add a skeleton loading state per-card instead of a single full-page spinner.
- Cache the product list (e.g. with a simple in-memory or `sessionStorage` cache) so returning to the list page from details doesn't feel like it "starts over" — currently harmless since the fetch is fast, but would matter with a slower API.
- Add a proper error boundary around routes.
- Category filter currently resets to page 1 but doesn't clear a search term that no longer matches anything in that category — could cross-validate filters against each other more explicitly.
# Product-Explorer-
