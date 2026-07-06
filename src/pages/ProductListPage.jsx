import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { SortSelect } from '../components/SortSelect';
import { ProductGrid } from '../components/ProductGrid';
import { Pagination } from '../components/Pagination';
import { RecentlyViewed } from '../components/RecentlyViewed';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { EmptyState } from '../components/EmptyState';

const PAGE_SIZE = 8;

export function ProductListPage({ isFavourite, onToggleFavourite, recentlyViewed }) {
  const { products, status, error } = useProducts();

  // Search/category/sort/page live in the URL. That's what makes them
  // survive a trip to the details page and back (and the browser's
  // back/forward buttons) without any extra state management.
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'default';
  const page = Number(searchParams.get('page') || '1');

  const [searchInput, setSearchInput] = useState(search);
  const debouncedSearch = useDebounce(searchInput, 400);

  // Keep the input in sync when the URL changes from outside typing
  // (back/forward navigation, arriving fresh from a link, etc).
  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  // Push the debounced value to the URL once the user stops typing.
  useEffect(() => {
    if (debouncedSearch === search) return;
    updateParams({ search: debouncedSearch, page: '1' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  function updateParams(next) {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, val]) => {
      if (!val || val === 'all' || val === 'default') {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    });
    setSearchParams(params);
  }

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );

  const filteredAndSorted = useMemo(() => {
    let result = products;

    if (search) {
      const term = search.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(term));
    }

    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case 'rating-asc':
        result = [...result].sort((a, b) => a.rating.rate - b.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, search, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredAndSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  if (status === 'loading') {
    return <Loader label="Loading products..." />;
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="product-list-page">
      <RecentlyViewed products={recentlyViewed} />

      <div className="toolbar">
        <SearchBar value={searchInput} onChange={setSearchInput} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={(val) => updateParams({ category: val, page: '1' })}
        />
        <SortSelect value={sort} onChange={(val) => updateParams({ sort: val })} />
      </div>

      {filteredAndSorted.length === 0 ? (
        <EmptyState
          title="No products match your search"
          hint="Try a different keyword or clear the category filter."
        />
      ) : (
        <>
          <ProductGrid
            products={pageItems}
            isFavourite={isFavourite}
            onToggleFavourite={onToggleFavourite}
          />
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(next) => updateParams({ page: String(next) })}
          />
        </>
      )}
    </div>
  );
}
