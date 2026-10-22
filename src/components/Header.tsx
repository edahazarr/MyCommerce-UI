
import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/useAuth';

function Header() {
  const { user } = useAuth();

  const isAdmin = user?.roles.includes('Admin') ?? false;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">M</span>
          <span>MyCommerce</span>
        </Link>

        <nav className="navigation" aria-label="Ana menü">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Ürünler
          </NavLink>

          {user ? (
            <>
              {isAdmin && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                >
                  Admin Paneli
                </NavLink>
              )}

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                Hesabım
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                Giriş Yap
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                Kayıt Ol
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
