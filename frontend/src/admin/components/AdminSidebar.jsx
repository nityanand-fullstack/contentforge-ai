import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, X, LogOut } from 'lucide-react';
import { ADMIN_NAV_ITEMS } from './adminNavItems';

function AdminSidebar({ open, onClose, admin, onLogout }) {
  const location = useLocation();

  function isActive(item) {
    if (item.path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(item.path);
  }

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
            <Link to="/admin" className="group flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30 ring-1 ring-white/20 transition group-hover:shadow-indigo-500/50">
                <ShieldCheck className="h-4.5 w-4.5 text-white drop-shadow" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
              </div>
              <div>
                <p className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-sm font-semibold tracking-tight text-transparent">
                  ContentForge
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-violet-300">
                  Admin
                </p>
              </div>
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

          <p className="mt-2 px-6 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>
          <nav className="mt-2 flex-1 space-y-1 px-3">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={onClose}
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
                </Link>
              );
            })}
          </nav>

          <div className="m-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-3 rounded-lg px-1 py-1">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 text-sm font-semibold text-white shadow-md ring-2 ring-white/10">
                {(admin?.name?.[0] || admin?.email?.[0] || 'A').toUpperCase()}
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {admin?.name || 'Admin'}
                </p>
                <p className="truncate text-xs text-slate-400">{admin?.email}</p>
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

export default AdminSidebar;
