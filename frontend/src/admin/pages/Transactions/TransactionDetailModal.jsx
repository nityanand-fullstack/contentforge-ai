import { useEffect } from 'react';
import {
  X,
  Mail,
  Calendar,
  IndianRupee,
  Hash,
  Receipt,
  Tag,
  Trash2,
} from 'lucide-react';
import PlanBadge from '../Users/PlanBadge';
import TransactionStatusBadge from './TransactionStatusBadge';

function formatINR(paise) {
  const rupees = (paise || 0) / 100;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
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

function Field({ icon: Icon, label, children, mono }) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <div
          className={`mt-0.5 break-words text-sm text-slate-900 ${
            mono ? 'font-mono' : ''
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function TransactionDetailModal({ tx, onClose, onDelete }) {
  useEffect(() => {
    if (!tx) return;
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [tx, onClose]);

  if (!tx) return null;

  const fullName =
    `${tx.first_name || ''} ${tx.last_name || ''}`.trim() || '—';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl ring-1 ring-slate-200 sm:rounded-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Receipt className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-slate-900">
                Transaction #{tx.id}
              </p>
              <p className="text-xs text-slate-500">{fullName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-2 flex items-center gap-2">
            <PlanBadge plan={tx.plan_code} />
            <TransactionStatusBadge status={tx.status} />
          </div>

          <div className="divide-y divide-slate-100">
            <Field icon={Mail} label="User">
              {tx.email || '(deleted user)'}
            </Field>
            <Field icon={Tag} label="Plan">
              {tx.plan_code}
            </Field>
            <Field icon={IndianRupee} label="Amount">
              <span className="text-base font-semibold tabular-nums tracking-tight">
                {formatINR(tx.amount_paise)}
              </span>
            </Field>
            <Field icon={Hash} label="Razorpay order id" mono>
              {tx.razorpay_order_id || '—'}
            </Field>
            <Field icon={Hash} label="Razorpay payment id" mono>
              {tx.razorpay_payment_id || '—'}
            </Field>
            <Field icon={Calendar} label="Created">
              {formatDate(tx.created_at)}
            </Field>
            <Field icon={Calendar} label="Updated">
              {formatDate(tx.updated_at)}
            </Field>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-3.5">
          {tx.status === 'created' && onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(tx)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete pending
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionDetailModal;
