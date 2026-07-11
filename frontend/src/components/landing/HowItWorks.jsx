import { Lightbulb, Sparkles, Send, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    step: '01',
    title: 'Describe what you need',
    description:
      'Drop a brief, paste a product page, or pick a template. ContentForge understands context.',
    preview: (
      <div className="rounded-lg border border-white/10 bg-[#0b0a14] p-3">
        <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
          Prompt
        </div>
        <div className="mt-1 text-[12px] text-slate-200">
          Write a launch post for our new pricing
          <span className="ml-0.5 inline-block h-3 w-px translate-y-0.5 animate-pulse bg-violet-300" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {['Blog', 'Confident', '500 words'].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: Sparkles,
    step: '02',
    title: 'Generate & refine',
    description:
      'Stream copy and visuals side-by-side. Iterate with one-click rewrites and style controls.',
    preview: (
      <div className="rounded-lg border border-white/10 bg-[#0b0a14] p-3">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Output
          </div>
          <div className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Streaming
          </div>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-[88%] rounded-full bg-white/10" />
          <div className="h-2 w-[72%] rounded-full bg-white/10" />
          <div className="h-2 w-[55%] rounded-full bg-white/10" />
        </div>
        <div className="mt-3 flex gap-1.5">
          {['from-violet-500 to-fuchsia-500', 'from-amber-400 to-rose-500', 'from-cyan-400 to-indigo-500'].map(
            (g, i) => (
              <div
                key={i}
                className={`h-6 w-6 rounded bg-gradient-to-br ${g} ring-1 ring-white/10`}
              />
            )
          )}
        </div>
      </div>
    ),
  },
  {
    icon: Send,
    step: '03',
    title: 'Ship anywhere',
    description:
      'Export, schedule, or push directly to your CMS, ad platform, or social channels.',
    preview: (
      <div className="rounded-lg border border-white/10 bg-[#0b0a14] p-3">
        <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
          Destinations
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {['WordPress', 'Notion', 'Markdown', 'Webflow'].map((d) => (
            <div
              key={d}
              className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {d}
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

function HowItWorks() {
  return (
    <section id="how" className="relative py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/[0.05] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            How it works
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            From prompt to published in three steps
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            A workflow your whole team can pick up in minutes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.step}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.05]"
            >
              {/* huge ghost step number */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-6 select-none text-[140px] font-bold leading-none text-white/[0.04] transition-colors group-hover:text-violet-500/[0.08]"
              >
                {s.step}
              </span>

              {/* radial glow on hover */}
              <div className="pointer-events-none absolute -top-20 right-0 h-40 w-40 rounded-full bg-violet-500/0 blur-3xl transition-colors duration-500 group-hover:bg-violet-500/20" />

              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-violet-200 ring-1 ring-violet-500/30 shadow-[0_0_28px_-8px_rgba(139,92,246,0.6)]">
                  <s.icon className="h-5 w-5" />
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                  <span className="h-1 w-1 rounded-full bg-violet-400" />
                  Step {s.step}
                </div>

                <h3 className="mt-2 text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>

                <div className="mt-5">{s.preview}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#pricing"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
          >
            See pricing
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
