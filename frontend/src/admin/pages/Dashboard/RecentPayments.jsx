import { Receipt, IndianRupee } from 'lucide-react';
import PlanBadge from '../Users/PlanBadge';

function formatINR(paise) {
  const rupees = (paise || 0) / 100;
  return `₹${rupees.toFixed(0)}`;
}

function formatRelative(d) {
  if (!d) return '';
  const then = new Date(d).getTime();
  if (isNaN(then)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (diffSec < 60) return 'just now';
  const m = Math.floor(diffSec / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(d).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
  });
}

function RecentPayments({ items }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Receipt className="h-3.5 w-3.5" />
          </span>
          <h3 className="text-base font-semibold text-slate-900">
            Recent payments
          </h3>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <IndianRupee className="mx-auto h-6 w-6 text-slate-300" />
          <p className="mt-2 text-sm text-slate-500">No payments yet.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-50/60"
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm">
                <IndianRupee className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900">
                  {t.email || '(deleted user)'}
                </p>
                <p className="truncate text-xs text-slate-500 font-mono">
                  {t.razorpay_payment_id || '—'}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-2">
                  <PlanBadge plan={t.plan_code} />
                  <span className="text-sm font-bold text-slate-900">
                    {formatINR(t.amount_paise)}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {formatRelative(t.created_at)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentPayments;
