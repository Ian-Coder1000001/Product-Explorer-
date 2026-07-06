import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

// Favourites are stored as an array of full product objects so the
// Favourites page can render without refetching anything, but we key
// all lookups by id so a product can never be added twice.
export function useFavourites() {
  const [favourites, setFavourites] = useLocalStorage('favourites', []);

  const isFavourite = useCallback(
    (id) => favourites.some((p) => p.id === id),
    [favourites]
  );

  const toggleFavourite = useCallback(
    (product) => {
      setFavourites((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          return prev.filter((p) => p.id !== product.id);
        }
        return [...prev, product];
      });
    },
    [setFavourites]
  );

  return { favourites, isFavourite, toggleFavourite };
}
