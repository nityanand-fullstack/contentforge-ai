import {
  Pencil,
  Power,
  Loader2,
  CheckCircle2,
  CircleSlash,
  Sparkles,
  Star,
} from 'lucide-react';
import PlanStats from './PlanStats';
import PlanFeatureList from './PlanFeatureList';
import { formatINR } from './planFeatures';

// Visual treatment per seed plan. Admin-created plans get the neutral
// default so the card still renders nicely.
const PLAN_THEME = {
  free: {
    badge: 'Starter',
    ribbon: null,
    accent: 'from-slate-100 to-slate-50',
    ring: 'ring-slate-200',
  },
  pro: {
    badge: 'Most popular',
    ribbon: 'popular',
    accent: 'from-indigo-100 to-purple-50',
    ring: 'ring-indigo-200',
  },
  premium: {
    badge: 'Best value',
    ribbon: 'best',
    accent: 'from-amber-100 to-orange-50',
    ring: 'ring-amber-200',
  },
};

function Ribbon({ kind }) {
  if (!kind) return null;
  const label = kind === 'popular' ? 'POPULAR' : 'BEST VALUE';
  const styles =
    kind === 'popular'
      ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
      : 'bg-gradient-to-r from-amber-500 to-orange-500';
  return (
    <span
      className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm ${styles}`}
    >
      <Star className="h-2.5 w-2.5 fill-current" />
      {label}
    </span>
  );
}

function AdminPlanCard({ plan, busy, onEdit, onToggleActive }) {
  const isPaid = !!plan.is_paid;
  const isActive = !!plan.is_active;
  const isBusy = busy === plan.code;
  const theme = PLAN_THEME[plan.code?.toLowerCase()] || PLAN_THEME.free;

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${
        isActive
          ? `border-slate-200 ring-1 ring-inset ${theme.ring}`
          : 'border-slate-200 opacity-70'
      }`}
    >
      <Ribbon kind={isActive ? theme.ribbon : null} />

      {/* Hero strip with subtle gradient — gives the card visual anchor */}
      <div className={`bg-gradient-to-br ${theme.accent} px-5 pb-4 pt-5`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-md border border-white/60 bg-white/70 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur">
            {plan.code}
          </span>
          {isActive ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              Active
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <CircleSlash className="h-3 w-3" />
              Inactive
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
          {plan.name}
        </h3>
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {theme.badge}
        </p>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-3xl font-bold tracking-tight text-slate-900">
            {formatINR(plan.price_paise)}
          </span>
          {isPaid ? (
            <span className="text-sm text-slate-500">one-time</span>
          ) : (
            <span className="text-sm text-slate-500">forever</span>
          )}
        </div>

        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur">
          <Sparkles className="h-3 w-3" />
          {plan.credits} credits included
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <PlanStats plan={plan} />

        <div className="mt-4 border-t border-dashed border-slate-200 pt-3">
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
            What's included
          </p>
          <PlanFeatureList plan={plan} />
        </div>

        <div className="mt-5 flex-1" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(plan)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => onToggleActive(plan)}
            disabled={isBusy}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
              isActive
                ? 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100'
            }`}
          >
            {isBusy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Power className="h-3.5 w-3.5" />
            )}
            {isActive ? 'Disable' : 'Enable'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminPlanCard;
