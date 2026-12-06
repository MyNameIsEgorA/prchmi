import { useEffect, useRef, type ReactNode } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  DeviceMobile,
  DownloadSimple,
  Monitor,
  Palette,
  Sparkle,
  StackSimple,
  TextAa,
  WifiSlash,
} from "@phosphor-icons/react"
import { Logo, BrandPill } from "../components/brand"
import { BrowserFrame } from "../components/desktop"
import { PhoneFrame } from "../components/mobile"
import { Scaled } from "../components/scaled"
import { Badge, Button, Cover, Progress, StatusBadge, Waveform } from "../components/primitives"
import { useInView } from "../lib/useInView"
import { cn } from "../lib/cn"
import { cover } from "../data"
import {
  ROLE_META,
  type Role,
  type ScreenDef,
  findScreen,
  groupedScreens,
  screens,
  screensByRole,
} from "../screens/registry"

const MOBILE_PREVIEW = { scale: 0.4, width: 464, height: 980, boxWidth: 186, boxHeight: 392 }
const DESKTOP_PREVIEW = { scale: 0.34, width: 1440, height: 944, boxWidth: 490, boxHeight: 321 }

function LazyPreview({
  width,
  height,
  children,
}: {
  width: number
  height: number
  children: React.ReactNode
}) {
  const { ref, inView } = useInView<HTMLDivElement>("700px")
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[14px]" style={{ width, height }}>
      {inView ? (
        children
      ) : (
        <div className="flex size-full items-center justify-center rounded-[14px] bg-white/60">
          <span className="size-7 animate-spin rounded-full border-2 border-line-strong border-t-violet" />
        </div>
      )}
    </div>
  )
}

function HorizontalScroller({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const onWheel = (event: WheelEvent) => {
      const maxScroll = element.scrollWidth - element.clientWidth
      if (maxScroll <= 2) return
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return

      const atStart = element.scrollLeft <= 0
      const atEnd = element.scrollLeft >= maxScroll - 1
      if ((event.deltaY > 0 && !atEnd) || (event.deltaY < 0 && !atStart)) {
        element.scrollLeft += event.deltaY
        event.preventDefault()
      }
    }

    element.addEventListener("wheel", onWheel, { passive: false })
    return () => element.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <div ref={ref} className={cn("overscroll-x-contain", className)}>
      {children}
    </div>
  )
}

function ScreenCard({ screen }: { screen: ScreenDef }) {
  const Component = screen.component
  return (
    <Link to={`/screen/${screen.id}`} className="group block w-[242px] shrink-0 snap-start">
      <article className="rounded-[26px] border border-line bg-white p-3 transition duration-300 group-hover:-translate-y-1.5 group-hover:border-line-strong group-hover:shadow-card">
        <div className="flex h-[416px] items-center justify-center overflow-hidden rounded-[18px] bg-canvas-deep/70 p-2">
          <LazyPreview width={MOBILE_PREVIEW.boxWidth} height={MOBILE_PREVIEW.boxHeight}>
            <Scaled
              scale={MOBILE_PREVIEW.scale}
              naturalWidth={MOBILE_PREVIEW.width}
              naturalHeight={MOBILE_PREVIEW.height}
            >
              <PhoneFrame>
                <Component />
              </PhoneFrame>
            </Scaled>
          </LazyPreview>
        </div>
        <div className="px-1.5 pb-1 pt-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13.5px] font-extrabold leading-tight">{screen.title}</h3>
            <ArrowUpRight size={15} weight="bold" className="mt-0.5 shrink-0 text-muted transition group-hover:text-violet" />
          </div>
          <p className="mt-1 line-clamp-2 min-h-[30px] text-[11px] font-medium leading-snug text-muted">
            {screen.description}
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <Badge tone="violet" className="text-[10px]">{screen.uc}</Badge>
            <span className="truncate text-[10px] font-bold text-muted">{screen.tags[0]}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

function DesktopCard({ screen }: { screen: ScreenDef }) {
  const Component = screen.component
  return (
    <Link to={`/screen/${screen.id}`} className="group block w-[600px] shrink-0 snap-start">
      <article className="rounded-[26px] border border-line bg-white p-3 transition duration-300 group-hover:-translate-y-1.5 group-hover:border-line-strong group-hover:shadow-card">
        <div className="flex h-[347px] items-center justify-center overflow-hidden rounded-[18px] bg-canvas-deep/70 p-3">
          <LazyPreview width={DESKTOP_PREVIEW.boxWidth} height={DESKTOP_PREVIEW.boxHeight}>
            <Scaled
              scale={DESKTOP_PREVIEW.scale}
              naturalWidth={DESKTOP_PREVIEW.width}
              naturalHeight={DESKTOP_PREVIEW.height}
            >
              <BrowserFrame path={screen.role === "artist" ? "artist" : "moderation"}>
                <Component />
              </BrowserFrame>
            </Scaled>
          </LazyPreview>
        </div>
        <div className="flex items-start justify-between gap-4 px-1.5 pb-1 pt-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-extrabold leading-tight">{screen.title}</h3>
              <Badge tone="violet" className="text-[10px]">{screen.uc}</Badge>
            </div>
            <p className="mt-1 line-clamp-1 text-[11px] font-medium text-muted">{screen.description}</p>
          </div>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-canvas-deep text-muted transition group-hover:bg-violet group-hover:text-white">
            <ArrowUpRight size={15} weight="bold" />
          </span>
        </div>
      </article>
    </Link>
  )
}

function GroupHeading({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-4 flex items-end gap-4">
      <div>
        <h3 className="font-display text-[19px] tracking-tight">{title}</h3>
        <p className="mt-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">{count} экранов</p>
      </div>
      <span className="mb-1.5 h-px flex-1 bg-line" />
    </div>
  )
}

function RoleSection({ role }: { role: Role }) {
  const meta = ROLE_META[role]
  const groups = groupedScreens(role)
  const total = screensByRole(role).length

  return (
    <section id={meta.anchor} className="scroll-mt-24 pt-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <div className="flex items-center gap-2">
            <span className={`size-2.5 rounded-full ${meta.dot}`} />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted">{meta.label}</span>
          </div>
          <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight md:text-[40px]">
            {role === "listener"
              ? "Слушатель: мобильное приложение"
              : role === "artist"
                ? "Исполнитель: веб-кабинет"
                : "Модератор: веб-панель"}
          </h2>
          <p className="mt-3 text-[13px] font-medium leading-relaxed text-muted">{meta.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[11px] font-bold text-ink-soft">
            {role === "listener" ? <DeviceMobile size={15} weight="bold" /> : <Monitor size={15} weight="bold" />}
            {meta.device}
          </span>
          <span className="rounded-full border border-line bg-white px-3.5 py-2 text-[11px] font-bold text-ink-soft">
            {meta.dimension}
          </span>
          <span className="rounded-full bg-ink px-3.5 py-2 text-[11px] font-bold text-white">{total} экранов</span>
        </div>
      </div>

      <div className="mt-9 space-y-10">
        {groups.map((group) => (
          <div key={group.title}>
            <GroupHeading title={group.title} count={group.items.length} />
            {role === "listener" ? (
              <HorizontalScroller className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8">
                {group.items.map((screen) => (
                  <ScreenCard key={screen.id} screen={screen} />
                ))}
              </HorizontalScroller>
            ) : (
              <HorizontalScroller className="h-scroll -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 md:-mx-8 md:px-8">
                {group.items.map((screen) => (
                  <DesktopCard key={screen.id} screen={screen} />
                ))}
              </HorizontalScroller>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

const COLORS = [
  { name: "Canvas", hex: "#F3F1EA", className: "bg-canvas border border-line" },
  { name: "Ink", hex: "#17161C", className: "bg-ink" },
  { name: "Sun", hex: "#F7C948", className: "bg-sun" },
  { name: "Violet", hex: "#6D3BF5", className: "bg-violet" },
  { name: "Coral", hex: "#FF7A45", className: "bg-coral" },
  { name: "Mint", hex: "#129E74", className: "bg-mint" },
  { name: "Rose", hex: "#E5484D", className: "bg-rose" },
  { name: "Sky", hex: "#3D8BFD", className: "bg-sky" },
]

function DesignSystem() {
  return (
    <section id="design" className="scroll-mt-24 pt-24">
      <div className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-coral" />
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted">Design system</span>
      </div>
      <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight md:text-[40px]">Основа макетов</h2>
      <p className="mt-3 max-w-[720px] text-[13px] font-medium leading-relaxed text-muted">
        Светлая тёплая основа, жёлтый как основной акцент и фиолетовый для действий. Крупные радиусы, выразительная
        типографика и спокойные тени — по мотивам референсов.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <div className="rounded-[26px] border border-line bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-sun-soft text-[#8a6400]">
                <Palette size={16} weight="bold" />
              </span>
              <h3 className="font-display text-[16px]">Палитра</h3>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted">8 токенов</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {COLORS.map((color) => (
              <div key={color.name}>
                <div className={`h-16 rounded-2xl ${color.className}`} />
                <p className="mt-2 text-[11px] font-extrabold">{color.name}</p>
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-muted">{color.hex}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[26px] border border-line bg-white p-6">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-violet-soft text-violet">
              <TextAa size={16} weight="bold" />
            </span>
            <h3 className="font-display text-[16px]">Типографика</h3>
          </div>
          <p className="mt-5 font-display text-[27px] leading-tight tracking-tight">Ночной город</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Unbounded · Display / 27</p>
          <div className="my-4 h-px bg-line" />
          <p className="text-[12.5px] font-semibold leading-relaxed text-ink-soft">
            Слушайте любимую музыку, собирайте плейлисты и скачивайте треки для офлайн-прослушивания.
          </p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Manrope · Body / 12–13</p>
          <p className="mt-3 text-[9.5px] font-semibold text-muted">Unbounded · Manrope · 400 / 500 / 600 / 700 / 800</p>
        </div>

        <div className="rounded-[26px] border border-line bg-white p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-mint-soft text-mint">
              <StackSimple size={16} weight="bold" />
            </span>
            <h3 className="font-display text-[16px]">Компоненты</h3>
          </div>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-muted">Кнопки</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="sun" size="sm">Слушать</Button>
                <Button variant="violet" size="sm">Оформить</Button>
                <Button variant="outline" size="sm">Отмена</Button>
              </div>
              <p className="pt-2 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-muted">Статусы</p>
              <div className="flex flex-wrap gap-2">
                <StatusBadge status="pending" />
                <StatusBadge status="published" />
                <StatusBadge status="rejected" />
              </div>
              <p className="pt-2 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-muted">Прогресс</p>
              <Progress value={64} className="h-1.5" />
            </div>
            <div className="space-y-3">
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-muted">Waveform</p>
              <div className="rounded-xl bg-ink p-3">
                <Waveform progress={0.42} height={34} playedClassName="bg-sun" restClassName="bg-white/20" />
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-canvas p-2.5">
                <Cover src={cover("cover-abstract")} size={40} rounded="rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-extrabold">Neon Nights</p>
                  <p className="text-[9.5px] font-semibold text-muted">MIRA · 3:20</p>
                </div>
                <span className="flex size-7 items-center justify-center rounded-full bg-sun text-ink">
                  <ArrowRight size={12} weight="bold" className="rotate-180" />
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="violet">UC-01</Badge>
                <Badge tone="sun">На модерации</Badge>
                <Badge tone="mint">Офлайн</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[26px] border border-line bg-white p-6">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-sun-soft text-[#8a6400]">
              <DeviceMobile size={16} weight="bold" />
            </span>
            <h3 className="font-display text-[16px]">Носители</h3>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-xl bg-canvas p-3">
              <DeviceMobile size={22} className="text-ink" />
              <div className="flex-1">
                <p className="text-[11.5px] font-extrabold">iPhone 16 Pro Max</p>
                <p className="text-[10px] font-semibold text-muted">Слушатель · 440 × 956</p>
              </div>
              <span className="text-[9px] font-bold text-muted">Mobile</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-canvas p-3">
              <Monitor size={22} className="text-ink" />
              <div className="flex-1">
                <p className="text-[11.5px] font-extrabold">Ноутбук 15&quot;</p>
                <p className="text-[10px] font-semibold text-muted">Кабинеты · 1440 × 900</p>
              </div>
              <span className="text-[9px] font-bold text-muted">Desktop</span>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-sun-soft px-3.5 py-3 text-[10.5px] font-bold leading-snug text-[#7a5a00]">
            Мобильные экраны показаны в рамке устройства и в натуральную величину по клику.
          </div>
        </div>
      </div>
    </section>
  )
}

function Hero() {
  const home = findScreen("l-home")!
  const player = findScreen("l-player-playing")!
  const subscription = findScreen("l-subscription")!
  const HomeC = home.component
  const PlayerC = player.component
  const SubC = subscription.component
  const mobileCount = screensByRole("listener").length
  const desktopCount = screensByRole("artist").length + screensByRole("moderator").length

  return (
    <section className="relative pt-10 md:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2"
        style={{
          background:
            "radial-gradient(720px 560px at 10% 18%, rgba(247, 201, 72, 0.34), transparent 68%), radial-gradient(620px 520px at 92% 26%, rgba(109, 59, 245, 0.18), transparent 68%)",
        }}
      />

      <div className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <BrandPill />
          <h1 className="mt-5 font-display text-[38px] leading-[1.03] tracking-tight sm:text-[48px] xl:text-[58px]">
            Музыка в трёх
            <br />
            интерфейсах<span className="text-violet">.</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-[13.5px] font-medium leading-relaxed text-muted">
            {screens.length} статичных экранов музыкального сервиса Volna: мобильное приложение слушателя, кабинет
            исполнителя и веб-панель модератора. Все данные вымышленные, сценарии — из лабораторных работ.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft">
              <DeviceMobile size={13} weight="bold" /> iPhone 16 Pro Max · 440×956
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft">
              <Monitor size={13} weight="bold" /> Desktop · 1440×900
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft">
              <Sparkle size={13} weight="fill" className="text-violet" /> 11 use case
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#listener"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[13px] font-bold text-white transition hover:bg-ink/90"
            >
              Смотреть экраны
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href="#design"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-white px-6 text-[13px] font-bold text-ink transition hover:border-ink/30"
            >
              Дизайн-система
            </a>
          </div>

          <div className="mt-9 grid max-w-[520px] grid-cols-4 gap-3">
            {[
              { value: String(screens.length), label: "экранов" },
              { value: "3", label: "роли" },
              { value: String(mobileCount), label: "мобильных" },
              { value: String(desktopCount), label: "десктоп" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-line bg-white/70 px-3 py-2.5">
                <p className="font-display text-[20px] leading-none">{stat.value}</p>
                <p className="mt-1 text-[9.5px] font-bold uppercase tracking-wider text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto h-[540px] w-full max-w-[560px]">
          <div className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun/40 blur-3xl" />
          <div className="absolute left-0 top-24 hidden -rotate-[7deg] sm:block">
            <Scaled scale={0.34} naturalWidth={464} naturalHeight={980}>
              <PhoneFrame>
                <HomeC />
              </PhoneFrame>
            </Scaled>
          </div>
          <div className="absolute right-0 top-28 hidden rotate-[7deg] sm:block">
            <Scaled scale={0.34} naturalWidth={464} naturalHeight={980}>
              <PhoneFrame>
                <SubC />
              </PhoneFrame>
            </Scaled>
          </div>
          <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
            <Scaled scale={0.42} naturalWidth={464} naturalHeight={980}>
              <PhoneFrame>
                <PlayerC />
              </PhoneFrame>
            </Scaled>
          </div>
          <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full border border-line bg-white/90 px-4 py-2 text-[10px] font-bold text-ink-soft shadow-float backdrop-blur">
            Слушатель · Now Playing
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-10">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="max-w-[420px]">
          <Logo />
          <p className="mt-3 text-[11.5px] font-medium leading-relaxed text-muted">
            Учебный проект по дисциплине «Проектирование человеко-машинного интерфейса». Группа 3344: Анахин,
            Волков, Коршунов, Хангулян.
          </p>
          <p className="mt-3 text-[10px] font-semibold text-muted/80">
            Все данные и треки вымышлены. Обложки — Unsplash, иконки — Phosphor Icons (MIT).
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-[11.5px] font-bold text-ink-soft sm:grid-cols-3">
          <a href="#listener" className="hover:text-violet">Слушатель</a>
          <a href="#artist" className="hover:text-violet">Исполнитель</a>
          <a href="#moderator" className="hover:text-violet">Модератор</a>
          <a href="#design" className="hover:text-violet">Дизайн-система</a>
          <span className="text-muted">iOS · Android</span>
          <span className="text-muted">Web · 15&quot;</span>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[10px] font-bold text-muted">
        <span>Volna · музыкальный сервис · 2026</span>
        <span>Статичные макеты · без реальных интеграций</span>
      </div>
    </footer>
  )
}

export function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center gap-4 px-5 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <Logo />
          </Link>
          <span className="hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted sm:flex">
            <span className="size-1 rounded-full bg-muted" />
            Макеты · 2026
          </span>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {[
              { href: "#listener", label: "Слушатель" },
              { href: "#artist", label: "Исполнитель" },
              { href: "#moderator", label: "Модератор" },
              { href: "#design", label: "Дизайн-система" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[11.5px] font-bold text-ink-soft transition hover:bg-white hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <span className="ml-auto flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[10.5px] font-bold text-white md:ml-2">
            <span className="size-1.5 rounded-full bg-sun" />
            {screens.length} экранов
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-5 pb-10 md:px-8">
        <Hero />
        <DesignSystem />
        <RoleSection role="listener" />
        <RoleSection role="artist" />
        <RoleSection role="moderator" />
        <Footer />
      </main>
    </div>
  )
}
