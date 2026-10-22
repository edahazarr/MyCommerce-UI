import { Link } from 'react-router';
import type { Product } from '../types/product';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const inStock = product.stock > 0;

  return (
    <article className="product-card">
      <div className="product-visual">
        <span className="product-symbol">📦</span>

        <span
          className={
            inStock
              ? 'stock-badge available'
              : 'stock-badge unavailable'
          }
        >
          {inStock ? 'Stokta' : 'Tükendi'}
        </span>
      </div>

      <div className="product-content">
        <h3 className="product-name">
          {product.name}
        </h3>

        <p className="product-price">
          {formatPrice(product.price)}
        </p>

        <p className="stock-text">
          {inStock
            ? `${product.stock} adet mevcut`
            : 'Şu anda stokta yok'}
        </p>

        <Link
          className="detail-button"
          to={`/products/${encodeURIComponent(String(product.id))}`}
        >
          Ürünü İncele
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
