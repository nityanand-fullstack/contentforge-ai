import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import {
  fetchAdminPlans,
  createPlan,
  updatePlan,
  setPlanActive,
} from '../../api/plans';
import { adminLogout } from '../../api/auth';
import PlanGrid from './PlanGrid';
import PlanFormModal from './PlanFormModal';

function PlansPage() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyCode, setBusyCode] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Modal state. mode='create' or 'edit'. editing holds the plan
  // being edited (null when creating).
  const [modalMode, setModalMode] = useState(null);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const items = await fetchAdminPlans();
        if (!cancelled) setPlans(items);
      } catch (err) {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          adminLogout();
          navigate('/admin/login');
          return;
        }
        setError(err?.response?.data?.message || 'Could not load plans');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function flashSuccess(msg) {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 2500);
  }

  function openCreate() {
    setEditing(null);
    setModalMode('create');
  }

  function openEdit(plan) {
    setEditing(plan);
    setModalMode('edit');
  }

  function closeModal() {
    setModalMode(null);
    setEditing(null);
  }

  async function handleSubmit(payload) {
    if (modalMode === 'create') {
      const created = await createPlan(payload);
      setPlans((list) =>
        [...list, created].sort((a, b) => a.price_paise - b.price_paise)
      );
      flashSuccess(`Plan "${created.name}" created`);
    } else if (modalMode === 'edit' && editing) {
      const { code, ...patch } = payload;
      void code; // not sent on edit
      const updated = await updatePlan(editing.code, patch);
      setPlans((list) =>
        list.map((p) => (p.code === updated.code ? updated : p))
      );
      flashSuccess(`Plan "${updated.name}" updated`);
    }
    closeModal();
  }

  async function handleToggleActive(plan) {
    setBusyCode(plan.code);
    setError('');
    try {
      const updated = await setPlanActive(plan.code, !plan.is_active);
      setPlans((list) =>
        list.map((p) => (p.code === updated.code ? updated : p))
      );
      flashSuccess(
        updated.is_active
          ? `Plan "${updated.name}" enabled`
          : `Plan "${updated.name}" disabled`
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not update plan');
    } finally {
      setBusyCode(null);
    }
  }

  return (
    <AdminLayout title="Plans">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">
              {plans.length} plan{plans.length === 1 ? '' : 's'} —{' '}
              {plans.filter((p) => p.is_active).length} active
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md"
          >
            <Plus className="h-4 w-4" />
            New plan
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <PlanGrid
          plans={plans}
          loading={loading}
          busyCode={busyCode}
          onEdit={openEdit}
          onToggleActive={handleToggleActive}
        />
      </div>

      {modalMode && (
        <PlanFormModal
          key={editing?.code || 'new'}
          mode={modalMode}
          initial={editing}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </AdminLayout>
  );
}

export default PlansPage;
