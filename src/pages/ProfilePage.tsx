
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/useAuth';
function ProfilePage() {
  const navigate = useNavigate();

  const {
    user,
    signOut,
    renewSession,
    verifySession,
  } = useAuth();

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleVerify() {
    setBusy(true);
    setError('');
    setMessage('');

    try {
      await verifySession();
      setMessage('AUTH oturumu başarıyla doğruladı.');
    } catch {
      setError(
        'Token doğrulanamadı. Süresi dolmuş olabilir.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleRefresh() {
    setBusy(true);
    setError('');
    setMessage('');

    try {
      await renewSession();
      setMessage('Yeni token çifti başarıyla alındı.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Token yenilenemedi.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setError('');
    setMessage('');

    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch {
      setError(
        'Sunucudaki çıkış isteği tamamlanamadı. Yerel oturum kapatıldı.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page-container">
      <section className="profile-card">
        <span className="section-label">HESABIM</span>

        <h1>Hoş Geldiniz!</h1>

        <p>
          Bu ekran yalnızca giriş yapmış kullanıcılar
          için görüntülenir.
        </p>

        <div className="profile-info">
          <p>
            <strong>E-posta:</strong> {user?.email}
          </p>

          <p>
            <strong>Rol:</strong>{' '}
            {user?.roles.join(', ') || 'Belirlenemedi'}
          </p>
        </div>

        <p className="profile-note">
          Rol bilgisi ekranda gösterilmek için JWT içinden
          okunmuştur. Gerçek izin kontrollerini backend yapar.
        </p>

        <div className="profile-actions">
          <button
            type="button"
            onClick={handleVerify}
            disabled={busy}
          >
            Oturumu Doğrula
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={busy}
          >
            Token Yenile
          </button>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
            disabled={busy}
          >
            Çıkış Yap
          </button>
        </div>

        {message && (
          <p className="auth-success" role="status">
            {message}
          </p>
        )}

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;
