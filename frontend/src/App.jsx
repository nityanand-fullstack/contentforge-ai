import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RequireAuth from './components/RequireAuth';
import RedirectIfAuth from './components/RedirectIfAuth';
import AdminLogin from './admin/pages/Login';
import AdminDashboard from './admin/pages/Dashboard';
import AdminUsers from './admin/pages/Users';
import AdminPlans from './admin/pages/Plans';
import AdminTransactions from './admin/pages/Transactions';
import AdminGenerations from './admin/pages/Generations';
import RequireAdmin from './admin/components/RequireAdmin';
import RedirectIfAdmin from './admin/components/RedirectIfAdmin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/signup"
          element={
            <RedirectIfAuth>
              <Signup />
            </RedirectIfAuth>
          }
        />
        <Route
          path="/login"
          element={
            <RedirectIfAuth>
              <Login />
            </RedirectIfAuth>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/login"
          element={
            <RedirectIfAdmin>
              <AdminLogin />
            </RedirectIfAdmin>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminDashboard />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RequireAdmin>
              <AdminUsers />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/plans"
          element={
            <RequireAdmin>
              <AdminPlans />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/transactions"
          element={
            <RequireAdmin>
              <AdminTransactions />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/generations"
          element={
            <RequireAdmin>
              <AdminGenerations />
            </RequireAdmin>
          }
        />

        {/* Any unknown path (incl. typos like /dashbord) sends the
            user home — guests stay on the landing page; authed users
            can navigate to /dashboard from there. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
