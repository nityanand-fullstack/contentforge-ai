import { Coins } from 'lucide-react';

function ActionCard({ title, description, icon: Icon, cost, gradient, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent hover:shadow-xl"
    >
      <div
        aria-hidden="true"
        className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-30`}
      />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg ring-1 ring-white/30`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
            <Coins className="h-3 w-3" />
            {cost} cr
          </span>
        </div>
        <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          {description}
        </p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition group-hover:gap-2.5 group-hover:text-indigo-700">
          Start now
          <span aria-hidden="true">→</span>
        </p>
      </div>
    </button>
  );
}

export default ActionCard;
