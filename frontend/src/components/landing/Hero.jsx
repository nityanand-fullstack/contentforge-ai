import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  PenLine,
  ImageIcon,
  Coins,
  CornerDownLeft,
  Wand2,
} from 'lucide-react';

const examplePrompts = [
  'Write a launch blog post for our new pricing page…',
  'Create a hero image of a neon city at dusk…',
  'Draft 5 LinkedIn captions for our Series A…',
  'Generate study notes on photosynthesis…',
];

const generatedImages = [
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=400&fit=crop&q=80&auto=format',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop&q=80&auto=format',
  'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop&q=80&auto=format',
  'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&h=400&fit=crop&q=80&auto=format',
];

function Hero() {
  const [mode, setMode] = useState('content');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setPlaceholderIdx((i) => (i + 1) % examplePrompts.length),
      2800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12 sm:pt-28">
      {/* Plain background ambience — no grid */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,92,246,0.18)_0%,rgba(8,7,13,0)_70%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span>AI content &amp; image generation</span>
            </div>

            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Turn any prompt into{' '}
              <span className="text-gradient">content &amp; visuals</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-slate-400 sm:text-lg lg:mx-0">
              Type a prompt. Pick your output. Ship in seconds. ContentForge
              generates blog posts, captions, study material and on-brand
              images — and you only pay for the credits you use.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/signup"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_20px_40px_-20px_rgba(255,255,255,0.4)] transition hover:bg-slate-100"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
              >
                <Wand2 className="h-4 w-4 text-violet-300" />
                Explore
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                100 free credits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
                Cancel anytime
              </span>
            </div>
          </div>

          {/* RIGHT — product preview */}
          <div className="relative lg:col-span-6">
            <div className="absolute -inset-x-4 -top-8 h-32 bg-gradient-to-b from-violet-500/30 to-transparent blur-2xl" />

            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-2 shadow-[0_30px_80px_-30px_rgba(124,58,237,0.55)] backdrop-blur">
              <div className="rounded-xl border border-white/10 bg-[#0b0a14]">
                {/* Browser chrome + mode tabs */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-0.5">
                    <button
                      onClick={() => setMode('content')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        mode === 'content'
                          ? 'bg-white text-slate-900'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <PenLine className="h-3 w-3" />
                      Content
                    </button>
                    <button
                      onClick={() => setMode('image')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        mode === 'image'
                          ? 'bg-white text-slate-900'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <ImageIcon className="h-3 w-3" />
                      Image
                    </button>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                    <Coins className="h-3 w-3 text-amber-300" />
                    842 credits
                  </div>
                </div>

                {/* Prompt input */}
                <div className="px-4 pt-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition focus-within:border-violet-400/40 focus-within:bg-white/[0.05]">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30">
                        <Sparkles className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                          Your prompt
                        </div>
                        <div
                          key={placeholderIdx}
                          className="mt-0.5 truncate text-[13px] text-slate-200 animate-[fadeIn_0.5s_ease-out]"
                        >
                          {examplePrompts[placeholderIdx]}
                          <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-violet-300" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                        <Coins className="h-3 w-3 text-amber-300" />
                        {mode === 'content' ? '2' : '5'} credits
                      </div>
                      <button className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 text-[11px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.7)] transition hover:from-violet-400 hover:to-fuchsia-400">
                        Generate
                        <CornerDownLeft className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Output preview */}
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                      Generated output
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Streaming
                    </div>
                  </div>

                  {mode === 'content' ? (
                    <div className="mt-2 rounded-lg border border-white/10 bg-white/[0.02] p-4">
                      <h3 className="text-base font-semibold text-white">
                        Pricing, reimagined.
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-slate-300">
                        Today we're launching simple, credit-based pricing for
                        ContentForge. Pay for what you use, scale when you
                        need to, and never worry about seat counts again.
                      </p>
                      <div className="mt-3 space-y-1.5">
                        <div className="h-2 w-[92%] rounded-full bg-white/10" />
                        <div className="h-2 w-[80%] rounded-full bg-white/10" />
                        <div className="h-2 w-[68%] rounded-full bg-white/10" />
                        <div className="h-2 w-[54%] rounded-full bg-white/10" />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {['#launch', '#pricing', '#saas'].map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] text-violet-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {generatedImages.map((src, i) => (
                        <div
                          key={i}
                          className="group relative aspect-square overflow-hidden rounded-lg ring-1 ring-white/10"
                        >
                          <img
                            src={src}
                            alt={`Generated variation ${i + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <div className="absolute bottom-1.5 left-2 text-[10px] font-semibold tracking-wide text-white/95">
                            Variation 0{i + 1}
                          </div>
                          <div className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                            <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3"><path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Toolbar */}
                  <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5 text-[10px] text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 py-0.5">
                        {mode === 'content' ? 'gpt-4o' : 'sdxl-turbo'}
                      </span>
                      <span>· 1.2s</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="hover:text-slate-200">Regenerate</button>
                      <button className="hover:text-slate-200">Copy</button>
                      <button className="hover:text-slate-200">Export</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating credit chip */}
            <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0b0a14]/90 px-3 py-2 shadow-xl backdrop-blur sm:inline-flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/30">
                <Coins className="h-3.5 w-3.5" />
              </span>
              <div className="leading-tight">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  Used today
                </div>
                <div className="text-xs font-semibold text-white">
                  158 credits
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
