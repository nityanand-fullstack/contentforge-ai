import { PenLine, ImageIcon, Coins, Wand2, Layers, Zap } from 'lucide-react';

const features = [
  {
    icon: PenLine,
    title: 'Content Generation',
    description:
      'Long-form articles, ad copy, emails and social posts — all in your brand voice. Stream output in real time.',
    accent: 'from-violet-500/20 to-violet-500/0',
    iconBg: 'bg-violet-500/15 text-violet-300 ring-violet-500/30',
  },
  {
    icon: ImageIcon,
    title: 'Image Generation',
    description:
      'Create on-brand visuals, hero shots and product mockups with state-of-the-art diffusion models.',
    accent: 'from-fuchsia-500/20 to-fuchsia-500/0',
    iconBg: 'bg-fuchsia-500/15 text-fuchsia-300 ring-fuchsia-500/30',
  },
  {
    icon: Coins,
    title: 'Credits System',
    description:
      'Transparent, usage-based credits. No surprise invoices, no per-seat lock-in. Top up anytime.',
    accent: 'from-amber-500/20 to-amber-500/0',
    iconBg: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  },
  {
    icon: Wand2,
    title: 'Brand-tuned voice',
    description:
      'Train ContentForge on your tone of voice and style guide for outputs that sound unmistakably you.',
    accent: 'from-indigo-500/20 to-indigo-500/0',
    iconBg: 'bg-indigo-500/15 text-indigo-300 ring-indigo-500/30',
  },
  {
    icon: Layers,
    title: 'Multi-format export',
    description:
      'Export to Markdown, HTML, PNG, or push directly to your CMS. Built for teams that ship.',
    accent: 'from-emerald-500/20 to-emerald-500/0',
    iconBg: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  },
  {
    icon: Zap,
    title: 'Lightning fast',
    description:
      'Edge-deployed inference and aggressive caching get you from prompt to publish in seconds.',
    accent: 'from-cyan-500/20 to-cyan-500/0',
    iconBg: 'bg-cyan-500/15 text-cyan-300 ring-cyan-500/30',
  },
];

function Features() {
  return (
    <section id="features" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            Features
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Everything you need to ship content
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            One studio for words, images and the workflow that connects them.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${f.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${f.iconBg}`}
                >
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
