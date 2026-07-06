import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/fakeStoreApi';

// The Fake Store API has no server-side search/filter/pagination, so we
// fetch the full list once and do all of that on the client.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus('loading');
      try {
        const data = await fetchProducts();
        if (!cancelled) {
          setProducts(data);
          setStatus('success');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong');
          setStatus('error');
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, status, error };
}
