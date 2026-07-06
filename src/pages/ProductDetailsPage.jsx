import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProductById } from '../api/fakeStoreApi';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';

export function ProductDetailsPage({ isFavourite, onToggleFavourite, onView }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    fetchProductById(id)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setStatus('success');
        onView(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Something went wrong');
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
    // onView is stable (comes from a useCallback-wrapped hook) so it's safe to
    // leave out here; including it would refetch on every favourites change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (status === 'loading') return <Loader label="Loading product..." />;
  if (status === 'error') return <ErrorMessage message={error} />;
  if (!product) return null;

  const favourite = isFavourite(product.id);

  return (
    <div className="product-details">
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      <div className="product-details__content">
        <div className="product-details__image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details__info">
          <span className="product-card__category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="product-details__rating">
            ★ {product.rating.rate} <small>({product.rating.count} reviews)</small>
          </p>
          <p className="product-details__price">${product.price.toFixed(2)}</p>
          <p className="product-details__description">{product.description}</p>

          <button
            type="button"
            className={`btn btn--primary ${favourite ? 'btn--favourited' : ''}`}
            onClick={() => onToggleFavourite(product)}
          >
            {favourite ? '♥ Remove from favourites' : '♡ Add to favourites'}
          </button>
        </div>
      </div>
    </div>
  );
}
