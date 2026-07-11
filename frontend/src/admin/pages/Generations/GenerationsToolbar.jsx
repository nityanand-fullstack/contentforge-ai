import { Search, X } from 'lucide-react';

const TYPE_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'text', label: 'Text' },
  { value: 'image', label: 'Image' },
];

function GenerationsToolbar({ q, onQChange, type, onTypeChange, total }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[260px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={q}
          onChange={(e) => onQChange(e.target.value)}
          placeholder="Search by email or prompt…"
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
        {q && (
          <button
            type="button"
            onClick={() => onQChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
        {TYPE_OPTIONS.map((opt) => {
          const active = type === opt.value;
          return (
            <button
              key={opt.value || 'all'}
              type="button"
              onClick={() => onTypeChange(opt.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
        {total.toLocaleString()} {total === 1 ? 'generation' : 'generations'}
      </span>
    </div>
  );
}

export default GenerationsToolbar;
