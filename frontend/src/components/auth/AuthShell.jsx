import { Link } from 'react-router-dom';
import Logo from '../landing/Logo';

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08070d]">
      {/* ambient background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,92,246,0.18)_0%,rgba(8,7,13,0)_70%)]" />

      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>
        <Link
          to="/"
          className="text-sm text-slate-400 transition-colors hover:text-white"
        >
          ← Back to home
        </Link>
      </header>

      <main className="relative mx-auto flex w-full max-w-md flex-col px-6 pb-16 pt-4 sm:pt-8">
        <div className="text-center">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
          ) : null}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 shadow-[0_30px_80px_-30px_rgba(124,58,237,0.45)] backdrop-blur sm:p-8">
          {children}
        </div>

        {footer ? (
          <div className="mt-6 text-center text-sm text-slate-400">
            {footer}
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default AuthShell;
