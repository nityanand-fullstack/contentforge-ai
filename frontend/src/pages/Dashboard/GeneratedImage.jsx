import { useState } from 'react';
import { Loader2, AlertTriangle, RefreshCw, Download } from 'lucide-react';
import { downloadFile } from '../../utils/downloadFile';

const MAX_AUTO_RETRIES = 2;
const AUTO_RETRY_DELAY_MS = 3000;

function GeneratedImage({ url }) {
  const [status, setStatus] = useState('loading');
  const [bust, setBust] = useState(0);
  const [autoRetryCount, setAutoRetryCount] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const src = bust ? `${url}${url.includes('?') ? '&' : '?'}_r=${bust}` : url;

  function handleError() {
    if (autoRetryCount < MAX_AUTO_RETRIES) {
      setTimeout(() => {
        setAutoRetryCount((n) => n + 1);
        setBust(Date.now());
      }, AUTO_RETRY_DELAY_MS);
      return;
    }
    setStatus('error');
  }

  function retry() {
    setStatus('loading');
    setAutoRetryCount(0);
    setBust(Date.now());
  }

  async function handleDownload() {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadFile(src, `contentforge-${Date.now()}.jpg`);
    } catch (err) {
      console.error('Download failed:', err);
      window.open(src, '_blank', 'noopener');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
      {status === 'loading' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
          </div>
          <p className="text-sm font-medium text-slate-700">
            {autoRetryCount > 0
              ? `Still painting... (attempt ${autoRetryCount + 1})`
              : 'Painting your image...'}
          </p>
          <p className="text-xs text-slate-500">
            High-quality images can take 10-30 seconds
          </p>
        </div>
      )}

      {status === 'error' && (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
            <AlertTriangle className="h-6 w-6 text-rose-500" />
          </div>
          <p className="text-sm font-medium text-slate-700">
            Image couldn't load
          </p>
          <p className="max-w-xs text-center text-xs text-slate-500">
            The image service may be busy. Try again — your credit isn't
            charged twice on retry.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-2 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      )}

      <img
        key={src}
        src={src}
        alt="AI generated"
        onLoad={() => setStatus('loaded')}
        onError={handleError}
        className={`mx-auto block max-h-[640px] w-full object-contain transition-opacity duration-500 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ minHeight: status === 'loaded' ? 'auto' : '400px' }}
      />

      {status === 'loaded' && (
        <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-white px-3 py-3">
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            title="Reload from server"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reload
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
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
        </div>
      )}
    </div>
  );
}

export default GeneratedImage;
