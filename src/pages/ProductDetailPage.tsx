import { Link, useParams } from 'react-router';
import type { Product } from '../types/product';
import { formatPrice } from '../utils/formatPrice';

interface ProductDetailPageProps {
  products: Product[];
  loading: boolean;
  error: string | null;
}

function ProductDetailPage({
  products,
  loading,
  error,
}: ProductDetailPageProps) {
  const { id } = useParams<{ id: string }>();

  const product = products.find(
    (item) => String(item.id) === id
  );

  if (loading) {
    return (
      <main className="page-container">
        <div className="status-panel">
          Ürün bilgileri yükleniyor...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-container">
        <div className="status-panel error" role="alert">
          Hata: {error}
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page-container">
        <div className="status-panel">
          <h2>Ürün bulunamadı.</h2>
          <p>Bu ürün mevcut olmayabilir.</p>
          <Link to="/" className="back-link">
            ← Ürünlere dön
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <Link to="/" className="back-link">
        ← Tüm ürünlere dön
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <span aria-hidden="true">📦</span>
        </div>

        <div className="detail-info">
          <span className="section-label">ÜRÜN DETAYI</span>

          <h1>{product.name}</h1>

          <p className="detail-price">
            {formatPrice(product.price)}
          </p>

          <div className="detail-stock">
            {product.stock > 0 ? (
              <span className="stock-positive">
                ✓ Stokta {product.stock} adet var
              </span>
            ) : (
              <span className="stock-negative">
                Şu anda stokta yok
              </span>
            )}
          </div>

          <div className="detail-description">
            <h2>Ürün Bilgileri</h2>

            <p>
              Ürün adı: {product.name}
            </p>

            <p>
              Fiyat: {formatPrice(product.price)}
            </p>

            <p>
              Stok miktarı: {product.stock}
            </p>
          </div>

          <button
            type="button"
            className="cart-button"
            disabled
            title="Sepet özelliği henüz geliştirilmedi"
          >
            Sepete Ekle — Yakında
          </button>

          <p className="detail-note">
            Sepet işlemlerini sonraki geliştirme
            aşamalarında ekleyeceğiz.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;
