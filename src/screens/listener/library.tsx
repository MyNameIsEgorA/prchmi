import {
  ArrowClockwise,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  CloudCheck,
  Crown,
  DotsThree,
  DownloadSimple,
  HardDrive,
  HeartStraight,
  ListPlus,
  Lock,
  Pause,
  Play,
  Plus,
  Queue,
  ShareNetwork,
  Shuffle,
  Trash,
  WarningCircle,
  WifiHigh,
  WifiSlash,
  X,
} from "@phosphor-icons/react"
import {
  MobileHeader,
  MobileScreen,
  Sheet,
  SheetAction,
  TrackRow,
} from "../../components/mobile"
import {
  Badge,
  Button,
  Cover,
  Divider,
  IconButton,
  Progress,
} from "../../components/primitives"
import { LISTENER, NOW_PLAYING, PLAYLISTS, PRICE, SUBSCRIPTION, TRACKS, cover } from "../../data"

function PlaylistMosaic({
  images,
  className,
  rounded = "rounded-[24px]",
}: {
  images: string[]
  className?: string
  rounded?: string
}) {
  return (
    <div className={`grid grid-cols-2 grid-rows-2 overflow-hidden bg-canvas-deep ${rounded} ${className ?? ""}`}>
      {images.slice(0, 4).map((src, index) => (
        <img key={index} src={src} alt="" className="size-full object-cover" />
      ))}
    </div>
  )
}

function PlaylistCard({ index }: { index: number }) {
  const playlist = PLAYLISTS[index]
  return (
    <div className="w-full">
      <PlaylistMosaic images={playlist.covers} className="h-[132px] w-full" />
      <div className="mt-2.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-extrabold leading-tight">{playlist.title}</p>
          <p className="mt-0.5 text-[10.5px] font-semibold text-muted">
            {playlist.count} треков · {playlist.duration}
          </p>
        </div>
        {playlist.private && <Lock size={13} className="mt-0.5 shrink-0 text-muted" />}
      </div>
    </div>
  )
}

function LibraryBody() {
  return (
    <div className="h-full overflow-hidden">
      <MobileHeader
        title="Моя коллекция"
        subtitle="3 плейлиста · 24 трека · 8 скачано"
        action={
          <div className="flex items-center gap-2">
            <IconButton variant="soft">
              <Plus size={20} weight="bold" />
            </IconButton>
            <span className="size-10 overflow-hidden rounded-full">
              <img src={LISTENER.avatar} alt="" className="size-full object-cover" />
            </span>
          </div>
        }
      />

      <div className="mt-4 flex gap-2 overflow-hidden px-6">
        {["Все", "Плейлисты", "Треки", "Скачанные"].map((filter, index) => (
          <span
            key={filter}
            className={
              index === 0
                ? "shrink-0 rounded-full bg-ink px-4 py-2 text-[12px] font-bold text-white"
                : "shrink-0 rounded-full border border-line bg-white px-4 py-2 text-[12px] font-bold text-ink-soft"
            }
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between px-6">
        <h2 className="font-display text-[17px] tracking-tight">Плейлисты</h2>
        <span className="flex items-center gap-0.5 text-[11px] font-bold text-muted">
          Создать
          <Plus size={13} weight="bold" />
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 px-6">
        {[0, 1, 2, 3].map((index) => (
          <PlaylistCard key={index} index={index} />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between px-6">
        <h2 className="font-display text-[17px] tracking-tight">Недавно прослушано</h2>
        <span className="text-[11px] font-bold text-muted">История</span>
      </div>
      <div className="mt-1 px-6">
        {[TRACKS[5], TRACKS[8]].map((track) => (
          <TrackRow
            key={track.id}
            src={track.cover}
            title={track.title}
            artist={track.artist}
            duration={track.duration}
            downloaded={track.downloaded}
          />
        ))}
      </div>
    </div>
  )
}

export function LibraryScreen() {
  return (
    <MobileScreen nav="library" miniPlayer>
      <LibraryBody />
    </MobileScreen>
  )
}

function PlaylistBody() {
  return (
    <div className="h-full overflow-hidden">
      <div className="flex items-center justify-between px-6 pt-2">
        <IconButton variant="soft">
          <CaretLeft size={19} weight="bold" />
        </IconButton>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">Плейлист</p>
        <IconButton variant="soft">
          <DotsThree size={21} weight="bold" />
        </IconButton>
      </div>

      <div className="mt-4 flex justify-center">
        <PlaylistMosaic
          images={PLAYLISTS[0].covers}
          className="size-[204px] shadow-card"
          rounded="rounded-[30px]"
        />
      </div>

      <div className="mt-5 px-7 text-center">
        <h1 className="font-display text-[23px] tracking-tight">Ночная волна</h1>
        <p className="mt-1 text-[11.5px] font-semibold text-muted">
          {LISTENER.name} · 12 треков · 48 мин
        </p>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="flex size-[54px] items-center justify-center rounded-full bg-sun text-ink shadow-float">
          <Play size={21} weight="fill" className="ml-0.5" />
        </span>
        <IconButton variant="soft">
          <Shuffle size={19} weight="bold" />
        </IconButton>
        <IconButton variant="soft">
          <DownloadSimple size={19} weight="bold" />
        </IconButton>
        <IconButton variant="soft">
          <Plus size={20} weight="bold" />
        </IconButton>
      </div>

      <div className="mt-3 px-6">
        {TRACKS.slice(0, 5).map((track, index) => (
          <TrackRow
            key={track.id}
            index={index + 1}
            src={track.cover}
            title={track.title}
            artist={track.artist}
            duration={track.duration}
            downloaded={track.downloaded}
            active={index === 0}
          />
        ))}
      </div>
    </div>
  )
}

export function PlaylistScreen() {
  return (
    <MobileScreen nav="library" miniPlayer>
      <PlaylistBody />
    </MobileScreen>
  )
}

export function PlaylistCreateScreen() {
  return (
    <MobileScreen nav="library">
      <LibraryBody />
      <Sheet>
        <h2 className="font-display text-[21px] tracking-tight">Новый плейлист</h2>
        <p className="mt-1 text-[11.5px] font-medium text-muted">Соберите подборку и вернитесь к ней на любом устройстве.</p>

        <div className="mt-5 flex items-center gap-3">
          <PlaylistMosaic images={PLAYLISTS[1].covers} className="size-[58px]" rounded="rounded-2xl" />
          <div className="flex-1">
            <p className="text-[10.5px] font-bold text-muted">Название</p>
            <div className="mt-1 flex h-12 items-center rounded-xl border-2 border-violet bg-white px-4">
              <span className="text-[14px] font-extrabold">Ночная волна</span>
              <span className="ml-0.5 h-4 w-[2px] bg-violet" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-canvas px-4 py-3">
          <div>
            <p className="text-[12px] font-bold">Приватный плейлист</p>
            <p className="text-[10px] font-semibold text-muted">Виден только вам</p>
          </div>
          <span className="relative h-6 w-11 rounded-full bg-line-strong">
            <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow" />
          </span>
        </div>

        <div className="mt-5 flex gap-3">
          <Button variant="soft" className="flex-1">
            Отмена
          </Button>
          <Button variant="sun" className="flex-1">
            Создать
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}

export function TrackMenuScreen() {
  return (
    <MobileScreen nav="library">
      <PlaylistBody />
      <Sheet>
        <div className="flex items-center gap-3">
          <Cover src={NOW_PLAYING.cover} size={58} rounded="rounded-2xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-extrabold">{NOW_PLAYING.title}</p>
            <p className="text-[11.5px] font-semibold text-muted">{NOW_PLAYING.artist} · {NOW_PLAYING.album}</p>
            <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] font-bold text-mint">
              <CloudCheck size={14} weight="fill" />
              Скачано · 8,4 МБ
            </div>
          </div>
        </div>

        <Divider className="my-4" />

        <SheetAction icon={<ListPlus size={19} weight="bold" />} label="Добавить в плейлист" />
        <SheetAction icon={<CloudCheck size={19} weight="fill" />} label="Скачано" detail="8,4 МБ" active />
        <SheetAction icon={<Queue size={19} weight="bold" />} label="Играть следующим" />
        <SheetAction icon={<ShareNetwork size={19} weight="bold" />} label="Поделиться" />
        <SheetAction icon={<HeartStraight size={19} weight="bold" />} label="В избранное" />
        <SheetAction icon={<Trash size={19} weight="bold" />} label="Удалить скачанное" danger />
      </Sheet>
    </MobileScreen>
  )
}

export function AddToPlaylistScreen() {
  return (
    <MobileScreen nav="library">
      <PlaylistBody />
      <Sheet>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[20px] tracking-tight">Добавить в плейлист</h2>
          <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[10px] font-bold text-mint">Добавлено</span>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-canvas p-2.5">
          <Cover src={NOW_PLAYING.cover} size={40} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-extrabold">{NOW_PLAYING.title}</p>
            <p className="text-[10.5px] font-semibold text-muted">{NOW_PLAYING.artist}</p>
          </div>
          <CheckCircle size={22} weight="fill" className="text-mint" />
        </div>

        <div className="mt-3">
          {PLAYLISTS.slice(0, 3).map((playlist, index) => (
            <div key={playlist.id} className="flex items-center gap-3 py-2.5">
              <PlaylistMosaic images={playlist.covers} className="size-11" rounded="rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-extrabold">{playlist.title}</p>
                <p className="text-[10.5px] font-semibold text-muted">{playlist.count} треков</p>
              </div>
              <span
                className={
                  index === 0
                    ? "flex size-6 items-center justify-center rounded-full bg-violet text-white"
                    : "size-6 rounded-full border-2 border-line-strong"
                }
              >
                {index === 0 && <Check size={14} weight="bold" />}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-3 border-t border-line pt-3">
          <span className="flex size-11 items-center justify-center rounded-xl border border-dashed border-line-strong text-muted">
            <Plus size={19} weight="bold" />
          </span>
          <p className="text-[12.5px] font-bold text-ink-soft">Создать новый плейлист</p>
        </div>

        <Button variant="sun" className="mt-4 w-full">
          Готово
        </Button>
      </Sheet>
    </MobileScreen>
  )
}

function DownloadsBody() {
  return (
    <div className="h-full overflow-hidden">
      <MobileHeader
        title="Скачанное"
        subtitle="8 треков · 64 МБ на этом устройстве"
        action={<Badge tone="mint" dot="bg-mint">Офлайн</Badge>}
      />

      <div className="mx-6 mt-5 rounded-[22px] border border-line bg-white p-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Занято</p>
            <p className="mt-1 font-display text-[24px] leading-none">64 МБ</p>
          </div>
          <p className="text-[10.5px] font-bold text-muted">из 512 МБ</p>
        </div>
        <Progress value={12.5} className="mt-3" barClassName="bg-mint" />
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[10.5px] font-semibold text-muted">Скачивать только по Wi-Fi</span>
          <span className="relative h-6 w-11 rounded-full bg-violet">
            <span className="absolute left-[22px] top-0.5 size-5 rounded-full bg-white shadow" />
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between px-6">
        <h2 className="font-display text-[17px] tracking-tight">Готово</h2>
        <span className="text-[11px] font-bold text-muted">3 трека</span>
      </div>
      <div className="mt-1 px-6">
        {[TRACKS[0], TRACKS[1], TRACKS[6]].map((track) => (
          <div key={track.id} className="flex h-[60px] items-center gap-3">
            <Cover src={track.cover} size={46} rounded="rounded-[13px]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-extrabold">{track.title}</p>
              <p className="flex items-center gap-1 text-[10.5px] font-semibold text-mint">
                <CloudCheck size={12} weight="fill" />
                8,4 МБ · готово
              </p>
            </div>
            <DotsThree size={20} weight="fill" className="text-muted" />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between px-6">
        <h2 className="font-display text-[17px] tracking-tight">Загрузка</h2>
        <span className="text-[11px] font-bold text-violet">1 трек</span>
      </div>
      <div className="mt-2 px-6">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
          <Cover src={TRACKS[4].cover} size={46} rounded="rounded-[13px]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-extrabold">{TRACKS[4].title}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <Progress value={64} className="h-1 flex-1" />
              <span className="text-[10px] font-bold text-violet">64%</span>
            </div>
          </div>
          <span className="flex size-8 items-center justify-center rounded-full bg-canvas-deep text-muted">
            <X size={14} weight="bold" />
          </span>
        </div>
      </div>

      <div className="mx-6 mt-4 flex items-center gap-2 rounded-xl bg-sun-soft px-3.5 py-2.5 text-[10.5px] font-bold text-[#7a5a00]">
        <CloudCheck size={15} weight="fill" />
        Офлайн-доступ действует до {SUBSCRIPTION.ends}
      </div>
    </div>
  )
}

export function DownloadsScreen() {
  return (
    <MobileScreen nav="library" miniPlayer>
      <DownloadsBody />
    </MobileScreen>
  )
}

export function DownloadProgressScreen() {
  return (
    <MobileScreen nav="library">
      <DownloadsBody />
      <Sheet>
        <div className="flex items-center gap-3">
          <Cover src={TRACKS[4].cover} size={62} rounded="rounded-2xl" />
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-extrabold">{TRACKS[4].title}</p>
            <p className="text-[11.5px] font-semibold text-muted">{TRACKS[4].artist} · WAV · 16,2 МБ</p>
          </div>
          <Badge tone="violet">Загрузка</Badge>
        </div>

        <div className="mt-5">
          <Progress value={64} className="h-2" />
          <div className="mt-2 flex items-center justify-between text-[10.5px] font-bold">
            <span className="text-muted">10,4 МБ из 16,2 МБ</span>
            <span className="text-violet">64% · осталось 12 сек</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-canvas px-3.5 py-2.5 text-[10.5px] font-semibold text-ink-soft">
          <WifiHigh size={15} weight="bold" className="text-mint" />
          Загрузка продолжится в фоне. Можно свернуть экран.
        </div>

        <div className="mt-4 flex gap-3">
          <Button variant="outline" className="flex-1">
            Свернуть
          </Button>
          <Button variant="dangerSoft" className="flex-1" icon={<X size={15} weight="bold" />}>
            Отменить
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}


export function PlaylistCreateEmptyScreen() {
  return (
    <MobileScreen nav="library">
      <LibraryBody />
      <Sheet>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-[21px] tracking-tight">Новый плейлист</h2>
            <p className="mt-1 text-[11.5px] font-medium text-muted">Соберите подборку и вернитесь к ней на любом устройстве.</p>
          </div>
          <Badge tone="rose">Ошибка</Badge>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <PlaylistMosaic images={PLAYLISTS[1].covers} className="size-[58px]" rounded="rounded-2xl" />
          <div className="flex-1">
            <p className="text-[10.5px] font-bold text-muted">Название</p>
            <div className="mt-1 flex h-12 items-center rounded-xl border-2 border-rose bg-rose-soft/25 px-4">
              <span className="text-[14px] font-semibold text-muted">Введите название</span>
              <span className="ml-0.5 h-4 w-[2px] bg-rose" />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[10.5px] font-bold text-rose">
              <WarningCircle size={12} weight="fill" />
              Название не может быть пустым
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-canvas px-4 py-3">
          <div>
            <p className="text-[12px] font-bold">Приватный плейлист</p>
            <p className="text-[10px] font-semibold text-muted">Виден только вам</p>
          </div>
          <span className="relative h-6 w-11 rounded-full bg-line-strong">
            <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow" />
          </span>
        </div>

        <div className="mt-5 flex gap-3">
          <Button variant="soft" className="flex-1">
            Отмена
          </Button>
          <Button variant="sun" className="flex-1" disabled>
            Создать
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}

export function PlaylistCreateFailedScreen() {
  return (
    <MobileScreen nav="library">
      <LibraryBody />
      <Sheet>
        <div className="flex items-start gap-2.5 rounded-xl border border-rose/25 bg-rose-soft px-3.5 py-3 text-rose">
          <WarningCircle size={20} weight="fill" className="mt-0.5 shrink-0" />
          <div>
            <p className="text-[11.5px] font-extrabold">Не удалось создать плейлист</p>
            <p className="text-[10.5px] font-semibold text-rose/75">
              Сохранение не подтверждено. Проверьте соединение и повторите.
            </p>
          </div>
        </div>

        <h2 className="mt-4 font-display text-[21px] tracking-tight">Новый плейлист</h2>
        <div className="mt-4 flex items-center gap-3">
          <PlaylistMosaic images={PLAYLISTS[1].covers} className="size-[58px]" rounded="rounded-2xl" />
          <div className="flex-1">
            <p className="text-[10.5px] font-bold text-muted">Название</p>
            <div className="mt-1 flex h-12 items-center rounded-xl border-2 border-violet bg-white px-4">
              <span className="text-[14px] font-extrabold">Ночная волна</span>
              <span className="ml-0.5 h-4 w-[2px] bg-violet" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-canvas px-4 py-3">
          <div>
            <p className="text-[12px] font-bold">Приватный плейлист</p>
            <p className="text-[10px] font-semibold text-muted">Виден только вам</p>
          </div>
          <span className="relative h-6 w-11 rounded-full bg-line-strong">
            <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow" />
          </span>
        </div>

        <div className="mt-5 flex gap-3">
          <Button variant="soft" className="flex-1">
            Отмена
          </Button>
          <Button variant="sun" className="flex-1" icon={<ArrowClockwise size={16} weight="bold" />}>
            Повторить
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}

export function AddToPlaylistEmptyScreen() {
  return (
    <MobileScreen nav="library">
      <PlaylistBody />
      <Sheet>
        <h2 className="font-display text-[20px] tracking-tight">Добавить в плейлист</h2>

        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-canvas p-2.5">
          <Cover src={NOW_PLAYING.cover} size={40} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-extrabold">{NOW_PLAYING.title}</p>
            <p className="text-[10.5px] font-semibold text-muted">{NOW_PLAYING.artist}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-line-strong bg-canvas/60 px-5 py-7 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-white text-muted shadow-sm">
            <ListPlus size={24} weight="bold" />
          </span>
          <p className="mt-3 text-[13px] font-extrabold">У вас пока нет плейлистов</p>
          <p className="mt-1 max-w-[240px] text-[10.5px] font-semibold leading-snug text-muted">
            Создайте первый плейлист, чтобы сохранить в него этот трек.
          </p>
        </div>

        <div className="mt-3 flex items-center gap-3 border-t border-line pt-3">
          <span className="flex size-11 items-center justify-center rounded-xl border border-dashed border-line-strong text-muted">
            <Plus size={19} weight="bold" />
          </span>
          <p className="text-[12.5px] font-bold text-ink-soft">Создать новый плейлист</p>
        </div>

        <Button variant="soft" className="mt-3 w-full">
          Вернуться к треку
        </Button>
      </Sheet>
    </MobileScreen>
  )
}

export function DownloadNoSpaceScreen() {
  return (
    <MobileScreen nav="library">
      <DownloadsBody />
      <Sheet>
        <div className="flex items-start gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-rose-soft text-rose">
            <HardDrive size={24} weight="bold" />
          </span>
          <div>
            <h2 className="font-display text-[20px] tracking-tight">Недостаточно места</h2>
            <p className="mt-1 text-[11px] font-semibold text-muted">Для загрузки трека нужно освободить ещё 24 МБ.</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3">
          <Cover src={TRACKS[4].cover} size={46} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-extrabold">{TRACKS[4].title}</p>
            <p className="text-[10.5px] font-semibold text-muted">{TRACKS[4].artist} · WAV · 16,2 МБ</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-line bg-white p-3.5">
          <div className="flex items-center justify-between text-[10.5px] font-bold">
            <span className="text-muted">Свободно на устройстве</span>
            <span className="text-rose">8 МБ из 512 МБ</span>
          </div>
          <Progress value={98} className="mt-2" barClassName="bg-rose" />
        </div>

        <div className="mt-4 flex gap-3">
          <Button variant="outline" className="flex-1">
            Отмена
          </Button>
          <Button variant="sun" className="flex-1">
            Управлять хранилищем
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}

export function DownloadInterruptedScreen() {
  return (
    <MobileScreen nav="library">
      <DownloadsBody />
      <Sheet>
        <div className="flex items-start gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sun-soft text-[#8a6400]">
            <WifiSlash size={24} weight="bold" />
          </span>
          <div>
            <h2 className="font-display text-[20px] tracking-tight">Загрузка прервалась</h2>
            <p className="mt-1 text-[11px] font-semibold text-muted">Соединение потеряно. Загружено 38%.</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3">
          <Cover src={TRACKS[4].cover} size={46} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-extrabold">{TRACKS[4].title}</p>
            <p className="text-[10.5px] font-semibold text-muted">{TRACKS[4].artist} · 16,2 МБ</p>
          </div>
          <Badge tone="sun">Прервано</Badge>
        </div>

        <div className="mt-3">
          <Progress value={38} className="h-1.5" />
          <div className="mt-1.5 flex justify-between text-[10px] font-bold">
            <span className="text-muted">6,2 МБ из 16,2 МБ</span>
            <span className="text-violet">38%</span>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <Button variant="outline" className="flex-1">
            Отменить
          </Button>
          <Button variant="sun" className="flex-1" icon={<ArrowClockwise size={16} weight="bold" />}>
            Повторить
          </Button>
        </div>
      </Sheet>
    </MobileScreen>
  )
}

export function DownloadNoSubscriptionScreen() {
  return (
    <MobileScreen nav="library">
      <PlaylistBody />
      <Sheet>
        <div className="flex items-start gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sun-soft text-[#8a6400]">
            <Crown size={24} weight="fill" />
          </span>
          <div>
            <h2 className="font-display text-[20px] tracking-tight">Скачивание по подписке</h2>
            <p className="mt-1 text-[11px] font-semibold text-muted">
              Скачивать треки и слушать их офлайн можно с Volna Plus.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3">
          <Cover src={NOW_PLAYING.cover} size={46} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-extrabold">{NOW_PLAYING.title}</p>
            <p className="text-[10.5px] font-semibold text-muted">{NOW_PLAYING.artist} · {NOW_PLAYING.duration}</p>
          </div>
          <Lock size={16} className="text-muted" />
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Volna Plus · 1 месяц</p>
            <p className="mt-0.5 text-[11px] font-semibold text-ink-soft">Скачивание и офлайн-доступ</p>
          </div>
          <p className="font-display text-[18px]">{PRICE}</p>
        </div>

        <Button variant="sun" size="lg" className="mt-4 w-full">
          Оформить за {PRICE}
        </Button>
        <Button variant="ghost" size="md" className="mt-1 w-full">
          Не сейчас
        </Button>
      </Sheet>
    </MobileScreen>
  )
}

export function LibraryPreviewCard() {
  return (
    <div className="rounded-2xl bg-white p-3">
      <div className="flex items-center gap-3">
        <PlaylistMosaic images={PLAYLISTS[0].covers} className="size-11" rounded="rounded-xl" />
        <div className="flex-1">
          <p className="text-[12px] font-extrabold">Ночная волна</p>
          <p className="text-[10px] font-semibold text-muted">12 треков · 48 мин</p>
        </div>
        <CaretRight size={15} weight="bold" className="text-muted" />
      </div>
    </div>
  )
}

export const LISTENER_LIBRARY_COVERS = {
  nightWave: cover("cover-cassette"),
  focus: cover("cover-studio"),
  pause: <Pause size={18} weight="fill" />,
  play: <Play size={18} weight="fill" />,
  wifi: <WifiHigh size={16} weight="bold" />,
}
