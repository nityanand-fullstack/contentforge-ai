import { useEffect, useState } from 'react';
import {
  X,
  Image as ImageIcon,
  FileText,
  Copy,
  Check,
  Download,
  Loader2,
  Sparkles,
} from 'lucide-react';
import MarkdownContent from './MarkdownContent';
import { formatIST } from '../../utils/formatIST';
import { downloadFile } from '../../utils/downloadFile';

function HistoryDetailModal({ item, onClose, onUsePrompt }) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const isImage = item.type === 'image';

  async function handleDownloadImage() {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadFile(item.output, `contentforge-${item.id}.jpg`);
    } catch (err) {
      console.error('Download failed:', err);
      window.open(item.output, '_blank', 'noopener');
    } finally {
      setDownloading(false);
    }
  }

  function handleCopyText() {
    navigator.clipboard.writeText(item.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
                isImage
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-emerald-50 text-emerald-600'
              }`}
            >
              {isImage ? (
                <ImageIcon className="h-5 w-5" />
              ) : (
                <FileText className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold capitalize text-slate-900">
                {item.type} generation
              </h3>
              <p className="truncate text-xs text-slate-500">
                {formatIST(item.created_at, { includeYear: true })} ·{' '}
                {item.credits_used} cr
              </p>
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

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="mb-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Prompt
            </p>
            <p className="rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-800">
              {item.prompt}
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Output
              </p>
              {!isImage && (
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>
            {isImage ? (
              <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                <img
                  src={item.output}
                  alt="generated"
                  className="mx-auto block max-h-[55vh] w-full object-contain"
                  loading="lazy"
                />
              </div>
            ) : (
              <MarkdownContent text={item.output} />
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
          {isImage && (
            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {downloading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  Download
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onUsePrompt(item)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Use same prompt
          </button>
        </div>
      </div>
    </div>
  );
}

export default HistoryDetailModal;
