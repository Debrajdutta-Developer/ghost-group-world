export function Monogram({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="10" className="fill-timber" />
      <g fill="none" className="stroke-brass" strokeWidth="2.5">
        <path d="M32 8 54 20v24L32 56 10 44V20z" />
        <path d="M32 14 49 23.5v17L32 50 15 40.5v-17z" opacity=".45" />
        <path d="M42 26a11 11 0 1 0 0 12h-8" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Monogram />
      <span className="leading-none">
        <span
          className={`block font-display text-[15px] font-bold tracking-tight ${light ? "text-parchment" : "text-foreground"}`}
        >
          The Ghost Group
        </span>
        <span className="eyebrow block text-[9px]">Of Companies</span>
      </span>
    </span>
  );
}
