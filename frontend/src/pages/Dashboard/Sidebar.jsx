import { Link } from 'react-router-dom';
import { Sparkles, X, Zap, LogOut } from 'lucide-react';
import { NAV_ITEMS } from './navItems';

const PLAN_LABELS = {
  free: 'Free',
  pro: 'Pro',
  premium: 'Premium',
};

function Sidebar({
  open,
  onClose,
  section,
  onSection,
  user,
  credits,
  onLogout,
}) {
  const planCode = user?.plan || 'free';
  const planLabel = PLAN_LABELS[planCode] || 'Free';
  const isPaidPlan = planCode !== 'free';
  return (
    <>
      {open && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-hidden bg-slate-950 text-slate-100 transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Decorative gradient backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-0"
        >
          <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-fuchsia-600/15 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-slate-950" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col">
          <div className="flex items-center justify-between px-6 py-5">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30 ring-1 ring-white/20 transition group-hover:shadow-indigo-500/50">
                <Sparkles className="h-4.5 w-4.5 text-white drop-shadow" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
              </div>
              <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-base font-semibold tracking-tight text-transparent">
                ContentForge
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-4 mt-1 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-fuchsia-600/20 p-4 shadow-lg shadow-indigo-900/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-indigo-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/15">
                  <Zap className="h-3.5 w-3.5" />
                </span>
                <span>Credits</span>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${
                  isPaidPlan
                    ? 'bg-amber-400/15 text-amber-300 ring-amber-400/30'
                    : 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30'
                }`}
              >
                {planLabel}
              </span>
            </div>
            <p className="mt-2 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              {credits}
            </p>
            <p className="mt-1 text-[11px] text-slate-300/80">
              Text 1 cr · Image 2 cr
            </p>
          </div>

          <p className="mt-6 px-6 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>
          <nav className="mt-2 flex-1 space-y-1 px-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSection(item.id)}
                  className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-transparent text-white shadow-inner ring-1 ring-inset ring-white/10'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-indigo-400 to-purple-500 shadow-[0_0_12px_rgba(129,140,248,0.6)]"
                    />
                  )}
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
                      active
                        ? 'bg-gradient-to-br from-indigo-500/30 to-purple-500/30 text-indigo-200 ring-1 ring-inset ring-white/10'
                        : 'bg-white/5 text-slate-500 group-hover:bg-white/10 group-hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item.label}</span>
                  {item.cost !== undefined && (
                    <span
                      className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                        active
                          ? 'bg-white/10 text-indigo-200 ring-1 ring-inset ring-white/10'
                          : 'bg-slate-800/60 text-slate-400 group-hover:bg-slate-700/60 group-hover:text-slate-200'
                      }`}
                    >
                      {item.cost} cr
                    </span>
                  )}
                  {item.highlight && (
                    <span className="ml-auto rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      PRO
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="m-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-3 rounded-lg px-1 py-1">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 text-sm font-semibold text-white shadow-md ring-2 ring-white/10">
                {(user?.first_name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {user?.first_name
                    ? `${user.first_name} ${user.last_name || ''}`.trim()
                    : 'Account'}
                </p>
                <p className="truncate text-xs text-slate-400">{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
