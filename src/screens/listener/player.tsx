import {
  ArrowClockwise,
  CaretDown,
  CaretRight,
  CloudCheck,
  DotsThree,
  DownloadSimple,
  Heart,
  LockKey,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Trash,
  WarningCircle,
  WifiSlash,
} from "@phosphor-icons/react"
import { MobileScreen } from "../../components/mobile"
import {
  Badge,
  Button,
  Cover,
  Equalizer,
  IconButton,
  Progress,
  Waveform,
} from "../../components/primitives"
import { NEXT_TRACK, NOW_PLAYING } from "../../data"

function PlayerArtwork({ src, dimmed }: { src: string; dimmed?: boolean }) {
  return (
    <div className="relative mx-auto mt-3 size-[300px]">
      <div className="absolute -inset-4 rounded-[52px] bg-sun/45 blur-2xl" />
      <div className="absolute -bottom-5 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-violet/10 blur-[60px]" />
      <div className="absolute inset-0 rotate-6 rounded-[36px] border border-line bg-white/70" />
      <Cover
        src={src}
        size={300}
        rounded="rounded-[36px]"
        className={`relative shadow-[0_30px_60px_-30px_rgba(23,22,28,0.55)] ${dimmed ? "opacity-45 grayscale" : ""}`}
      />
      {dimmed && (
        <div className="absolute inset-0 flex items-center justify-center rounded-[36px] bg-white/40">
          <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-ink shadow-card">
            <LockKey size={28} weight="fill" />
          </span>
        </div>
      )}
    </div>
  )
}

function PlayerControls({ paused }: { paused?: boolean }) {
  return (
    <div className="mt-7 flex items-center justify-between px-1 text-ink">
      <Shuffle size={21} weight="bold" className="text-violet" />
      <SkipBack size={28} weight="fill" />
      <span className="flex size-[68px] items-center justify-center rounded-full bg-violet text-white shadow-[0_18px_36px_-16px_rgba(109,59,245,0.75)]">
        {paused ? <Play size={26} weight="fill" className="ml-1" /> : <Pause size={26} weight="fill" />}
      </span>
      <SkipForward size={28} weight="fill" />
      <Repeat size={21} weight="bold" className="text-muted" />
    </div>
  )
}

function PlayerExtras() {
  return (
    <div className="mt-5 flex items-center justify-center gap-2">
      {["Текст песни", "Очередь · 9", "Похожие"].map((label) => (
        <span
          key={label}
          className="rounded-full border border-line bg-white px-3.5 py-2 text-[10px] font-bold text-ink-soft"
        >
          {label}
        </span>
      ))}
    </div>
  )
}

function NextTrackCard() {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
      <Cover src={NEXT_TRACK.cover} size={38} rounded="rounded-xl" />
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-muted">Далее в очереди</p>
        <p className="truncate text-[12px] font-bold text-ink">{NEXT_TRACK.title}</p>
      </div>
      <Equalizer className="text-violet" />
      <CaretRight size={16} weight="bold" className="text-muted" />
    </div>
  )
}

export function PlayerPlayingScreen() {
  return (
    <MobileScreen>
      <div className="relative flex h-full flex-col overflow-hidden px-6">
        <div className="pointer-events-none absolute -left-24 top-10 size-64 rounded-full bg-violet/10 blur-[80px]" />
        <div className="pointer-events-none absolute -right-20 bottom-16 size-56 rounded-full bg-sun/30 blur-[80px]" />

        <div className="relative flex items-center justify-between pt-2">
          <IconButton variant="soft">
            <CaretDown size={20} weight="bold" />
          </IconButton>
          <div className="text-center">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-muted">Сейчас играет</p>
            <p className="mt-0.5 text-[11px] font-bold text-ink-soft">Ночная волна · 3 из 12</p>
          </div>
          <IconButton variant="soft">
            <DotsThree size={22} weight="bold" />
          </IconButton>
        </div>

        <PlayerArtwork src={NOW_PLAYING.cover} />

        <div className="mt-7 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="truncate font-display text-[22px] tracking-tight">{NOW_PLAYING.title}</h1>
            <p className="mt-1 text-[12px] font-semibold text-muted">{NOW_PLAYING.artist} · {NOW_PLAYING.album}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-rose-soft text-rose">
              <Heart size={19} weight="fill" />
            </span>
            <span className="flex size-10 items-center justify-center rounded-full bg-mint-soft text-mint">
              <CloudCheck size={19} weight="fill" />
            </span>
          </div>
        </div>

        <div className="mt-4">
          <Waveform progress={0.34} height={48} playedClassName="bg-violet" restClassName="bg-line-strong" />
          <div className="mt-1 flex justify-between text-[10px] font-bold tabular-nums text-muted">
            <span>1:16</span>
            <span>{NOW_PLAYING.duration}</span>
          </div>
        </div>

        <PlayerControls />
        <PlayerExtras />

        <NextTrackCard />
      </div>
    </MobileScreen>
  )
}

export function PlayerPausedScreen() {
  return (
    <MobileScreen>
      <div className="relative flex h-full flex-col overflow-hidden px-6">
        <div className="pointer-events-none absolute -left-24 top-10 size-64 rounded-full bg-violet/10 blur-[80px]" />
        <div className="pointer-events-none absolute -right-20 bottom-16 size-56 rounded-full bg-sun/25 blur-[80px]" />

        <div className="relative flex items-center justify-between pt-2">
          <IconButton variant="soft">
            <CaretDown size={20} weight="bold" />
          </IconButton>
          <div className="text-center">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-muted">Сейчас играет</p>
            <p className="mt-0.5 text-[11px] font-bold text-ink-soft">Ночная волна · 3 из 12</p>
          </div>
          <IconButton variant="soft">
            <DotsThree size={22} weight="bold" />
          </IconButton>
        </div>

        <PlayerArtwork src={NOW_PLAYING.cover} />

        <div className="mt-6 flex justify-center">
          <Badge tone="violet" dot="bg-violet">
            Пауза · позиция сохранена
          </Badge>
        </div>

        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="truncate font-display text-[22px] tracking-tight">{NOW_PLAYING.title}</h1>
            <p className="mt-1 text-[12px] font-semibold text-muted">{NOW_PLAYING.artist} · {NOW_PLAYING.album}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-rose-soft text-rose">
              <Heart size={19} weight="fill" />
            </span>
            <span className="flex size-10 items-center justify-center rounded-full bg-mint-soft text-mint">
              <CloudCheck size={19} weight="fill" />
            </span>
          </div>
        </div>

        <div className="mt-4">
          <Waveform progress={0.34} height={48} playedClassName="bg-violet/50" restClassName="bg-line-strong" />
          <div className="mt-1 flex justify-between text-[10px] font-bold tabular-nums text-muted">
            <span>1:16</span>
            <span>{NOW_PLAYING.duration}</span>
          </div>
        </div>

        <PlayerControls paused />
        <PlayerExtras />

        <NextTrackCard />
      </div>
    </MobileScreen>
  )
}

export function OfflinePlayerScreen() {
  return (
    <MobileScreen>
      <div className="relative flex h-full flex-col overflow-hidden px-6">
        <div className="pointer-events-none absolute -left-20 top-24 size-64 rounded-full bg-mint/10 blur-[80px]" />
        <div className="pointer-events-none absolute -right-16 bottom-20 size-52 rounded-full bg-sun/25 blur-[80px]" />

        <div className="flex items-center justify-between pt-2">
          <IconButton variant="soft">
            <CaretDown size={20} weight="bold" />
          </IconButton>
          <div className="text-center">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-muted">Офлайн-плеер</p>
            <p className="mt-0.5 text-[11px] font-bold text-ink-soft">Ночная волна · 3 из 12</p>
          </div>
          <IconButton variant="soft">
            <DotsThree size={22} weight="bold" />
          </IconButton>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-mint/25 bg-mint-soft px-4 py-3 text-mint">
          <WifiSlash size={20} weight="bold" />
          <div className="flex-1">
            <p className="text-[12px] font-extrabold">Нет сети · офлайн-режим</p>
            <p className="text-[10.5px] font-semibold text-mint/75">Играет сохранённая запись с устройства</p>
          </div>
          <Badge tone="mint" className="bg-white/70 text-mint">До 06.01</Badge>
        </div>

        <PlayerArtwork src={NOW_PLAYING.cover} />

        <div className="mt-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="truncate font-display text-[22px] tracking-tight">{NOW_PLAYING.title}</h1>
            <p className="mt-1 text-[12px] font-semibold text-muted">{NOW_PLAYING.artist} · 8,4 МБ на устройстве</p>
          </div>
          <span className="flex size-10 items-center justify-center rounded-full bg-mint-soft text-mint">
            <CloudCheck size={20} weight="fill" />
          </span>
        </div>

        <div className="mt-4">
          <Waveform progress={0.46} height={44} playedClassName="bg-mint" restClassName="bg-line-strong" />
          <div className="mt-1 flex justify-between text-[10px] font-bold tabular-nums text-muted">
            <span>1:42</span>
            <span>{NOW_PLAYING.duration}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between px-1 text-ink">
          <Shuffle size={20} weight="bold" className="text-muted" />
          <SkipBack size={26} weight="fill" />
          <span className="flex size-16 items-center justify-center rounded-full bg-mint text-white shadow-[0_18px_36px_-16px_rgba(18,158,116,0.7)]">
            <Pause size={24} weight="fill" />
          </span>
          <SkipForward size={26} weight="fill" />
          <Repeat size={20} weight="bold" className="text-muted" />
        </div>

        <PlayerExtras />

        <div className="mt-auto mb-2 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
          <DownloadSimple size={20} weight="bold" className="text-mint" />
          <p className="flex-1 text-[11.5px] font-bold text-ink-soft">8 треков доступны без сети</p>
          <CaretRight size={16} weight="bold" className="text-muted" />
        </div>
      </div>
    </MobileScreen>
  )
}

export function OfflineExpiredScreen() {
  return (
    <MobileScreen nav="library">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="mx-6 mt-1 flex items-center gap-3 rounded-2xl border border-rose/20 bg-rose-soft px-4 py-3 text-rose">
          <LockKey size={20} weight="fill" />
          <div className="flex-1">
            <p className="text-[12px] font-extrabold">Подписка закончилась 05.12.2026</p>
            <p className="text-[10.5px] font-semibold text-rose/70">Офлайн-доступ приостановлен</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="relative mx-auto size-[238px]">
            <Cover src={NOW_PLAYING.cover} size={238} rounded="rounded-[32px]" className="opacity-40 grayscale" />
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[32px] bg-white/40 text-ink">
              <span className="flex size-16 items-center justify-center rounded-full bg-white/90 shadow-card">
                <LockKey size={30} weight="fill" />
              </span>
              <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em]">Офлайн закрыт</p>
            </div>
          </div>
        </div>

        <div className="mt-6 px-7 text-center">
          <h1 className="font-display text-[21px] tracking-tight">Ночной город</h1>
          <p className="text-[12px] font-semibold text-muted">MIRA · сохранённый трек</p>
          <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-ink-soft">
            Файл остался на устройстве, но право на офлайн-прослушивание действует только в оплаченный период.
          </p>
          <Button variant="sun" className="mt-5 w-full" size="lg">
            Продлить за 299 ₽
          </Button>
          <p className="mt-3 text-[10.5px] font-semibold text-muted">Новый период: 06.12.2026 — 06.01.2027</p>
        </div>

        <div className="mx-6 mt-auto mb-3 rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted">Скачано на устройстве</span>
            <span className="text-[11px] font-extrabold">8 треков · 64 МБ</span>
          </div>
          <Progress value={48} className="mt-3" />
        </div>
      </div>
    </MobileScreen>
  )
}

export function OfflineErrorScreen() {
  return (
    <MobileScreen nav="library">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="mx-6 mt-1 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
          <WifiSlash size={20} weight="bold" className="text-muted" />
          <div className="flex-1">
            <p className="text-[12px] font-extrabold">Нет сети</p>
            <p className="text-[10.5px] font-semibold text-muted">Повторное скачивание станет доступно при подключении</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-7 pb-8 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-rose-soft text-rose">
            <WarningCircle size={44} weight="fill" />
          </span>
          <h1 className="mt-6 font-display text-[22px] tracking-tight">Файл недоступен</h1>
          <p className="mt-2 text-[12.5px] font-medium leading-relaxed text-muted">
            Не удалось прочитать сохранённую запись. Возможно, файл повреждён или был удалён с устройства.
          </p>

          <div className="mt-7 flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left">
            <Cover src={NOW_PLAYING.cover} size={52} rounded="rounded-xl" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-extrabold">{NOW_PLAYING.title}</p>
              <p className="text-[11px] font-semibold text-muted">{NOW_PLAYING.artist} · {NOW_PLAYING.duration}</p>
            </div>
            <Badge tone="rose">Ошибка</Badge>
          </div>

          <Button
            variant="sun"
            size="lg"
            className="mt-5 w-full"
            icon={<ArrowClockwise size={18} weight="bold" />}
            disabled
          >
            Скачать снова
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="mt-3 w-full"
            icon={<Trash size={18} weight="bold" />}
          >
            Удалить из устройства
          </Button>
          <p className="mt-4 text-[10.5px] font-semibold text-muted">
            Повторное скачивание доступно после подключения к сети
          </p>
        </div>
      </div>
    </MobileScreen>
  )
}
