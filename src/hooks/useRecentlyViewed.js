import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const MAX_ITEMS = 5;

export function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recentlyViewed', []);

  const addRecentlyViewed = useCallback(
    (product) => {
      setRecentlyViewed((prev) => {
        const withoutCurrent = prev.filter((p) => p.id !== product.id);
        return [product, ...withoutCurrent].slice(0, MAX_ITEMS);
      });
    },
    [setRecentlyViewed]
  );

  return { recentlyViewed, addRecentlyViewed };
}
