import { Trash2, Loader2 } from 'lucide-react';
import PlanBadge from '../Users/PlanBadge';
import TransactionStatusBadge from './TransactionStatusBadge';

function formatINR(paise) {
  const rupees = (paise || 0) / 100;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(d) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return '—';
  }
}

function avatarInitial(email, firstName) {
  return (firstName?.[0] || email?.[0] || 'U').toUpperCase();
}

// Stop a button click inside the row from bubbling up to the row's
// own onClick handler (which opens the detail modal).
function stop(e) {
  e.stopPropagation();
}

function TransactionRow({ tx, onView, onDelete, busyId }) {
  const fullName = `${tx.first_name || ''} ${tx.last_name || ''}`.trim();
  const isPending = tx.status === 'created';
  const isBusyHere = busyId === tx.id;
  const idDisplay = tx.razorpay_payment_id || tx.razorpay_order_id || '—';

  return (
    <tr
      onClick={() => onView(tx)}
      className="cursor-pointer border-b border-slate-100 last:border-b-0 transition hover:bg-slate-50"
    >
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            {avatarInitial(tx.email, tx.first_name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {tx.email || '(deleted user)'}
            </p>
            <p className="truncate text-xs text-slate-500">
              {fullName || (tx.user_id ? `User #${tx.user_id}` : '—')}
            </p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5">
        <PlanBadge plan={tx.plan_code} />
      </td>
      <td className="px-5 py-3.5 text-sm font-semibold tabular-nums text-slate-900">
        {formatINR(tx.amount_paise)}
      </td>
      <td className="px-5 py-3.5">
        <TransactionStatusBadge status={tx.status} />
      </td>
      <td className="px-5 py-3.5 max-w-[220px]">
        <p
          title={idDisplay}
          className="truncate font-mono text-xs text-slate-600"
        >
          {idDisplay}
        </p>
      </td>
      <td className="px-5 py-3.5 text-xs text-slate-500 whitespace-nowrap">
        {formatDate(tx.created_at)}
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center gap-1" onClick={stop}>
          {isPending ? (
            <button
              type="button"
              onClick={() => onDelete(tx)}
              disabled={isBusyHere}
              title="Delete pending transaction"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusyHere ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" />
              )}
            </button>
          ) : (
            <span className="text-[11px] text-slate-400">—</span>
          )}
        </div>
      </td>
    </tr>
  );
}

export default TransactionRow;
