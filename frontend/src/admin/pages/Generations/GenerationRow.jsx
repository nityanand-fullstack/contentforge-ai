import { Eye, Coins } from 'lucide-react';
import GenerationTypeBadge from './GenerationTypeBadge';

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

function GenerationRow({ gen, onView }) {
  const fullName = `${gen.first_name || ''} ${gen.last_name || ''}`.trim();
  return (
    <tr className="border-b border-slate-100 last:border-b-0 transition hover:bg-slate-50/70">
      <td className="px-5 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-900">
            {gen.email || '(deleted user)'}
          </p>
          <p className="truncate text-xs text-slate-500">
            {fullName || (gen.user_id ? `User #${gen.user_id}` : '—')}
          </p>
        </div>
      </td>
      <td className="px-5 py-3.5">
        <GenerationTypeBadge type={gen.type} />
      </td>
      <td className="px-5 py-3.5 max-w-md">
        <p className="line-clamp-2 text-sm text-slate-700">
          {gen.prompt}
        </p>
      </td>
      <td className="px-5 py-3.5">
        <span className="inline-flex items-center gap-1 text-sm font-mono font-semibold tabular-nums text-slate-900">
          <Coins className="h-3.5 w-3.5 text-amber-500" />
          {gen.credits_used}
        </span>
      </td>
      <td className="px-5 py-3.5 text-xs text-slate-500 whitespace-nowrap">
        {formatDate(gen.created_at)}
      </td>
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onView(gen)}
          title="View details"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
        >
          <Eye className="h-3.5 w-3.5" />
        </button>
      </td>
    </tr>
  );
}

export default GenerationRow;
