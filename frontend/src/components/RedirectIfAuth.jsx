import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../api/auth';

// Wraps /login and /signup so that already-authenticated users
// can't see the auth forms — they go straight to the dashboard.
function RedirectIfAuth({ children }) {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default RedirectIfAuth;
