export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="FutureSkills DNA home">
      <span className="grid size-9 place-items-center rounded-xl border border-border bg-card">
        <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
          <defs>
            <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--brand)" />
              <stop offset="1" stopColor="var(--brand-2)" />
            </linearGradient>
          </defs>
          <path
            d="M11 5c0 6 10 8 10 11s-10 5-10 11M21 5c0 6-10 8-10 11s10 5 10 11"
            fill="none"
            stroke="url(#logo-g)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M12.5 9.5h7M12.5 22.5h7"
            stroke="url(#logo-g)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">
        FutureSkills <span className="text-gradient-brand">DNA</span>
      </span>
    </a>
  );
}
