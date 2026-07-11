import {
  FileText,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  Copy,
  Check,
  Briefcase,
  Camera,
  User as UserIcon,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import MarkdownContent from './MarkdownContent';
import GeneratedImage from './GeneratedImage';
import ImageStyleControls from './ImageStyleControls';

const TONE_OPTIONS = [
  { id: 'professional', label: 'Professional' },
  { id: 'casual', label: 'Casual' },
  { id: 'persuasive', label: 'Persuasive' },
  { id: 'friendly', label: 'Friendly' },
];

const PLATFORM_OPTIONS = [
  { id: 'linkedin', label: 'LinkedIn', icon: Briefcase },
  { id: 'instagram', label: 'Instagram', icon: Camera },
  { id: 'personal', label: 'Personal', icon: UserIcon },
];

function platformPlaceholder(platform) {
  switch (platform) {
    case 'linkedin':
      return 'e.g. Why founders should treat AI tools as compounding leverage, not magic';
    case 'instagram':
      return 'e.g. A reel caption announcing our weekend study challenge';
    case 'personal':
    default:
      return "e.g. Explain Newton's second law for a class 11 student in simple terms";
  }
}

function GeneratePanel({
  type,
  prompt,
  setPrompt,
  tone,
  setTone,
  platform,
  setPlatform,
  imageStyle,
  setImageStyle,
  autoEnhance,
  setAutoEnhance,
  loading,
  busy,
  error,
  insufficient,
  result,
  copied,
  onSubmit,
  onCopy,
}) {
  const isText = type === 'text';
  const Icon = isText ? FileText : ImageIcon;
  const cost = isText ? 1 : 2;

  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        title={isText ? 'Generate Text' : 'Generate Image'}
        subtitle={
          isText
            ? 'Write a prompt and get instant AI-written content.'
            : 'Describe a visual and get a generated image.'
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <form onSubmit={onSubmit} className="space-y-5">
          {!isText && (
            <ImageStyleControls
              style={imageStyle}
              setStyle={setImageStyle}
              autoEnhance={autoEnhance}
              setAutoEnhance={setAutoEnhance}
            />
          )}

          {isText && (
            <>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Platform
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PLATFORM_OPTIONS.map((opt) => {
                    const PIcon = opt.icon;
                    const active = platform === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPlatform(opt.id)}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                          active
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <PIcon className="h-4 w-4" />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Tone
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TONE_OPTIONS.map((opt) => {
                    const active = tone === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTone(opt.id)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                          active
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
              <Icon className="h-4 w-4 text-indigo-500" />
              Your prompt
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                {cost} credit{cost > 1 ? 's' : ''}
              </span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
              placeholder={
                isText
                  ? platformPlaceholder(platform)
                  : autoEnhance
                    ? 'e.g. cyberpunk samurai in neon rain — we will enrich it'
                    : 'e.g. A futuristic city skyline at sunset, anamorphic lens, golden hour'
              }
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}
          {insufficient && (
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
              You don't have enough credits for this generation.
            </p>
          )}
          {busy && (
            <p className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-500" />
              Another generation is in progress — please wait for it to finish.
            </p>
          )}

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Powered by {isText ? 'Gemini' : 'Pollinations · Flux'}
              {!isText && ' · ~15-30s'}
            </p>
            <button
              type="submit"
              disabled={loading || busy || insufficient || !prompt.trim()}
              title={
                busy
                  ? 'Another generation is already in progress'
                  : undefined
              }
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-700">Output</h3>
            {result.type === 'text' && (
              <button
                type="button"
                onClick={onCopy}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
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
          {result.type === 'text' ? (
            <MarkdownContent text={result.output} />
          ) : (
            <GeneratedImage key={result.output} url={result.output} />
          )}
        </div>
      )}
    </div>
  );
}

export default GeneratePanel;
