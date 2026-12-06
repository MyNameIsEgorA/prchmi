import type { ReactNode } from "react"
import {
  ArrowSquareOut,
  Bell,
  BookOpen,
  CaretRight,
  ClockCounterClockwise,
  DotsThree,
  Gear,
  House,
  ListChecks,
  MagnifyingGlass,
  MusicNotes,
  Play,
  Question,
  SlidersHorizontal,
  UploadSimple,
  User,
} from "@phosphor-icons/react"
import { cn } from "../lib/cn"
import { Avatar, Button, Cover, Divider, Waveform } from "./primitives"
import { Logo } from "./brand"
import { ARTIST, MODERATOR } from "../data"

export type DesktopRole = "artist" | "moderator"

export function BrowserFrame({
  children,
  className,
  path = "studio",
}: {
  children: ReactNode
  className?: string
  path?: string
}) {
  return (
    <div className={cn("w-[1440px] overflow-hidden rounded-[18px] border border-black/15 bg-[#e6e1d6] shadow-soft", className)}>
      <div className="flex h-11 items-center gap-4 border-b border-black/10 px-5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-6 w-[340px] items-center justify-center gap-2 rounded-md bg-white/70 text-[11px] font-semibold text-ink-soft">
          <span className="size-2 rounded-full bg-mint" />
          volna.music/{path}
        </div>
        <div className="flex items-center gap-2 text-ink-soft/60">
          <SlidersHorizontal size={14} />
          <ArrowSquareOut size={14} />
        </div>
      </div>
      <div className="h-[900px] w-[1440px] overflow-hidden bg-canvas">{children}</div>
    </div>
  )
}

const artistNav = [
  { id: "overview", label: "Обзор", icon: House },
  { id: "tracks", label: "Мои треки", icon: MusicNotes },
  { id: "upload", label: "Новая заявка", icon: UploadSimple },
  { id: "profile", label: "Профиль", icon: User },
]

const moderatorNav = [
  { id: "queue", label: "Очередь", icon: ListChecks },
  { id: "history", label: "История решений", icon: ClockCounterClockwise },
  { id: "rules", label: "Правила", icon: BookOpen },
]

export function DesktopShell({
  role,
  active,
  children,
  className,
  overlay,
}: {
  role: DesktopRole
  active: string
  children: ReactNode
  className?: string
  overlay?: ReactNode
}) {
  const isArtist = role === "artist"
  const nav = isArtist ? artistNav : moderatorNav
  const user = isArtist ? ARTIST : MODERATOR
  const accent = isArtist ? "bg-sun-soft" : "bg-violet-soft"

  return (
    <div className={cn("relative flex h-[900px] w-[1440px] bg-canvas text-ink", className)}>
      <aside className="flex w-[252px] shrink-0 flex-col border-r border-line bg-white px-5 py-6">
        <div className="flex items-center justify-between px-1">
          <Logo />
          <span
            className={cn(
              "rounded-full px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider",
              isArtist ? "bg-sun-soft text-[#7a5a00]" : "bg-violet-soft text-violet",
            )}
          >
            {isArtist ? "Artist" : "Mod"}
          </span>
        </div>

        <div className="mt-7 px-1">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
            {isArtist ? "Кабинет исполнителя" : "Модерация"}
          </p>
        </div>

        <nav className="mt-3 flex flex-col gap-1">
          {nav.map(({ id, label, icon: Icon }) => {
            const isActive = id === active
            return (
              <div
                key={id}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-bold",
                  isActive ? cn(accent, "text-ink") : "text-ink-soft",
                )}
              >
                <Icon size={19} weight={isActive ? "fill" : "regular"} className={isActive ? "text-ink" : "text-muted"} />
                {label}
                {isActive && <span className="ml-auto size-1.5 rounded-full bg-violet" />}
              </div>
            )
          })}
        </nav>

        <div className="mt-6 px-1">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Аккаунт</p>
        </div>
        <nav className="mt-3 flex flex-col gap-1">
          <div className="flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-bold text-ink-soft">
            <Gear size={19} className="text-muted" />
            Настройки
          </div>
          <div className="flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-bold text-ink-soft">
            <Question size={19} className="text-muted" />
            Поддержка
          </div>
        </nav>

        <div className="mt-auto">
          <div className="rounded-2xl border border-line bg-canvas/70 p-3">
            <div className="flex items-center gap-2.5">
              <Avatar src={user.avatar} size={38} />
              <div className="min-w-0">
                <p className="truncate text-[12px] font-extrabold">{isArtist ? user.name : user.name}</p>
                <p className="truncate text-[10px] font-semibold text-muted">
                  {isArtist ? "Исполнитель" : "Модератор"}
                </p>
              </div>
              <DotsThree size={18} weight="bold" className="ml-auto text-muted" />
            </div>
          </div>
          <p className="mt-3 px-1 text-[10px] font-semibold text-muted/80">Volna Studio · v1.0 · 2026</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[74px] shrink-0 items-center justify-between border-b border-line bg-white/60 px-8">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-muted">
            <span>Volna Studio</span>
            <CaretRight size={12} weight="bold" />
            <span className="font-bold text-ink">{isArtist ? "Кабинет исполнителя" : "Интерфейс модератора"}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-[300px] items-center gap-2.5 rounded-full border border-line bg-white px-4 text-muted">
              <MagnifyingGlass size={17} weight="bold" />
              <span className="text-[12px] font-semibold">Поиск по сервису…</span>
            </div>
            <span className="relative flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink-soft">
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-rose" />
            </span>
            <div className="flex items-center gap-2.5">
              <Avatar src={user.avatar} size={36} />
              <div className="leading-tight">
                <p className="text-[12px] font-extrabold">{isArtist ? ARTIST.name : MODERATOR.name}</p>
                <p className="text-[10px] font-semibold text-muted">{isArtist ? "Исполнитель" : "Модератор"}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-hidden">{children}</main>
      </div>
      {overlay && <div className="absolute inset-0 z-50">{overlay}</div>}
    </div>
  )
}

export function PageHeader({
  title,
  subtitle,
  actions,
  eyebrow,
  className,
}: {
  title: string
  subtitle?: string
  actions?: ReactNode
  eyebrow?: string
  className?: string
}) {
  return (
    <div className={cn("flex items-start justify-between gap-6", className)}>
      <div>
        {eyebrow && <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">{eyebrow}</p>}
        <h1 className="font-display text-[27px] leading-tight tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-[620px] text-[12.5px] font-medium leading-relaxed text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
    </div>
  )
}

export function Panel({
  children,
  className,
  title,
  subtitle,
  action,
  padded = true,
}: {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  action?: ReactNode
  padded?: boolean
}) {
  return (
    <section className={cn("rounded-[22px] border border-line bg-white", className)}>
      {(title || action) && (
        <div className={cn("flex items-start justify-between gap-4 px-6 pt-5", padded && "pb-4")}>
          <div>
            {title && <h2 className="font-display text-[16px] tracking-tight">{title}</h2>}
            {subtitle && <p className="mt-1 text-[11.5px] font-medium text-muted">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {padded ? <div className="px-6 pb-6">{children}</div> : children}
    </section>
  )
}

export function StatCard({
  icon,
  label,
  value,
  hint,
  tone = "sun",
}: {
  icon: ReactNode
  label: string
  value: string
  hint?: string
  tone?: "sun" | "violet" | "mint" | "rose" | "sky"
}) {
  const tones: Record<string, string> = {
    sun: "bg-sun-soft text-[#8a6400]",
    violet: "bg-violet-soft text-violet",
    mint: "bg-mint-soft text-mint",
    rose: "bg-rose-soft text-rose",
    sky: "bg-sky-soft text-sky",
  }
  return (
    <div className="rounded-[20px] border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <span className={cn("flex size-9 items-center justify-center rounded-xl", tones[tone])}>{icon}</span>
        {hint && <span className="text-[10px] font-bold text-muted">{hint}</span>}
      </div>
      <p className="mt-4 font-display text-[28px] leading-none tracking-tight">{value}</p>
      <p className="mt-1.5 text-[11.5px] font-bold text-muted">{label}</p>
    </div>
  )
}

export function AudioPlayer({
  cover,
  title,
  artist,
  duration,
  progress = 0.35,
  tone = "light",
  className,
}: {
  cover: string
  title: string
  artist: string
  duration: string
  progress?: number
  tone?: "ink" | "light"
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        tone === "ink" ? "bg-ink text-white" : "border border-line bg-canvas text-ink",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Cover src={cover} size={46} rounded="rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-extrabold">{title}</p>
          <p className={cn("truncate text-[11px] font-semibold", tone === "ink" ? "text-white/55" : "text-muted")}>
            {artist}
          </p>
        </div>
        <span className="flex size-10 items-center justify-center rounded-full bg-sun text-ink">
          <Play size={16} weight="fill" />
        </span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className={cn("text-[10px] font-bold tabular-nums", tone === "ink" ? "text-white/60" : "text-muted")}>
          1:24
        </span>
        <Waveform
          progress={progress}
          height={30}
          playedClassName={tone === "ink" ? "bg-sun" : "bg-violet"}
          restClassName={tone === "ink" ? "bg-white/20" : "bg-line-strong"}
          className="flex-1"
        />
        <span className={cn("text-[10px] font-bold tabular-nums", tone === "ink" ? "text-white/60" : "text-muted")}>
          {duration}
        </span>
      </div>
    </div>
  )
}

export function FormField({
  label,
  value,
  placeholder,
  hint,
  error,
  required,
  className,
  multiline,
}: {
  label: string
  value?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  className?: string
  multiline?: boolean
}) {
  return (
    <label className={cn("block", className)}>
      <span className="flex items-center gap-1 text-[11.5px] font-extrabold text-ink">
        {label}
        {required && <span className="text-rose">*</span>}
      </span>
      <span
        className={cn(
          "mt-2 flex items-center rounded-xl border bg-white px-4 text-[13px] font-semibold",
          multiline ? "h-28 items-start py-3" : "h-12",
          error ? "border-rose/60 bg-rose-soft/30" : "border-line-strong",
          !value && "text-muted",
        )}
      >
        {value || placeholder}
      </span>
      {error ? (
        <span className="mt-1.5 block text-[11px] font-bold text-rose">{error}</span>
      ) : (
        hint && <span className="mt-1.5 block text-[11px] font-medium text-muted">{hint}</span>
      )}
    </label>
  )
}

export function Toggle({ on, label }: { on?: boolean; label?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={cn("relative h-6 w-11 rounded-full", on ? "bg-violet" : "bg-line-strong")}>
        <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow", on ? "left-[22px]" : "left-0.5")} />
      </span>
      {label && <span className="text-[12px] font-bold text-ink-soft">{label}</span>}
    </span>
  )
}

export function TableHead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 border-b border-line pb-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-muted", className)}>
      {children}
    </div>
  )
}

export function EmptyHint({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-dashed border-line-strong bg-canvas/60 px-4 py-3 text-[11.5px] font-semibold text-muted">{children}</div>
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 text-[12px] font-semibold text-ink-soft">
      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet" />
      <span>{children}</span>
    </div>
  )
}

export function BackLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5 text-[11.5px] font-bold text-muted", className)}>
      <CaretRight size={12} weight="bold" className="rotate-180" />
      {children}
    </div>
  )
}

export function MiniMeta({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-[12.5px] font-bold text-ink">{value}</p>
    </div>
  )
}

export function UserChip({ src, name, role }: { src: string; name: string; role: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Avatar src={src} size={34} />
      <div className="leading-tight">
        <p className="text-[12px] font-extrabold">{name}</p>
        <p className="text-[10px] font-semibold text-muted">{role}</p>
      </div>
    </div>
  )
}

export function DividerRow() {
  return <Divider className="my-2" />
}

export { Button }
