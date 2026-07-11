import {
  Image as ImageIcon,
  FileText,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { formatIST } from '../../utils/formatIST';

function HistoryRow({ item, onPick }) {
  const isImage = item.type === 'image';
  const Icon = isImage ? ImageIcon : FileText;
  const date = formatIST(item.created_at);
  const typeLabel = isImage ? 'Image' : 'Text';

  return (
    <li>
      <button
        type="button"
        onClick={() => onPick(item)}
        title={item.prompt}
        className="group flex h-[76px] w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-slate-50/80"
      >
        {/* Type icon */}
        <div
          className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${
            isImage
              ? 'bg-rose-50 text-rose-600 ring-rose-100'
              : 'bg-emerald-50 text-emerald-600 ring-emerald-100'
          }`}
        >
          <Icon className="h-4 w-4" />
        </div>

        {/* Type pill + truncated prompt */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`inline-flex flex-shrink-0 items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                isImage
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-emerald-50 text-emerald-600'
              }`}
            >
              {typeLabel}
            </span>
            <p className="truncate text-sm font-medium text-slate-900">
              {item.prompt}
            </p>
          </div>
          {/* Mobile-only meta line */}
          <p className="flex items-center gap-1.5 truncate text-[11px] text-slate-500 sm:hidden">
            <Clock className="h-3 w-3 flex-shrink-0 text-slate-400" />
            <span>{date}</span>
          </p>
        </div>

        {/* Generation time block — desktop */}
        <div className="hidden flex-shrink-0 flex-col items-end gap-0.5 sm:flex">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Generated
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-slate-600">
            <Clock className="h-3 w-3 text-slate-400" />
            {date}
          </span>
        </div>

        {/* Credits */}
        <span className="hidden flex-shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 md:inline">
          {item.credits_used} cr
        </span>

        <ChevronRight className="h-4 w-4 flex-shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500" />
      </button>
    </li>
  );
}

export default HistoryRow;
