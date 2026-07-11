import { useEffect, useState } from 'react';
import {
  X,
  Mail,
  Calendar,
  Coins,
  Sparkles,
  Loader2,
  AlertTriangle,
  Copy,
  Check,
} from 'lucide-react';
import GenerationTypeBadge from './GenerationTypeBadge';
import { fetchGenerationById } from '../../api/generations';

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

function Field({ icon: Icon, label, children, mono }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <div
          className={`mt-0.5 break-words text-sm text-slate-900 ${
            mono ? 'font-mono' : ''
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function GenerationDetailModal({ gen, onClose }) {
  const [full, setFull] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!gen) return;
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [gen, onClose]);

  // Fetch the full output (the list response only contains a truncated
  // preview to keep payloads small).
  useEffect(() => {
    if (!gen) {
      setFull(null);
      setError('');
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError('');
    fetchGenerationById(gen.id)
      .then((data) => {
        if (!cancelled) setFull(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err?.response?.data?.message || 'Could not load generation'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [gen]);

  if (!gen) return null;

  const data = full || gen;
  const fullName =
    `${data.first_name || ''} ${data.last_name || ''}`.trim() || '—';

  async function handleCopy() {
    const text = full?.output || gen.output_preview || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">
                Generation #{data.id}
              </p>
              <p className="text-xs text-slate-500">{fullName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-2 flex items-center gap-2">
            <GenerationTypeBadge type={data.type} />
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10.5px] font-semibold text-slate-600">
              <Coins className="h-3 w-3 text-amber-500" />
              {data.credits_used} credits
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            <Field icon={Mail} label="User">
              {data.email || '(deleted user)'}
            </Field>
            <Field icon={Calendar} label="Created">
              {formatDate(data.created_at)}
            </Field>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
              Prompt
            </p>
            <div className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-800">
              {data.prompt}
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                Output
              </p>
              {(full?.output || gen.output_preview) && data.type === 'text' && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              )}
            </div>

            {loading && (
              <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white py-10">
                <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                <span className="ml-2 text-sm text-slate-500">
                  Loading output…
                </span>
              </div>
            )}

            {!loading && error && (
              <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {!loading && !error && data.type === 'image' && (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                <img
                  src={full?.output || gen.output_preview}
                  alt={data.prompt}
                  className="block max-h-[420px] w-full object-contain"
                />
                <a
                  href={full?.output || gen.output_preview}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate border-t border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-indigo-600 hover:underline"
                >
                  {full?.output || gen.output_preview}
                </a>
              </div>
            )}

            {!loading && !error && data.type === 'text' && (
              <div className="max-h-[360px] overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800">
                {full?.output || gen.output_preview}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default GenerationDetailModal;
