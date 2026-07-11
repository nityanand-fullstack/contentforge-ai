// Premium / data-table style: a small colored dot on a neutral pill,
// rather than fully-saturated colored pills. Keeps the table calm and
// scannable, and matches the look of Linear / Stripe dashboards.
const STATUS_CONFIG = {
  paid: { label: 'Paid', dot: 'bg-emerald-500' },
  created: { label: 'Pending', dot: 'bg-slate-400' },
  failed: { label: 'Failed', dot: 'bg-rose-500' },
};

function TransactionStatusBadge({ status }) {
  const code = (status || 'created').toLowerCase();
  const cfg = STATUS_CONFIG[code] || STATUS_CONFIG.created;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

export default TransactionStatusBadge;
