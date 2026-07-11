import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import {
  fetchTransactions,
  fetchTransactionStats,
  deletePendingTransaction,
  deleteAllPendingTransactions,
} from '../../api/transactions';
import { adminLogout } from '../../api/auth';
import TransactionsToolbar from './TransactionsToolbar';
import TransactionsTable from './TransactionsTable';
import TransactionDetailModal from './TransactionDetailModal';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import TransactionStatsStrip from './TransactionStatsStrip';
import Pagination from './Pagination';

const PAGE_LIMIT = 20;

function TransactionsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [detail, setDetail] = useState(null);
  const [busyDeleteId, setBusyDeleteId] = useState(null);
  // Confirm modal target: { mode: 'single' | 'all', tx?: object }
  const [confirm, setConfirm] = useState(null);
  // Bumping `refreshTick` forces the list-loader effect to refetch
  // after a delete without us having to mutate page/q/status.
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchTransactions({
          q,
          status,
          page,
          limit: PAGE_LIMIT,
        });
        if (cancelled) return;
        setItems(data.items);
        setTotal(data.total);
        setPages(data.pages);
      } catch (err) {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          adminLogout();
          navigate('/admin/login');
          return;
        }
        setError(
          err?.response?.data?.message || 'Could not load transactions'
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, q ? 350 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, status, page, refreshTick, navigate]);

  // Stats are independent of the filters/page so they live in their
  // own effect and only refetch when a delete bumps `refreshTick`.
  useEffect(() => {
    let cancelled = false;
    setStatsLoading(true);
    fetchTransactionStats()
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch(() => {
        // Stats failure shouldn't block the table. Stay silent —
        // the strip will just show zeros.
      })
      .finally(() => {
        if (!cancelled) setStatsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshTick]);

  function flashSuccess(msg) {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 2500);
  }

  function requestDelete(tx) {
    setConfirm({ mode: 'single', tx });
  }

  function requestDeleteAll() {
    setConfirm({ mode: 'all' });
  }

  async function handleConfirm() {
    if (!confirm) return;
    if (confirm.mode === 'single' && confirm.tx) {
      setBusyDeleteId(confirm.tx.id);
      try {
        await deletePendingTransaction(confirm.tx.id);
        flashSuccess(`Pending transaction #${confirm.tx.id} deleted`);
        setDetail((d) => (d && d.id === confirm.tx.id ? null : d));
        setConfirm(null);
        setRefreshTick((t) => t + 1);
      } finally {
        setBusyDeleteId(null);
      }
    } else if (confirm.mode === 'all') {
      const { deleted } = await deleteAllPendingTransactions();
      flashSuccess(
        deleted === 0
          ? 'No pending transactions to delete'
          : `${deleted} pending transaction${deleted === 1 ? '' : 's'} deleted`
      );
      setConfirm(null);
      // If we just emptied the current page, step back if possible
      // — otherwise just refetch in place.
      setPage((p) => Math.max(1, p));
      setRefreshTick((t) => t + 1);
    }
  }

  function handleQChange(next) {
    setQ(next);
    setPage(1);
  }

  function handleStatusChange(next) {
    setStatus(next);
    setPage(1);
  }

  return (
    <AdminLayout title="Transactions">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              All transactions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Razorpay orders and payments across every user.
            </p>
          </div>
          {total > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              {total.toLocaleString()} total
            </span>
          )}
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-100 bg-rose-50/70 px-3.5 py-2.5 text-sm text-rose-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        <TransactionStatsStrip stats={stats} loading={statsLoading} />

        <TransactionsToolbar
          q={q}
          onQChange={handleQChange}
          status={status}
          onStatusChange={handleStatusChange}
          total={total}
          onClearPending={requestDeleteAll}
        />

        <TransactionsTable
          items={items}
          loading={loading}
          onView={setDetail}
          onDelete={requestDelete}
          busyId={busyDeleteId}
        />

        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <TransactionDetailModal
        tx={detail}
        onClose={() => setDetail(null)}
        onDelete={requestDelete}
      />

      <ConfirmDeleteModal
        open={!!confirm}
        title={
          confirm?.mode === 'all'
            ? 'Clear all pending transactions?'
            : 'Delete pending transaction?'
        }
        message={
          confirm?.mode === 'all'
            ? 'This will permanently remove every Razorpay order that was never paid. Paid and failed transactions are not affected. This cannot be undone.'
            : `Razorpay order #${confirm?.tx?.id} (${
                confirm?.tx?.razorpay_order_id || '—'
              }) will be removed. This cannot be undone.`
        }
        confirmLabel={
          confirm?.mode === 'all' ? 'Clear all pending' : 'Delete'
        }
        onConfirm={handleConfirm}
        onClose={() => setConfirm(null)}
      />
    </AdminLayout>
  );
}

export default TransactionsPage;
