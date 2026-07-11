import {
  Sparkles,
  Zap,
  FileText,
  Image as ImageIcon,
  History as HistoryIcon,
  Crown,
} from 'lucide-react';
import StatCard from './StatCard';
import ActionCard from './ActionCard';
import HistoryRow from './HistoryRow';

const PLAN_PILL = {
  free: {
    label: 'FREE',
    classes: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    Icon: Sparkles,
  },
  pro: {
    label: 'PRO',
    classes: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300',
    Icon: Zap,
  },
  premium: {
    label: 'PREMIUM',
    classes: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    Icon: Crown,
  },
};

function PlanPill({ plan }) {
  const v = PLAN_PILL[plan] || PLAN_PILL.free;
  const Icon = v.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm ${v.classes}`}
    >
      <Icon className="h-3 w-3" />
      {v.label} plan
    </span>
  );
}

function DashboardHome({ user, credits, history, onPick, onGo }) {
  const textCount = history.filter((h) => h.type === 'text').length;
  const imageCount = history.filter((h) => h.type === 'image').length;
  const totalCount = history.length;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Hero greeting */}
      <div className="relative mb-8 overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-lg shadow-slate-900/20 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-20 -right-10 h-64 w-64 rounded-full bg-slate-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-indigo-300" />
                ContentForge AI
              </span>
              <PlanPill plan={user?.plan || 'free'} />
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back{user?.first_name ? `, ${user.first_name}` : ''}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-400">
              Pick a tool to get started, or jump back into a recent generation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:flex-nowrap">
            {(user?.plan || 'free') === 'free' ? (
              <button
                type="button"
                onClick={() => onGo('upgrade')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
              >
                <Zap className="h-4 w-4" />
                Upgrade Plan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onGo('text')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
              >
                <FileText className="h-4 w-4" />
                New Text
              </button>
            )}
            <button
              type="button"
              onClick={() => onGo('image')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/20 hover:bg-white/10"
            >
              <ImageIcon className="h-4 w-4" />
              New Image
            </button>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Credits"
          value={credits}
          hint="available balance"
          accent="indigo"
          icon={Zap}
        />
        <StatCard
          label="Total"
          value={totalCount}
          hint="all generations"
          accent="violet"
          icon={Sparkles}
        />
        <StatCard
          label="Text"
          value={textCount}
          hint="written pieces"
          accent="emerald"
          icon={FileText}
        />
        <StatCard
          label="Images"
          value={imageCount}
          hint="visuals created"
          accent="rose"
          icon={ImageIcon}
        />
      </div>

      {/* Action cards */}
      <div className="mt-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          Quick actions
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <ActionCard
            title="Generate Text"
            description="Blogs, captions, study material, explanations — written in your tone."
            icon={FileText}
            cost={1}
            gradient="from-emerald-500 via-teal-500 to-cyan-500"
            onClick={() => onGo('text')}
          />
          <ActionCard
            title="Generate Image"
            description="Hero visuals, illustrations, and concept art from a single prompt."
            icon={ImageIcon}
            cost={2}
            gradient="from-rose-500 via-pink-500 to-fuchsia-500"
            onClick={() => onGo('image')}
          />
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 py-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-100">
              <HistoryIcon className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-slate-900">
                  Recent activity
                </h3>
                {totalCount > 0 && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    {totalCount}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Your latest generations — click any item to preview
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onGo('history')}
            className="flex-shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-700"
          >
            View all →
          </button>
        </div>
        {history.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 ring-1 ring-inset ring-indigo-100">
              <Sparkles className="h-5 w-5 text-indigo-500" />
            </div>
            <p className="mt-3 text-sm font-medium text-slate-700">
              No generations yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Your creations will appear here once you generate something.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {history.slice(0, 5).map((item) => (
              <HistoryRow key={item.id} item={item} onPick={onPick} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DashboardHome;
