import { Loader2 } from 'lucide-react';

// A single KPI tile used in the Transactions stats strip. Kept
// intentionally minimal — white card, thin slate ring, optional small
// colored dot for the metric's status hue. No gradients, no icon
// backgrounds.
function TransactionStatTile({
  label,
  value,
  hint,
  dot,
  loading,
  emphasis = false,
}) {
  return (
    <div
      className={`relative rounded-xl border bg-white px-4 py-3.5 transition hover:border-slate-300 ${
        emphasis ? 'border-slate-300 ring-1 ring-slate-200' : 'border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        {dot && (
          <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden />
        )}
      </div>
      <div className="mt-1.5 flex items-baseline gap-2">
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin text-slate-300" />
        ) : (
          <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {value}
          </p>
        )}
      </div>
      {hint && (
        <p className="mt-0.5 text-[11px] text-slate-500 truncate">{hint}</p>
      )}
    </div>
  );
}

export default TransactionStatTile;
