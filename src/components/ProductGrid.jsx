import { ProductCard } from './ProductCard';

export function ProductGrid({ products, isFavourite, onToggleFavourite }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavourite={isFavourite(product.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  );
}
