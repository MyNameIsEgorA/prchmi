import type { ReactNode } from "react"
import {
  BatteryFull,
  Books,
  CaretRight,
  CellSignalFull,
  Crown,
  DotsThree,
  DownloadSimple,
  House,
  MagnifyingGlass,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  WifiHigh,
} from "@phosphor-icons/react"
import { cn } from "../lib/cn"
import { Cover, Equalizer } from "./primitives"
import { NOW_PLAYING } from "../data"

export type NavKey = "home" | "search" | "library" | "plus"

export function StatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "text-ink" : "text-white"
  return (
    <div className={cn("flex h-[54px] shrink-0 items-end justify-between px-9 pb-1", color)}>
      <span className="text-[15px] font-bold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        <CellSignalFull size={17} weight="fill" />
        <WifiHigh size={17} weight="bold" />
        <BatteryFull size={20} weight="fill" />
      </div>
    </div>
  )
}

export function HomeIndicator({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div className="flex h-[26px] shrink-0 items-center justify-center">
      <span className={cn("h-[5px] w-[140px] rounded-full", tone === "dark" ? "bg-ink/80" : "bg-white/80")} />
    </div>
  )
}

const tabs: { key: NavKey; label: string; icon: typeof House }[] = [
  { key: "home", label: "Главная", icon: House },
  { key: "search", label: "Поиск", icon: MagnifyingGlass },
  { key: "library", label: "Коллекция", icon: Books },
  { key: "plus", label: "Плюс", icon: Crown },
]

export function TabBar({ active }: { active: NavKey }) {
  return (
    <div className="shrink-0 border-t border-line/80 bg-white/95 px-5 pb-1 pt-2 backdrop-blur">
      <div className="flex items-start justify-between">
        {tabs.map(({ key, label, icon: Icon }) => {
          const isActive = key === active
          return (
            <div key={key} className="flex w-[72px] flex-col items-center gap-1">
              <span
                className={cn(
                  "flex h-9 w-14 items-center justify-center rounded-full",
                  isActive ? "bg-sun-soft text-ink" : "text-muted",
                )}
              >
                <Icon size={21} weight={isActive ? "fill" : "regular"} />
              </span>
              <span className={cn("text-[10px] font-bold", isActive ? "text-ink" : "text-muted")}>{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function MiniPlayer({ className }: { className?: string }) {
  return (
    <div className={cn("shrink-0 px-4 pb-2 pt-1", className)}>
      <div className="relative flex items-center gap-3 rounded-[24px] border border-line/70 bg-white/95 p-2 pr-3 shadow-float backdrop-blur">
        <div className="absolute inset-x-6 top-0 h-[2px] overflow-hidden rounded-full bg-line">
          <div className="h-full w-[38%] rounded-full bg-violet" />
        </div>
        <Cover src={NOW_PLAYING.cover} size={42} rounded="rounded-[13px]" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-extrabold leading-tight">{NOW_PLAYING.title}</p>
          <p className="truncate text-[11px] font-semibold text-muted">{NOW_PLAYING.artist}</p>
        </div>
        <div className="flex items-center gap-1 text-ink">
          <SkipBack size={19} weight="fill" />
          <span className="ml-1 flex size-9 items-center justify-center rounded-full bg-sun text-ink">
            <Pause size={16} weight="fill" />
          </span>
          <SkipForward size={19} weight="fill" />
        </div>
      </div>
    </div>
  )
}

export function MobileScreen({
  children,
  nav,
  miniPlayer = false,
  tone = "dark",
  className,
  contentClassName,
  bg = "bg-canvas",
}: {
  children: ReactNode
  nav?: NavKey
  miniPlayer?: boolean
  tone?: "dark" | "light"
  className?: string
  contentClassName?: string
  bg?: string
}) {
  return (
    <div className={cn("relative flex h-[956px] w-[440px] flex-col overflow-hidden", bg, className)}>
      <StatusBar tone={tone} />
      <div className={cn("relative min-h-0 flex-1", contentClassName)}>{children}</div>
      {miniPlayer && <MiniPlayer />}
      {nav && <TabBar active={nav} />}
      <HomeIndicator tone={tone} />
    </div>
  )
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative w-[464px] rounded-[64px] bg-[#0c0c0e] p-3 shadow-soft", className)}>
      <span className="absolute -left-[2px] top-[168px] h-[34px] w-[3px] rounded-l bg-[#2a2a2e]" />
      <span className="absolute -left-[2px] top-[226px] h-[62px] w-[3px] rounded-l bg-[#2a2a2e]" />
      <span className="absolute -left-[2px] top-[300px] h-[62px] w-[3px] rounded-l bg-[#2a2a2e]" />
      <span className="absolute -right-[2px] top-[250px] h-[96px] w-[3px] rounded-r bg-[#2a2a2e]" />
      <div className="relative h-[956px] w-[440px] overflow-hidden rounded-[52px] bg-canvas">
        {children}
        <div className="pointer-events-none absolute left-1/2 top-[11px] z-50 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black">
          <span className="absolute right-4 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-[#141418]" />
        </div>
      </div>
    </div>
  )
}

export function Sheet({
  children,
  className,
  backdrop = true,
}: {
  children: ReactNode
  className?: string
  backdrop?: boolean
}) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col">
      {backdrop && <div className="min-h-0 flex-1 bg-ink/45" />}
      <div className={cn("shrink-0 rounded-t-[32px] bg-white px-6 pb-7 pt-3 shadow-soft", className)}>
        <div className="mx-auto mb-5 h-1.5 w-11 rounded-full bg-line-strong" />
        {children}
      </div>
    </div>
  )
}

export function MobileHeader({
  eyebrow,
  title,
  subtitle,
  action,
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4 px-6 pt-2", className)}>
      <div className="min-w-0">
        {eyebrow && <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">{eyebrow}</p>}
        <h1 className="font-display text-[26px] leading-[1.12] tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1.5 text-[12px] font-medium text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function SearchField({
  value,
  placeholder = "Треки, исполнители…",
  compact,
  className,
}: {
  value?: string
  placeholder?: string
  compact?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-full border border-line bg-white px-4 text-ink-soft",
        compact ? "h-11" : "h-12",
        className,
      )}
    >
      <MagnifyingGlass size={18} weight="bold" className="text-ink" />
      <span className={cn("flex-1 truncate text-[13px]", value ? "font-bold text-ink" : "font-semibold text-muted")}>
        {value || placeholder}
      </span>
      {value && <span className="text-[11px] font-bold text-muted">✕</span>}
    </div>
  )
}

export function SectionTitle({
  title,
  action,
  className,
  onClickLabel,
}: {
  title: string
  action?: ReactNode
  className?: string
  onClickLabel?: string
}) {
  return (
    <div className={cn("flex items-center justify-between px-6", className)}>
      <h2 className="font-display text-[17px] tracking-tight">{title}</h2>
      {action ??
        (onClickLabel ? (
          <span className="flex items-center gap-0.5 text-[11px] font-bold text-muted">
            {onClickLabel}
            <CaretRight size={13} weight="bold" />
          </span>
        ) : null)}
    </div>
  )
}

export function AlbumCard({
  src,
  title,
  artist,
  width = 152,
  height,
  overlay = false,
  className,
  rounded = "rounded-[24px]",
}: {
  src: string
  title: string
  artist?: string
  width?: number
  height?: number
  overlay?: boolean
  className?: string
  rounded?: string
}) {
  if (overlay) {
    return (
      <div className={cn("relative shrink-0 overflow-hidden", rounded, className)} style={{ width, height: height ?? width }}>
        <img src={src} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="text-[15px] font-extrabold leading-tight">{title}</p>
          {artist && <p className="mt-0.5 text-[11px] font-semibold text-white/75">{artist}</p>}
        </div>
      </div>
    )
  }
  return (
    <div className={cn("shrink-0", className)} style={{ width }}>
      <Cover src={src} size={width} rounded={rounded} />
      <p className="mt-2.5 truncate text-[13px] font-extrabold leading-tight">{title}</p>
      {artist && <p className="mt-0.5 truncate text-[11px] font-semibold text-muted">{artist}</p>}
    </div>
  )
}

export function TrackRow({
  src,
  title,
  artist,
  duration,
  downloaded,
  active,
  index,
  right,
  className,
}: {
  src: string
  title: string
  artist: string
  duration: string
  downloaded?: boolean
  active?: boolean
  index?: number
  right?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex h-[64px] w-full items-center gap-3", className)}>
      {index !== undefined && (
        <span className={cn("w-4 shrink-0 text-center text-[11px] font-bold", active ? "text-violet" : "text-muted")}>
          {active ? <Equalizer className="text-violet" /> : index}
        </span>
      )}
      <Cover src={src} size={48} rounded="rounded-[14px]" />
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-[13.5px] font-extrabold leading-tight", active ? "text-violet" : "text-ink")}>
          {title}
        </p>
        <p className="mt-0.5 truncate text-[11.5px] font-semibold text-muted">{artist}</p>
      </div>
      {downloaded && <DownloadSimple size={16} weight="bold" className="shrink-0 text-mint" />}
      {right}
      <span className="w-8 shrink-0 text-right text-[11px] font-bold tabular-nums text-muted">{duration}</span>
      <DotsThree size={20} weight="fill" className="shrink-0 text-muted" />
    </div>
  )
}

export function SheetAction({
  icon,
  label,
  detail,
  danger,
  active,
}: {
  icon: ReactNode
  label: string
  detail?: string
  danger?: boolean
  active?: boolean
}) {
  return (
    <div className={cn("flex items-center gap-3.5 py-3", danger ? "text-rose" : "text-ink")}>
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-full",
          danger ? "bg-rose-soft" : "bg-canvas-deep",
          active && "bg-mint-soft text-mint",
        )}
      >
        {icon}
      </span>
      <span className="flex-1 text-[14px] font-bold">{label}</span>
      {detail && <span className="text-[12px] font-semibold text-muted">{detail}</span>}
    </div>
  )
}

export function PageDots({ count = 3, active = 0 }: { count?: number; active?: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className={cn("h-1.5 rounded-full", index === active ? "w-5 bg-ink" : "w-1.5 bg-line-strong")}
        />
      ))}
    </div>
  )
}
