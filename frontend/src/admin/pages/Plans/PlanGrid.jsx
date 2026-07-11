import { Loader2, Package } from 'lucide-react';
import AdminPlanCard from './AdminPlanCard';

function PlanGrid({ plans, loading, busyCode, onEdit, onToggleActive }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-16">
        <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
        <span className="ml-2 text-sm text-slate-500">Loading plans…</span>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 ring-1 ring-inset ring-indigo-100">
          <Package className="h-5 w-5 text-indigo-500" />
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">
          No plans yet
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Click "New plan" to add your first one.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <AdminPlanCard
          key={p.code}
          plan={p}
          busy={busyCode}
          onEdit={onEdit}
          onToggleActive={onToggleActive}
        />
      ))}
    </div>
  );
}

export default PlanGrid;
