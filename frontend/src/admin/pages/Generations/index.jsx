import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { fetchGenerations } from '../../api/generations';
import { adminLogout } from '../../api/auth';
import GenerationsToolbar from './GenerationsToolbar';
import GenerationsTable from './GenerationsTable';
import GenerationDetailModal from './GenerationDetailModal';
import Pagination from './Pagination';

const PAGE_LIMIT = 20;

function GenerationsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchGenerations({
          q,
          type,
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
          err?.response?.data?.message || 'Could not load generations'
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, q ? 350 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, type, page, navigate]);

  function handleQChange(next) {
    setQ(next);
    setPage(1);
  }

  function handleTypeChange(next) {
    setType(next);
    setPage(1);
  }

  return (
    <AdminLayout title="Generations">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            All generations
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Every text and image generation produced by users.
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <GenerationsToolbar
          q={q}
          onQChange={handleQChange}
          type={type}
          onTypeChange={handleTypeChange}
          total={total}
        />

        <GenerationsTable items={items} loading={loading} onView={setDetail} />

        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <GenerationDetailModal gen={detail} onClose={() => setDetail(null)} />
    </AdminLayout>
  );
}

export default GenerationsPage;
