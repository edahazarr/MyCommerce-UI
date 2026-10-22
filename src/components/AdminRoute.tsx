
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/useAuth';

function AdminRoute() {
  const { user } = useAuth();

  // Kullanıcı giriş yapmamışsa
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Kullanıcı giriş yapmış ama Admin değilse
  if (!user.roles.includes('Admin')) {
    return <Navigate to="/profile" replace />;
  }

  // Kullanıcı Admin ise alt sayfayı göster
  return <Outlet />;
}

export default AdminRoute;
