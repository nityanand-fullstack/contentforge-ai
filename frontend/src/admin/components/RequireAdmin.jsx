import { Navigate, useLocation } from 'react-router-dom';
import { isAdminAuthenticated, adminLogout } from '../api/auth';

function RequireAdmin({ children }) {
  const location = useLocation();
  if (!isAdminAuthenticated()) {
    adminLogout();
    return (
      <Navigate to="/admin/login" state={{ from: location.pathname }} replace />
    );
  }
  return children;
}

export default RequireAdmin;
