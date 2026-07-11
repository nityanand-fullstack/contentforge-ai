import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    description: 'For curious creators just getting started.',
    price: '$0',
    cadence: 'forever',
    credits: '10 credits',
    cta: 'Start free',
    highlighted: false,
    features: [
      'Text generation (1 credit each)',
      'Image generation (2 credits each)',
      'Full history of every output',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    description: 'For solo creators shipping content every day.',
    price: '$9',
    cadence: 'one-time',
    credits: '100 credits',
    cta: 'Upgrade to Pro',
    highlighted: true,
    features: [
      'Everything in Free',
      '100 generations on tap',
      'Priority generation queue',
      'All tones & platforms unlocked',
    ],
  },
  {
    name: 'Premium',
    description: 'Best value per credit for power users.',
    price: '$19',
    cadence: 'one-time',
    credits: '200 credits',
    cta: 'Get Premium',
    highlighted: false,
    features: [
      'Everything in Pro',
      '200 generations — 11% extra value',
      'Priority email support',
      'Early access to new models',
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            Pricing
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Simple, credit-based plans
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Start free. Upgrade only when you need more horsepower.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                t.highlighted
                  ? 'border-violet-400/40 bg-gradient-to-b from-violet-500/[0.12] to-violet-500/[0.02] shadow-[0_30px_80px_-30px_rgba(139,92,246,0.5)] lg:-translate-y-2 lg:scale-[1.03]'
                  : 'border-white/10 bg-white/[0.03] hover:-translate-y-1 hover:border-white/20'
              }`}
            >
              {t.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg">
                    <Sparkles className="h-3 w-3" />
                    Most popular
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold text-white">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{t.description}</p>
              </div>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-5xl font-semibold tracking-tight text-white">
                  {t.price}
                </span>
                <span className="text-sm text-slate-400">{t.cadence}</span>
              </div>

              <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                {t.credits}
              </div>

              <ul className="mt-8 space-y-3">
                {t.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                        t.highlighted
                          ? 'bg-violet-500/25 text-violet-200'
                          : 'bg-white/5 text-slate-300'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-slate-300">{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/signup"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  t.highlighted
                    ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-[0_10px_30px_-10px_rgba(255,255,255,0.4)]'
                    : 'border border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10'
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Need more? Custom enterprise plans available — talk to our team.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
