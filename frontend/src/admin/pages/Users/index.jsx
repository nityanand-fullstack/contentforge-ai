import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import {
  fetchUsers,
  setUserBlocked,
  setUserCredits,
} from '../../api/users';
import { adminLogout } from '../../api/auth';
import UsersToolbar from './UsersToolbar';
import UsersTable from './UsersTable';
import Pagination from './Pagination';
import UserDetailModal from './UserDetailModal';
import CreditsModal from './CreditsModal';

const PAGE_LIMIT = 20;

function UsersPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [detailUser, setDetailUser] = useState(null);
  const [creditsUser, setCreditsUser] = useState(null);

  // Refetch whenever search or page changes. Search is debounced 350ms
  // so we don't hit the API on every keystroke.
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchUsers({ q, page, limit: PAGE_LIMIT });
        if (cancelled) return;
        setUsers(data.items);
        setTotal(data.total);
        setPages(data.pages);
      } catch (err) {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          adminLogout();
          navigate('/admin/login');
          return;
        }
        setError(err?.response?.data?.message || 'Could not load users');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, q ? 350 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, page, navigate]);

  // When the user types a new search, reset to page 1 in the same
  // setter call instead of a separate effect (avoids cascading renders).
  function handleSearchChange(next) {
    setQ(next);
    setPage(1);
  }

  function flashSuccess(msg) {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 2500);
  }

  async function handleToggleBlock(user) {
    setBusyId(user.id);
    setError('');
    try {
      const updated = await setUserBlocked(user.id, !user.is_blocked);
      setUsers((list) =>
        list.map((u) => (u.id === updated.id ? updated : u))
      );
      flashSuccess(
        updated.is_blocked
          ? `${updated.email} is now blocked`
          : `${updated.email} is now active`
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not update user');
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveCredits(newCredits) {
    if (!creditsUser) return;
    const updated = await setUserCredits(creditsUser.id, newCredits);
    setUsers((list) => list.map((u) => (u.id === updated.id ? updated : u)));
    flashSuccess(`Credits for ${updated.email} set to ${updated.credits}`);
    setCreditsUser(null);
  }

  return (
    <AdminLayout title="Users">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            All users
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            View, block, and adjust credits for any user.
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        <UsersToolbar value={q} onChange={handleSearchChange} total={total} />

        <UsersTable
          users={users}
          loading={loading}
          busyId={busyId}
          onView={setDetailUser}
          onToggleBlock={handleToggleBlock}
          onEditCredits={setCreditsUser}
        />

        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <UserDetailModal user={detailUser} onClose={() => setDetailUser(null)} />
      {creditsUser && (
        <CreditsModal
          key={creditsUser.id}
          user={creditsUser}
          onClose={() => setCreditsUser(null)}
          onSave={handleSaveCredits}
        />
      )}
    </AdminLayout>
  );
}

export default UsersPage;
