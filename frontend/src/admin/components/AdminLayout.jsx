import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAdminMe, getAdmin, adminLogout } from '../api/auth';
import AdminSidebar from './AdminSidebar';
import AdminTopHeader from './AdminTopHeader';

function AdminLayout({ title, children }) {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(getAdmin());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me = await fetchAdminMe();
        if (cancelled) return;
        setAdmin(me);
        localStorage.setItem('cf_admin_user', JSON.stringify(me));
      } catch (err) {
        if (err?.response?.status === 401) {
          adminLogout();
          navigate('/admin/login');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function handleLogout() {
    adminLogout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        admin={admin}
        onLogout={handleLogout}
      />

      <div className="lg:pl-72">
        <AdminTopHeader
          title={title}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className="px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
