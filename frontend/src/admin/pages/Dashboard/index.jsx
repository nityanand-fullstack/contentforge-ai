import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertTriangle, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { fetchAdminStats } from '../../api/stats';
import { adminLogout, getAdmin } from '../../api/auth';
import KpiStrip from './KpiStrip';
import RecentSignups from './RecentSignups';
import RecentPayments from './RecentPayments';

function AdminDashboard() {
  const navigate = useNavigate();
  const admin = getAdmin();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchAdminStats();
        if (cancelled) return;
        setStats(data);
      } catch (err) {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          adminLogout();
          navigate('/admin/login');
          return;
        }
        setError(
          err?.response?.data?.message || 'Could not load dashboard stats'
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <AdminLayout title="Dashboard">
      <div className="mx-auto max-w-6xl">
        {/* Hero greeting */}
        <div className="relative mb-8 overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-lg shadow-slate-900/20 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-20 -right-10 h-64 w-64 rounded-full bg-slate-500/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
              <ShieldCheck className="h-3 w-3" />
              Admin Console
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome, {admin?.name || 'Admin'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Here's what's happening on ContentForge.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-16">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
            <span className="ml-2 text-sm text-slate-500">
              Loading stats…
            </span>
          </div>
        ) : stats ? (
          <>
            <KpiStrip stats={stats} />

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <RecentSignups items={stats.recentSignups} />
              <RecentPayments items={stats.recentPayments} />
            </div>
          </>
        ) : null}
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
