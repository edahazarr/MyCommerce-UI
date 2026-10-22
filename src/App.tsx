
import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router';

import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

import { getProducts } from './services/productService';
import type { Product } from './types/product';

import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const data = await getProducts();

        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Beklenmeyen bir hata oluştu.'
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

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              products={products}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetailPage
              products={products}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/profile"
            element={<ProfilePage />}
          />
        </Route>

        <Route element={<AdminRoute />}>
          <Route
            path="/admin"
            element={<AdminPage />}
          />
        </Route>

        <Route
          path="*"
          element={
            <main className="page-container">
              <div className="status-panel">
                <h2>Sayfa bulunamadı.</h2>

                <Link to="/" className="back-link">
                  Ana sayfaya dön
                </Link>
              </div>
            </main>
          }
        />
      </Routes>

      <footer className="footer">
        © {new Date().getFullYear()} MyCommerce
      </footer>
    </div>
  );
}

export default App;
