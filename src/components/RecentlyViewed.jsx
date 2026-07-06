import { Link } from 'react-router-dom';

export function RecentlyViewed({ products }) {
  if (!products.length) return null;

  return (
    <section className="recently-viewed">
      <h2>Recently Viewed</h2>
      <div className="recently-viewed__row">
        {products.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`} className="recently-viewed__item">
            <img src={product.image} alt={product.title} loading="lazy" />
            <span>{product.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
