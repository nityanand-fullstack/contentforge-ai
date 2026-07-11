import TransactionStatTile from './TransactionStatTile';

function formatINRCompact(paise) {
  const rupees = (paise || 0) / 100;
  if (rupees >= 10_00_000) return `₹${(rupees / 1_00_000).toFixed(2)}L`;
  if (rupees >= 1000) return `₹${(rupees / 1000).toFixed(1)}K`;
  return `₹${rupees.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function TransactionStatsStrip({ stats, loading }) {
  const s = stats || {};
  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <TransactionStatTile
        label="Revenue (all-time)"
        value={formatINRCompact(s.revenue_paise)}
        hint="from paid orders"
        emphasis
        loading={loading}
      />
      <TransactionStatTile
        label="Paid"
        value={(s.paid || 0).toLocaleString('en-IN')}
        hint="successfully captured"
        dot="bg-emerald-500"
        loading={loading}
      />
      <TransactionStatTile
        label="Pending"
        value={(s.pending || 0).toLocaleString('en-IN')}
        hint="created, awaiting payment"
        dot="bg-slate-400"
        loading={loading}
      />
      <TransactionStatTile
        label="Failed"
        value={(s.failed || 0).toLocaleString('en-IN')}
        hint="cancelled or errored"
        dot="bg-rose-500"
        loading={loading}
      />
    </div>
  );
}

export default TransactionStatsStrip;
