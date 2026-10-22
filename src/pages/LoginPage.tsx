
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { useAuth } from '../context/useAuth';
function LoginPage() {
  const navigate = useNavigate();
  const { user, signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError('');

    try {
      await signIn(email.trim(), password);
      navigate('/profile', { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Giriş yapılamadı.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <span className="section-label">MYCOMMERCE HESAP</span>

        <h1>Giriş Yap</h1>

        <p className="auth-description">
          Hesabına giriş yaparak MyCommerce'i kullan.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">
            E-posta
          </label>

          <input
            id="login-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@example.com"
            required
          />

          <label htmlFor="login-password">
            Şifre
          </label>

          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <p className="auth-footer">
          Hesabın yok mu? <Link to="/register">Kayıt Ol</Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
