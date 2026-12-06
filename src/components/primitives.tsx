import type { CSSProperties, ReactNode } from "react"
import { cn } from "../lib/cn"
import { statusMeta, type ApplicationStatus } from "../data"

type Tone = "sun" | "violet" | "mint" | "rose" | "neutral" | "dark" | "sky" | "coral"

const toneClasses: Record<Tone, string> = {
  sun: "bg-sun-soft text-[#7a5a00]",
  violet: "bg-violet-soft text-violet",
  mint: "bg-mint-soft text-mint",
  rose: "bg-rose-soft text-rose",
  neutral: "bg-canvas-deep text-ink-soft",
  dark: "bg-ink text-white",
  sky: "bg-sky-soft text-sky",
  coral: "bg-coral-soft text-[#c24413]",
}

export function Badge({
  children,
  tone = "neutral",
  dot,
  className,
}: {
  children: ReactNode
  tone?: Tone
  dot?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold leading-none",
        toneClasses[tone],
        className,
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", dot)} />}
      {children}
    </span>
  )
}

export function StatusBadge({ status, className }: { status: ApplicationStatus; className?: string }) {
  const meta = statusMeta[status]
  return (
    <Badge tone={meta.tone} dot={meta.dot} className={className}>
      {meta.label}
    </Badge>
  )
}

type ButtonVariant = "primary" | "sun" | "violet" | "soft" | "outline" | "ghost" | "danger" | "dangerSoft"

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink/90",
  sun: "bg-sun text-ink hover:bg-sun-deep",
  violet: "bg-violet text-white hover:bg-violet/90",
  soft: "bg-canvas-deep text-ink hover:bg-line",
  outline: "border border-line-strong bg-white text-ink hover:border-ink/30",
  ghost: "text-ink-soft hover:bg-canvas-deep",
  danger: "bg-rose text-white hover:bg-rose/90",
  dangerSoft: "border border-rose/25 bg-rose-soft text-rose hover:bg-rose-soft/70",
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  disabled,
}: {
  children: ReactNode
  variant?: ButtonVariant
  size?: "sm" | "md" | "lg"
  className?: string
  icon?: ReactNode
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors",
        buttonVariants[variant],
        size === "sm" && "h-9 px-4 text-[13px]",
        size === "md" && "h-11 px-5 text-sm",
        size === "lg" && "h-14 px-7 text-[15px]",
        disabled && "pointer-events-none opacity-45",
        className,
      )}
    >
      {icon}
      {children}
    </button>
  )
}

export function IconButton({
  children,
  className,
  variant = "soft",
  label,
}: {
  children: ReactNode
  className?: string
  variant?: "soft" | "dark" | "white" | "ghost"
  label?: string
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full",
        variant === "soft" && "bg-canvas-deep text-ink",
        variant === "dark" && "bg-ink text-white",
        variant === "white" && "bg-white text-ink shadow-float",
        variant === "ghost" && "text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Avatar({
  src,
  size = 40,
  ring,
  className,
}: {
  src: string
  size?: number
  ring?: boolean
  className?: string
}) {
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className={cn(
        "shrink-0 rounded-full object-cover",
        ring && "ring-2 ring-white",
        className,
      )}
      style={{ width: size, height: size }}
    />
  )
}

export function Cover({
  src,
  size,
  className,
  rounded = "rounded-2xl",
  children,
}: {
  src: string
  size?: number | string
  className?: string
  rounded?: string
  children?: ReactNode
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-canvas-deep", rounded, className)}
      style={size ? { width: size, height: size } : undefined}
    >
      <img src={src} alt="" className="size-full object-cover" />
      {children}
    </div>
  )
}

export function Progress({
  value,
  className,
  barClassName,
  trackClassName,
}: {
  value: number
  className?: string
  barClassName?: string
  trackClassName?: string
}) {
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-line", trackClassName, className)}>
      <div
        className={cn("h-full rounded-full", barClassName ?? "bg-violet")}
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  )
}

const WAVE = Array.from({ length: 72 }, (_, index) => {
  const a = Math.sin(index * 0.71) * 0.5
  const b = Math.sin(index * 0.23 + 1.4) * 0.35
  const c = Math.sin(index * 1.7 + 0.2) * 0.15
  return 0.18 + Math.min(1, Math.abs(a + b + c)) * 0.82
})

export function Waveform({
  progress = 0.42,
  bars = 72,
  className,
  playedClassName = "bg-violet",
  restClassName = "bg-line-strong",
  height = 64,
}: {
  progress?: number
  bars?: number
  className?: string
  playedClassName?: string
  restClassName?: string
  height?: number
}) {
  const list = WAVE.slice(0, bars)
  const playedCount = Math.round(list.length * progress)
  return (
    <div className={cn("flex w-full items-center gap-[3px]", className)} style={{ height }}>
      {list.map((value, index) => (
        <span
          key={index}
          className={cn("flex-1 rounded-full", index < playedCount ? playedClassName : restClassName)}
          style={{ height: `${Math.round(value * 100)}%`, minWidth: 2 }}
        />
      ))}
    </div>
  )
}

export function Equalizer({ className, bars = 4 }: { className?: string; bars?: number }) {
  return (
    <span className={cn("inline-flex h-4 items-end gap-[2px]", className)}>
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          className="w-[3px] rounded-full bg-current"
          style={{ height: `${[55, 100, 70, 85, 45][index % 5]}%` }}
        />
      ))}
    </span>
  )
}

export function Chip({
  children,
  active,
  className,
  icon,
}: {
  children: ReactNode
  active?: boolean
  className?: string
  icon?: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-bold",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-white text-ink-soft",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  )
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-line", className)} />
}

export function KeyValue({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <span className="text-[12px] font-semibold text-muted">{label}</span>
      <span className="text-[13px] font-bold text-ink">{value}</span>
    </div>
  )
}

export function MeterDots({ count = 5, filled = 4, className }: { count?: number; filled?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-end gap-[3px]", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className={cn("w-1 rounded-full", index < filled ? "bg-sun-deep" : "bg-line-strong")}
          style={{ height: 5 + index * 3 }}
        />
      ))}
    </span>
  )
}

export function styleVars(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties
}
