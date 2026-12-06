import { Link, useParams } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  DeviceMobile,
  Info,
  Monitor,
} from "@phosphor-icons/react"
import { Logo } from "../components/brand"
import { BrowserFrame } from "../components/desktop"
import { PhoneFrame } from "../components/mobile"
import { Badge } from "../components/primitives"
import { useFitScale } from "../lib/useFitScale"
import { ROLE_META, findScreen, neighbourScreens, type Role } from "../screens/registry"

const roleTone: Record<Role, "sun" | "violet" | "mint"> = {
  listener: "sun",
  artist: "violet",
  moderator: "mint",
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <Logo />
      <h1 className="mt-4 font-display text-[28px] tracking-tight">Экран не найден</h1>
      <p className="max-w-[380px] text-[12.5px] font-medium text-muted">
        Возможно, ссылка устарела. Вернитесь на главную и выберите нужный макет.
      </p>
      <Link to="/" className="mt-2 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-bold text-white">
        <ArrowLeft size={16} weight="bold" />
        Все экраны
      </Link>
    </div>
  )
}

export function ScreenPage() {
  const { id } = useParams()
  const screen = findScreen(id)
  const naturalWidth = screen?.kind === "desktop" ? 1440 : 464
  const naturalHeight = screen?.kind === "desktop" ? 944 : 980
  const fit = useFitScale(naturalWidth, naturalHeight, screen?.kind === "mobile" ? 72 : 96)

  if (!screen) return <NotFound />

  const Component = screen.component
  const meta = ROLE_META[screen.role]
  const { prev, next } = neighbourScreens(screen.id)

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-3 px-4 md:px-6">
          <Link
            to="/"
            className="flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[11.5px] font-bold text-ink-soft transition hover:border-ink/30 hover:text-ink"
          >
            <ArrowLeft size={14} weight="bold" />
            Все экраны
          </Link>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <Link to="/" className="hidden items-center gap-2 sm:flex">
            <Logo compact />
            <span className="text-[11px] font-bold text-muted">volna.music / {screen.id}</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Badge tone={roleTone[screen.role]}>{meta.label}</Badge>
            <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft sm:flex">
              {screen.kind === "mobile" ? <DeviceMobile size={13} weight="bold" /> : <Monitor size={13} weight="bold" />}
              {meta.dimension}
            </span>
            <Link
              to={`/raw/${screen.id}`}
              className="flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[11px] font-bold text-white"
            >
              <ArrowSquareOut size={13} weight="bold" />
              <span className="hidden sm:inline">1:1</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1680px] gap-5 px-4 py-5 md:px-6 xl:grid-cols-[356px_minmax(0,1fr)]">
        <aside className="self-start rounded-[28px] border border-line bg-white p-6 xl:sticky xl:top-[88px]">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={roleTone[screen.role]} dot={meta.dot}>
              {meta.label}
            </Badge>
            <Badge tone="neutral">{screen.kind === "mobile" ? "Mobile" : "Desktop"}</Badge>
            <Badge tone="violet">{screen.uc}</Badge>
          </div>

          <h1 className="mt-4 font-display text-[25px] leading-tight tracking-tight">{screen.title}</h1>
          <p className="mt-2.5 text-[12.5px] font-medium leading-relaxed text-muted">{screen.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {screen.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-canvas px-2.5 py-1 text-[10px] font-bold text-ink-soft">
                {tag}
              </span>
            ))}
          </div>

          {screen.note && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-sun-soft/70 p-3.5">
              <Info size={16} weight="bold" className="mt-0.5 shrink-0 text-[#8a6400]" />
              <p className="text-[10.5px] font-semibold leading-relaxed text-[#6b5307]">{screen.note}</p>
            </div>
          )}

          <div className="mt-5 space-y-2.5 border-t border-line pt-4">
            {[
              { label: "Роль", value: meta.label },
              { label: "Группа", value: screen.group },
              { label: "Носитель", value: meta.device },
              { label: "Размер", value: `${meta.dimension} px` },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4">
                <span className="text-[10.5px] font-semibold text-muted">{row.label}</span>
                <span className="text-right text-[11px] font-extrabold">{row.value}</span>
              </div>
            ))}
          </div>

          <Link
            to={`/raw/${screen.id}`}
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-white text-[12px] font-bold text-ink transition hover:border-ink/30"
          >
            <ArrowSquareOut size={15} weight="bold" />
            Открыть в натуральную величину
          </Link>
          <p className="mt-2 text-center text-[9.5px] font-semibold text-muted/80">
            {naturalWidth} × {naturalHeight} px
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 border-t border-line pt-4">
            {prev ? (
              <Link
                to={`/screen/${prev.id}`}
                className="group rounded-2xl border border-line p-3 transition hover:border-line-strong hover:bg-canvas"
              >
                <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-muted">
                  <ArrowLeft size={11} weight="bold" /> Назад
                </span>
                <p className="mt-1 line-clamp-2 text-[11px] font-extrabold leading-tight group-hover:text-violet">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <div className="rounded-2xl border border-dashed border-line p-3 text-[10px] font-semibold text-muted/60">
                Начало
              </div>
            )}
            {next ? (
              <Link
                to={`/screen/${next.id}`}
                className="group rounded-2xl border border-line p-3 text-right transition hover:border-line-strong hover:bg-canvas"
              >
                <span className="flex items-center justify-end gap-1 text-[9px] font-extrabold uppercase tracking-wider text-muted">
                  Далее <ArrowRight size={11} weight="bold" />
                </span>
                <p className="mt-1 line-clamp-2 text-[11px] font-extrabold leading-tight group-hover:text-violet">
                  {next.title}
                </p>
              </Link>
            ) : (
              <div className="rounded-2xl border border-dashed border-line p-3 text-right text-[10px] font-semibold text-muted/60">
                Конец
              </div>
            )}
          </div>
        </aside>

        <section
          ref={fit.ref}
          className="relative flex h-[72vh] min-h-[560px] items-center justify-center overflow-hidden rounded-[32px] border border-line bg-[#e9e5db] studio-dots xl:h-[calc(100vh-130px)]"
        >
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-black/5 bg-white/80 px-3 py-1.5 text-[10px] font-bold text-ink-soft shadow-sm backdrop-blur">
            {screen.kind === "mobile" ? <DeviceMobile size={13} weight="bold" /> : <Monitor size={13} weight="bold" />}
            {meta.device} · {meta.dimension}
            <span className="text-muted">· {Math.round(fit.scale * 100)}%</span>
          </div>

          <div
            className="shrink-0"
            style={{ transform: `scale(${fit.scale})`, transformOrigin: "center center" }}
          >
            {screen.kind === "mobile" ? (
              <PhoneFrame>
                <Component />
              </PhoneFrame>
            ) : (
              <BrowserFrame path={screen.role === "artist" ? "artist" : "moderation"}>
                <Component />
              </BrowserFrame>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export function RawPage() {
  const { id } = useParams()
  const screen = findScreen(id)
  if (!screen) return <NotFound />
  const Component = screen.component
  const meta = ROLE_META[screen.role]

  return (
    <div className="min-h-screen bg-canvas studio-grid">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-3 px-4 md:px-6">
          <Link
            to={`/screen/${screen.id}`}
            className="flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[11.5px] font-bold text-ink-soft transition hover:border-ink/30 hover:text-ink"
          >
            <ArrowLeft size={14} weight="bold" />
            К описанию
          </Link>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <div className="flex min-w-0 items-center gap-2">
            <Logo compact />
            <span className="truncate text-[11px] font-bold text-ink">{screen.title}</span>
            <Badge tone={roleTone[screen.role]}>{meta.label}</Badge>
          </div>
          <span className="ml-auto hidden rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft sm:block">
            Натуральный размер · {meta.dimension} px
          </span>
        </div>
      </header>

      <div className="w-max min-w-full px-6 py-8">
        <div className="mx-auto w-max">
          {screen.kind === "mobile" ? (
            <PhoneFrame>
              <Component />
            </PhoneFrame>
          ) : (
            <BrowserFrame path={screen.role === "artist" ? "artist" : "moderation"}>
              <Component />
            </BrowserFrame>
          )}
        </div>
      </div>
    </div>
  )
}
