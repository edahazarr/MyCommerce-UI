
import { useEffect, useState, type FormEvent } from 'react';

import { useAuth } from '../context/useAuth';
import { getProducts } from '../services/productService';

import {
  createProduct,
  updateProduct,
  deleteProduct,
  type ProductInput,
} from '../services/adminProductService';

import type { Product } from '../types/product';
import { formatPrice } from '../utils/formatPrice';

function AdminPage() {
  const { accessToken } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // null ise yeni ürün ekliyoruz.
  // Doluysa mevcut ürünü düzenliyoruz.
  const [editingId, setEditingId] = useState<
    number | string | null
  >(null);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        const data = await getProducts();

        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Ürünler yüklenemedi.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  const totalProducts = products.length;

  const inStockProducts = products.filter(
    (product) => product.stock > 0
  ).length;

  const outOfStockProducts =
    totalProducts - inStockProducts;

  function resetForm() {
    setEditingId(null);
    setName('');
    setPrice('');
    setStock('');
  }

  function startEditing(product: Product) {
    setEditingId(product.id);
    setName(product.name);
    setPrice(String(product.price));
    setStock(String(product.stock));

    setError('');
    setMessage('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  async function reloadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError('');
    setMessage('');

    if (!accessToken) {
      setError('İşlem için giriş yapmalısın.');
      return;
    }

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (!name.trim()) {
      setError('Ürün adı boş olamaz.');
      return;
    }

    if (
      price.trim() === '' ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0
    ) {
      setError('Geçerli ve sıfırdan büyük bir fiyat gir.');
      return;
    }

    if (
      stock.trim() === '' ||
      !Number.isInteger(parsedStock) ||
      parsedStock < 0
    ) {
      setError('Stok, sıfır veya pozitif tam sayı olmalıdır.');
      return;
    }

    const input: ProductInput = {
      name: name.trim(),
      price: parsedPrice,
      stock: parsedStock,
    };

    const isEditing = editingId !== null;

    setBusy(true);

    try {
      if (isEditing) {
        await updateProduct(
          editingId,
          input,
          accessToken
        );
      } else {
        await createProduct(
          input,
          accessToken
        );
      }

      resetForm();

      // İşlem sonrası güncel ürün listesini al.
      await reloadProducts();

      setMessage(
        isEditing
          ? 'Ürün başarıyla güncellendi.'
          : 'Ürün başarıyla oluşturuldu.'
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ürün işlemi sırasında hata oluştu.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(product: Product) {
    if (busy) return;

    // Silme işlemi geri alınamayabilir.
    const confirmed = window.confirm(
      `"${product.name}" ürününü silmek istiyor musun?`
    );

    if (!confirmed) return;

    setError('');
    setMessage('');

    if (!accessToken) {
      setError('İşlem için giriş yapmalısın.');
      return;
    }

    setBusy(true);

    try {
      await deleteProduct(
        product.id,
        accessToken
      );

      if (editingId === product.id) {
        resetForm();
      }

      await reloadProducts();

      setMessage('Ürün başarıyla silindi.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ürün silinemedi.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-container">
      <div className="admin-heading">
        <span className="section-label">
          YÖNETİM PANELİ
        </span>

        <h1>Ürün Yönetimi</h1>

        <p>
          Ürünleri oluşturabilir, güncelleyebilir
          ve silebilirsin.
        </p>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <span>Toplam Ürün</span>
          <strong>{totalProducts}</strong>
        </div>

        <div className="stat-card">
          <span>Stoktaki Ürün</span>
          <strong>{inStockProducts}</strong>
        </div>

        <div className="stat-card">
          <span>Stokta Olmayan</span>
          <strong>{outOfStockProducts}</strong>
        </div>
      </div>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      {message && (
        <p className="auth-success" role="status">
          {message}
        </p>
      )}

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>
            {editingId !== null
              ? 'Ürün Düzenle'
              : 'Yeni Ürün Ekle'}
          </h2>
        </div>

        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >
          <label>
            Ürün Adı
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Kablosuz Mouse"
              required
              maxLength={200}
            />
          </label>

          <label>
            Fiyat (TL)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="750"
              required
            />
          </label>

          <label>
            Stok
            <input
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="20"
              required
            />
          </label>

          <div className="admin-form-actions">
            <button
              type="submit"
              className="admin-primary-button"
              disabled={busy}
            >
              {busy
                ? 'İşlem yapılıyor...'
                : editingId !== null
                  ? 'Değişiklikleri Kaydet'
                  : 'Ürün Ekle'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="admin-secondary-button"
                disabled={busy}
                onClick={resetForm}
              >
                İptal
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>Mevcut Ürünler</h2>
          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => {
              setError('');
              void reloadProducts().catch((err: unknown) =>
                setError(
                  err instanceof Error
                    ? err.message
                    : 'Liste yenilenemedi.'
                )
              );
            }}
            disabled={busy || loading}
          >
            Listeyi Yenile
          </button>
        </div>

        {loading ? (
          <p>Ürünler yükleniyor...</p>
        ) : products.length === 0 ? (
          <p>Henüz ürün bulunamadı.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ürün</th>
                  <th>Fiyat</th>
                  <th>Stok</th>
                  <th>İşlemler</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>

                    <td>
                      {formatPrice(product.price)}
                    </td>

                    <td>{product.stock}</td>

                    <td>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          onClick={() =>
                            startEditing(product)
                          }
                          disabled={busy}
                        >
                          Düzenle
                        </button>

                        <button
                          type="button"
                          className="admin-delete-button"
                          onClick={() =>
                            void handleDelete(product)
                          }
                          disabled={busy}
                        >
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminPage;
