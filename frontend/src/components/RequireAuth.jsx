import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated, logout } from '../api/auth';

function RequireAuth({ children }) {
  const location = useLocation();
  if (!isAuthenticated()) {
    // Wipe any stale/expired token + cached user so the next login
    // starts clean.
    logout();
    return (
      <Navigate to="/login" state={{ from: location.pathname }} replace />
    );
  }
  return children;
}

export default RequireAuth;
