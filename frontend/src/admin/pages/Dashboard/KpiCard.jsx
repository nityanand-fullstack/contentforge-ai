const ACCENTS = {
  indigo: {
    bar: 'from-indigo-500 to-purple-500',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    glow: 'shadow-indigo-500/10',
  },
  emerald: {
    bar: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/10',
  },
  amber: {
    bar: 'from-amber-500 to-orange-500',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    glow: 'shadow-amber-500/10',
  },
  rose: {
    bar: 'from-rose-500 to-pink-500',
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
    glow: 'shadow-rose-500/10',
  },
};

function KpiCard({ label, value, hint, accent = 'indigo', icon: Icon }) {
  const a = ACCENTS[accent] || ACCENTS.indigo;
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${a.glow}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${a.bar} opacity-80`}
      />
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        {Icon && (
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm ${a.iconBg}`}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export default KpiCard;
