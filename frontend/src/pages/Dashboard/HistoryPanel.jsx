import { Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import HistoryRow from './HistoryRow';

function HistoryPanel({ history, onPick }) {
  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        title="History"
        subtitle="Your past generations. Click any item to preview it."
      />
      <div className="rounded-2xl border border-slate-200 bg-white">
        {history.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">
              No generations yet. Try generating some text or an image.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {history.map((item) => (
              <HistoryRow key={item.id} item={item} onPick={onPick} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default HistoryPanel;
