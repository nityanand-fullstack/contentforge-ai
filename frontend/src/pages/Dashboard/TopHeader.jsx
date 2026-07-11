import { Menu, Coins } from 'lucide-react';

function TopHeader({ title, credits, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/70 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-10">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="hidden lg:block">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          ContentForge
        </p>
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
      </div>
      <div className="ml-auto flex items-center gap-2 rounded-full border border-indigo-100 bg-gradient-to-r from-indigo-50 to-purple-50 px-3.5 py-1.5 text-sm font-semibold text-indigo-700 shadow-sm">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <Coins className="h-3 w-3" />
        </span>
        {credits} credits
      </div>
    </header>
  );
}

export default TopHeader;
