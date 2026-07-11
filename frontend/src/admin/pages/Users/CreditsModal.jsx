import { useEffect, useState } from 'react';
import { X, Loader2, ArrowRight, Minus, Plus } from 'lucide-react';

function CreditsModal({ user, onClose, onSave }) {
  // Parent uses key={user.id} so this remounts on user change → fresh
  // initial value from props, no reset effect needed.
  const [value, setValue] = useState(String(user.credits ?? 0));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const newCredits = Number(value);
  const validNumber = Number.isFinite(newCredits) && newCredits >= 0;
  const delta = validNumber ? newCredits - user.credits : 0;
  const unchanged = validNumber && delta === 0;

  function adjust(diff) {
    const n = Number(value) || 0;
    const next = Math.max(0, n + diff);
    setValue(String(next));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!validNumber) {
      setError('Credits must be a non-negative number.');
      return;
    }
    if (newCredits > 1_000_000) {
      setError('Maximum is 1,000,000 credits.');
      return;
    }
    setSubmitting(true);
    try {
      await onSave(Math.floor(newCredits));
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not update credits.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <form
        onSubmit={handleSubmit}
        className="relative flex w-full max-w-md flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div className="min-w-0">
            <h3 className="text-base font-semibold tracking-tight text-slate-900">
              Edit credits
            </h3>
            <p className="mt-0.5 truncate text-sm text-slate-500">
              {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 -mt-1 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Current → New visualisation */}
        <div className="px-6 pt-6">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                Current
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
                {user.credits}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <div className="text-right">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                New
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
                {validNumber ? newCredits : '—'}
              </p>
            </div>
          </div>

          {/* Delta indicator */}
          {validNumber && !unchanged && (
            <p
              className={`mt-2 text-center text-xs font-medium ${
                delta > 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {delta > 0 ? '+' : ''}
              {delta} credits {delta > 0 ? 'added' : 'removed'}
            </p>
          )}
          {unchanged && (
            <p className="mt-2 text-center text-xs text-slate-400">
              No change
            </p>
          )}
        </div>

        {/* Number input + adjusters */}
        <div className="px-6 pt-5">
          <label className="block text-sm font-medium text-slate-700">
            Set new value
          </label>
          <div className="mt-2 flex items-stretch overflow-hidden rounded-lg border border-slate-200 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
            <button
              type="button"
              onClick={() => adjust(-10)}
              className="border-r border-slate-200 bg-slate-50 px-3 text-slate-600 transition hover:bg-slate-100"
              aria-label="Decrease by 10"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              type="number"
              min="0"
              max="1000000"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 bg-white px-3 py-2.5 text-center font-mono text-base font-semibold tabular-nums text-slate-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => adjust(10)}
              className="border-l border-slate-200 bg-slate-50 px-3 text-slate-600 transition hover:bg-slate-100"
              aria-label="Increase by 10"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* Quick presets */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[0, 10, 50, 100, 200, 500].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setValue(String(v))}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  Number(value) === v
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mx-6 mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || !validNumber || unchanged}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving…
              </>
            ) : (
              'Save changes'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreditsModal;
