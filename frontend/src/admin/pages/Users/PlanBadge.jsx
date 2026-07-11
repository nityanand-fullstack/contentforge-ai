// Free → neutral, Pro → brand indigo, Premium → dark inverted slate
// (top tier without resorting to gold/amber).
const PLAN_STYLES = {
  free: 'border-slate-200 bg-slate-50 text-slate-600',
  pro: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  premium: 'border-slate-900 bg-slate-900 text-white',
};

function PlanBadge({ plan }) {
  const code = (plan || 'free').toLowerCase();
  const styles = PLAN_STYLES[code] || PLAN_STYLES.free;
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider ${styles}`}
    >
      {code}
    </span>
  );
}

export default PlanBadge;
