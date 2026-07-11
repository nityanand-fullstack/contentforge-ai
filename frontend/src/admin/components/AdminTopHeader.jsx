import { Menu, ShieldCheck } from 'lucide-react';

function AdminTopHeader({ title, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="hidden lg:block">
        <p className="text-[10.5px] font-semibold uppercase tracking-widest text-indigo-600">
          Admin Console
        </p>
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
      </div>
      <div className="ml-auto flex items-center gap-2 rounded-md border border-indigo-100 bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700">
        <ShieldCheck className="h-3.5 w-3.5" />
        Admin
      </div>
    </header>
  );
}

export default AdminTopHeader;
