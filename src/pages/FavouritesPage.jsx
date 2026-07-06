import { ProductGrid } from '../components/ProductGrid';
import { EmptyState } from '../components/EmptyState';

export function FavouritesPage({ favourites, isFavourite, onToggleFavourite }) {
  if (favourites.length === 0) {
    return (
      <EmptyState
        title="No favourites yet"
        hint="Tap the heart on any product to save it here."
      />
    );
  }

  return (
    <div className="favourites-page">
      <h1>Your Favourites</h1>
      <ProductGrid
        products={favourites}
        isFavourite={isFavourite}
        onToggleFavourite={onToggleFavourite}
      />
    </div>
  );
}
