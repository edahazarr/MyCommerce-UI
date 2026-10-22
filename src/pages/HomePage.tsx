import { useMemo, useState } from 'react';
import type { Product } from '../types/product';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  products: Product[];
  loading: boolean;
  error: string | null;
}

type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'name';

function HomePage({
  products,
  loading,
  error,
}: HomePageProps) {
  const [search, setSearch] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLocaleLowerCase('tr-TR')
        .includes(search.trim().toLocaleLowerCase('tr-TR'));

      const matchesStock =
        !onlyInStock || product.stock > 0;

      return matchesSearch && matchesStock;
    });

    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sortBy === 'name') {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name, 'tr-TR')
      );
    }

    return result;
  }, [products, search, onlyInStock, sortBy]);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            MYCOMMERCE KOLEKSİYONU
          </span>

          <h1>
            Teknolojiyi <span>Keşfet.</span>
          </h1>

          <p>
            İhtiyacın olan ürünleri kolayca bul,
            incele ve karşılaştır.
          </p>

          <a href="#products" className="hero-button">
            Ürünleri Keşfet →
          </a>
        </div>
      </section>

      <main className="page-container" id="products">
        <div className="section-heading">
          <div>
            <span className="section-label">KATALOG</span>
            <h2>Ürünlerimiz</h2>
          </div>

          {!loading && !error && (
            <p className="result-count">
              {visibleProducts.length} ürün gösteriliyor
            </p>
          )}
        </div>

        <div className="filters">
          <label className="search-field">
            <span className="visually-hidden">
              Ürün adıyla ara
            </span>

            <input
              type="search"
              placeholder="Ürün adıyla ara..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <label className="stock-filter">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(event) =>
                setOnlyInStock(event.target.checked)
              }
            />

            <span>Sadece stoktakiler</span>
          </label>

          <label className="sort-field">
            <span className="visually-hidden">
              Ürünleri sırala
            </span>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as SortOption)
              }
            >
              <option value="default">Varsayılan sıralama</option>
              <option value="price-asc">Fiyat: Artan</option>
              <option value="price-desc">Fiyat: Azalan</option>
              <option value="name">İsim: A-Z</option>
            </select>
          </label>
        </div>

        {loading && (
          <div className="status-panel">
            Ürünler yükleniyor...
          </div>
        )}

        {error && (
          <div className="status-panel error" role="alert">
            Hata: {error}
          </div>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="status-panel">
            Aradığın kriterlere uygun ürün bulunamadı.
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default HomePage;
