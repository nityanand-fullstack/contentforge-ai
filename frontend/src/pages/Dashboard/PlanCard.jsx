import { Check, Loader2, Sparkles, Zap, Crown } from 'lucide-react';

// Display-only USD labels. Backend still charges in INR via Razorpay,
// so this is purely cosmetic — what the user sees on the card.
const PLAN_VISUALS = {
  free: {
    icon: Sparkles,
    gradient: 'from-slate-500 to-slate-700',
    accent: 'text-slate-600',
    displayPrice: 'Free',
    perks: ['10 credits to start', 'Text & image generation', 'Full history'],
  },
  pro: {
    icon: Zap,
    gradient: 'from-indigo-500 via-purple-500 to-fuchsia-500',
    accent: 'text-indigo-600',
    displayPrice: '$9',
    perks: ['100 credits', 'Priority generation', 'All features unlocked'],
  },
  premium: {
    icon: Crown,
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    accent: 'text-amber-600',
    displayPrice: '$19',
    perks: ['200 credits', 'Best value per credit', 'Priority support'],
  },
};

function PlanCard({ plan, isCurrent, isLoading, disabled, onUpgrade }) {
  const v = PLAN_VISUALS[plan.code] || PLAN_VISUALS.free;
  const Icon = v.icon;
  const isFree = !plan.is_paid;
  const isHighlight = plan.code === 'pro';

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition ${
        isHighlight
          ? 'border-indigo-200 shadow-indigo-500/10'
          : 'border-slate-200'
      } ${isCurrent ? 'ring-2 ring-indigo-300' : ''}`}
    >
      {isHighlight && (
        <div className="absolute right-4 top-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow">
            Popular
          </span>
        </div>
      )}

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${v.gradient} text-white shadow-lg ring-1 ring-white/30`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900">{plan.name}</h3>

      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold tracking-tight text-slate-900">
          {v.displayPrice}
        </span>
        {!isFree && <span className="text-sm text-slate-500">one-time</span>}
      </div>

      <p className={`mt-1 text-sm font-medium ${v.accent}`}>
        {plan.credits} credits
      </p>

      <ul className="mt-5 space-y-2 text-sm text-slate-600">
        {v.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex-1" />

      {isCurrent ? (
        <div className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
          <Check className="h-4 w-4" />
          Current plan
        </div>
      ) : isFree ? (
        <div className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-500">
          Default plan
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onUpgrade(plan)}
          disabled={disabled || isLoading}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
            isHighlight
              ? 'bg-gradient-to-br from-indigo-600 to-purple-600 hover:shadow-md'
              : 'bg-gradient-to-br from-amber-500 to-orange-500 hover:shadow-md'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Upgrade to {plan.name}
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default PlanCard;
