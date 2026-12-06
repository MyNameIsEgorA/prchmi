import { cn } from "../lib/cn"

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-[12px] bg-ink text-sun">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path
            d="M2 12c1.6 0 2.2-4 3.8-4s2.2 8 3.8 8 2.2-10 3.8-10 2.2 10 3.8 10 2.2-4 3.8-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-[18px] font-semibold tracking-tight">
          volna<span className="text-violet">.</span>
        </span>
      )}
    </div>
  )
}

export function BrandPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-bold text-ink-soft",
        className,
      )}
    >
      <span className="size-2 rounded-full bg-sun" />
      Volna · музыкальный сервис
    </span>
  )
}
