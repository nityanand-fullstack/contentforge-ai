import { Navigate } from 'react-router-dom';
import { isAdminAuthenticated } from '../api/auth';

function RedirectIfAdmin({ children }) {
  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}

export default RedirectIfAdmin;
