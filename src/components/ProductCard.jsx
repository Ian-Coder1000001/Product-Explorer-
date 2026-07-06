import { Link } from 'react-router-dom';

export function ProductCard({ product, isFavourite, onToggleFavourite }) {
  return (
    <article className="product-card">
      <button
        type="button"
        className={`favourite-btn ${isFavourite ? 'favourite-btn--active' : ''}`}
        onClick={() => onToggleFavourite(product)}
        aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        aria-pressed={isFavourite}
      >
        {isFavourite ? '♥' : '♡'}
      </button>

      <Link to={`/products/${product.id}`} className="product-card__link">
        <div className="product-card__image">
          <img src={product.image} alt={product.title} loading="lazy" />
        </div>
        <div className="product-card__body">
          <span className="product-card__category">{product.category}</span>
          <h3 className="product-card__title">{product.title}</h3>
          <div className="product-card__meta">
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            <span className="product-card__rating">
              ★ {product.rating?.rate ?? '—'}
              <small> ({product.rating?.count ?? 0})</small>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
