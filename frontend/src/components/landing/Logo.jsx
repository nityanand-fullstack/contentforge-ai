function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 shadow-[0_0_24px_-4px_rgba(139,92,246,0.6)] grid place-items-center">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
          <path
            d="M4 7l8-4 8 4v10l-8 4-8-4V7z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M12 3v18M4 7l8 4 8-4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </div>
      <span className="font-semibold tracking-tight text-white text-lg">
        Content<span className="text-violet-400">Forge</span>
      </span>
    </div>
  );
}

export default Logo;
