import {
  ArrowRight,
  ArrowSquareOut,
  Bell,
  CaretRight,
  ChartBar,
  Check,
  CheckCircle,
  CloudArrowUp,
  CloudSlash,
  DotsThree,
  Eye,
  FileAudio,
  HourglassMedium,
  ImageSquare,
  Info,
  MusicNotes,
  PencilSimple,
  Plus,
  Sparkle,
  TrendUp,
  UploadSimple,
  WarningCircle,
  X,
  XCircle,
} from "@phosphor-icons/react"
import {
  AudioPlayer,
  BackLink,
  Bullet,
  DesktopShell,
  FormField,
  MiniMeta,
  PageHeader,
  Panel,
  StatCard,
  TableHead,
  Toggle,
} from "../components/desktop"
import {
  Badge,
  Button,
  Cover,
  Divider,
  MeterDots,
  Progress,
  StatusBadge,
} from "../components/primitives"
import { ARTIST, ARTIST_APPLICATIONS, type Application, type TrackStatus } from "../data"

const RECENT = ARTIST_APPLICATIONS.slice(0, 4)

function TrackTable({ rows }: { rows: Application[] }) {
  return (
    <div>
      <TableHead className="px-1">
        <span className="flex-1">Трек</span>
        <span className="w-[130px]">Статус</span>
        <span className="w-[140px]">Отправлено</span>
        <span className="w-[150px]">Решение</span>
        <span className="w-8" />
      </TableHead>
      {rows.map((row) => (
        <div
          key={row.id}
          className="grid grid-cols-[minmax(0,1fr)_130px_140px_150px_32px] items-center gap-4 border-b border-line/70 px-1 py-3.5 last:border-0"
        >
          <div className="flex min-w-0 items-center gap-3">
            <Cover src={row.cover} size={42} rounded="rounded-xl" />
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-extrabold">{row.title}</p>
              <p className="truncate text-[10.5px] font-semibold text-muted">{row.artist} · {row.id}</p>
            </div>
          </div>
          <div>
            <StatusBadge status={row.status} />
          </div>
          <span className="text-[10.5px] font-bold text-muted">{row.sent}</span>
          <span className="text-[10.5px] font-bold text-muted">{row.decision ?? "—"}</span>
          <DotsThree size={19} weight="bold" className="text-muted" />
        </div>
      ))}
    </div>
  )
}

export function ArtistDashboardScreen() {
  return (
    <DesktopShell role="artist" active="overview">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="Обзор"
          subtitle="Следите за заявками и прослушиваниями. Новые треки появляются в каталоге только после одобрения модератора."
          actions={
            <>
              <Button variant="outline" size="md">
                Правила публикации
              </Button>
              <Button variant="sun" size="md" icon={<UploadSimple size={17} weight="bold" />}>
                Отправить трек
              </Button>
            </>
          }
        />

        <div className="mt-6 grid grid-cols-4 gap-4">
          <StatCard icon={<MusicNotes size={19} weight="bold" />} label="Всего треков" value="12" hint="за всё время" tone="sun" />
          <StatCard icon={<HourglassMedium size={19} weight="bold" />} label="На модерации" value="2" hint="ожидают решения" tone="violet" />
          <StatCard icon={<CheckCircle size={19} weight="bold" />} label="Опубликовано" value="9" hint="в каталоге" tone="mint" />
          <StatCard icon={<XCircle size={19} weight="bold" />} label="Отклонено" value="1" hint="есть причина" tone="rose" />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-5">
          <Panel
            className="col-span-2"
            title="Последние заявки"
            subtitle="Статусы обновляются автоматически после решения модератора"
            action={<span className="flex items-center gap-1 text-[11px] font-bold text-muted">Все треки <CaretRight size={12} weight="bold" /></span>}
          >
            <TrackTable rows={RECENT} />
          </Panel>

          <div className="flex flex-col gap-5">
            <Panel title="Прослушивания" subtitle="Последние 7 дней">
              <div className="flex items-end justify-between gap-2 pt-2">
                {[46, 64, 52, 78, 96, 71, 88].map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className={`w-full rounded-t-lg ${index === 4 ? "bg-violet" : "bg-sun/70"}`}
                      style={{ height: `${height}px` }}
                    />
                    <span className="text-[9px] font-bold text-muted">{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"][index]}</span>
                  </div>
                ))}
              </div>
              <Divider className="my-4" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted">За неделю</p>
                  <p className="mt-0.5 font-display text-[20px]">24 812</p>
                </div>
                <Badge tone="mint" dot="bg-mint">+18%</Badge>
              </div>
            </Panel>

            <div className="rounded-[22px] bg-sun p-5">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7a5a00]">
                <Sparkle size={14} weight="fill" />
                Совет
              </div>
              <p className="mt-2 text-[12.5px] font-bold leading-snug text-[#5e4700]">
                Качественная обложка помогает пройти модерацию быстрее.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

const FILTERS = [
  { key: "all", label: "Все", count: 12 },
  { key: "pending", label: "На модерации", count: 2 },
  { key: "published", label: "Опубликованы", count: 9 },
  { key: "rejected", label: "Отклонены", count: 1 },
]

export function ArtistTracksScreen() {
  return (
    <DesktopShell role="artist" active="tracks">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="Мои треки"
          subtitle="Все заявки и опубликованные треки исполнителя MIRA"
          actions={
            <Button variant="sun" size="md" icon={<Plus size={17} weight="bold" />}>
              Новая заявка
            </Button>
          }
        />

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {FILTERS.map((filter, index) => (
              <span
                key={filter.key}
                className={
                  index === 0
                    ? "flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11.5px] font-bold text-white"
                    : "flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[11.5px] font-bold text-ink-soft"
                }
              >
                {filter.label}
                <span className={index === 0 ? "text-white/50" : "text-muted"}>{filter.count}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11px] font-bold text-muted">
            <span className="flex h-9 items-center gap-2 rounded-full border border-line bg-white px-3.5">
              Сначала новые
              <CaretRight size={11} weight="bold" className="rotate-90" />
            </span>
          </div>
        </div>

        <Panel className="mt-4" padded={false}>
          <div className="px-6 py-5">
            <TableHead className="px-1">
              <span className="flex-1">Трек</span>
              <span className="w-[130px]">Статус</span>
              <span className="w-[140px]">Отправлено</span>
              <span className="w-[150px]">Решение</span>
              <span className="w-8" />
            </TableHead>
            {ARTIST_APPLICATIONS.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[minmax(0,1fr)_130px_140px_150px_32px] items-center gap-4 border-b border-line/70 px-1 py-4 last:border-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Cover src={row.cover} size={44} rounded="rounded-xl" />
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-extrabold">{row.title}</p>
                    <p className="truncate text-[10.5px] font-semibold text-muted">{row.artist} · {row.format} · {row.duration}</p>
                  </div>
                </div>
                <StatusBadge status={row.status} />
                <span className="text-[10.5px] font-bold text-muted">{row.sent}</span>
                <span className="text-[10.5px] font-bold text-muted">{row.decision ?? "—"}</span>
                <DotsThree size={19} weight="bold" className="text-muted" />
              </div>
            ))}
            <div className="flex items-center justify-between pt-4 text-[10.5px] font-bold text-muted">
              <span>Показано 5 из 12 заявок</span>
              <span className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full border border-line bg-white">1</span>
                <span className="flex size-7 items-center justify-center rounded-full text-muted">2</span>
                <span className="flex size-7 items-center justify-center rounded-full text-muted">3</span>
              </span>
            </div>
          </div>
        </Panel>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[11px] font-semibold text-muted">
          <Info size={15} weight="bold" className="text-violet" />
          Отклонённый трек не попадает в каталог, но причина отказа сохраняется и доступна здесь.
        </div>
      </div>
    </DesktopShell>
  )
}

function UploadChecklist({ state = "ok" }: { state?: "ok" | "error" }) {
  const items =
    state === "ok"
      ? [
          { label: "Аудиофайл", text: "night-city-final.wav · 41 МБ", done: true },
          { label: "Обложка", text: "загружена", done: true },
          { label: "Название трека", text: "Ночной город", done: true },
          { label: "Имя исполнителя", text: "MIRA", done: true },
        ]
      : [
          { label: "Аудиофайл", text: "night-city-final.wav · 41 МБ", done: true },
          { label: "Обложка", text: "не загружена", done: false },
          { label: "Название трека", text: "не заполнено", done: false },
          { label: "Имя исполнителя", text: "не заполнено", done: false },
        ]

  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <div key={item.label} className="flex items-start gap-2.5">
          <span
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
              item.done ? "bg-mint-soft text-mint" : "bg-rose-soft text-rose"
            }`}
          >
            {item.done ? <Check size={12} weight="bold" /> : <X size={12} weight="bold" />}
          </span>
          <div>
            <p className="text-[11.5px] font-extrabold">{item.label}</p>
            <p className={`text-[10.5px] font-semibold ${item.done ? "text-muted" : "text-rose"}`}>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ArtistUploadScreen() {
  return (
    <DesktopShell role="artist" active="upload">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="Новая заявка"
          subtitle="Передайте аудио, обложку и обязательные метаданные. После отправки заявка попадёт в очередь модерации."
          actions={<Button variant="outline" size="md">Сохранить черновик</Button>}
        />

        <div className="mt-6 grid grid-cols-3 gap-5">
          <Panel className="col-span-2" title="Материалы трека" subtitle="Все поля со звёздочкой обязательны">
            <div>
              <p className="text-[11.5px] font-extrabold">
                Аудиофайл <span className="text-rose">*</span>
              </p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-line-strong bg-canvas/60 p-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-sun-soft text-[#7a5a00]">
                  <FileAudio size={22} weight="bold" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-extrabold">night-city-final.wav</p>
                  <p className="text-[10.5px] font-semibold text-muted">3:42 · WAV · 41 МБ · загружено</p>
                </div>
                <span className="flex size-7 items-center justify-center rounded-full bg-mint-soft text-mint">
                  <Check size={14} weight="bold" />
                </span>
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-muted">
                  <X size={13} weight="bold" />
                </span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11.5px] font-extrabold">
                Обложка <span className="text-rose">*</span>
              </p>
              <div className="mt-2 flex items-center gap-4 rounded-xl border border-line-strong bg-canvas/60 p-3.5">
                <Cover src="/covers/cover-cassette.jpg" size={84} rounded="rounded-xl" />
                <div className="flex-1">
                  <p className="text-[12.5px] font-extrabold">cover-night-city.jpg</p>
                  <p className="text-[10.5px] font-semibold text-muted">Изображение · 1,8 МБ</p>
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] font-bold text-mint">
                    <CheckCircle size={12} weight="fill" />
                    Соответствует требованиям
                  </p>
                </div>
                <Button variant="outline" size="sm">Заменить</Button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <FormField label="Название трека" value="Ночной город" required hint="Отображается в каталоге" />
              <FormField label="Имя исполнителя" value="MIRA" required hint="Публичное имя артиста" />
            </div>

            <Divider className="my-5" />

            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-semibold text-muted">
                Отправляя заявку, вы подтверждаете права на публикацию материала.
              </p>
              <div className="flex gap-3">
                <Button variant="ghost" size="md">Отмена</Button>
                <Button variant="sun" size="md" icon={<CloudArrowUp size={17} weight="bold" />}>
                  Отправить на модерацию
                </Button>
              </div>
            </div>
          </Panel>

          <div className="flex flex-col gap-5">
            <Panel title="Перед отправкой" subtitle="Проверка обязательных данных">
              <UploadChecklist />
              <div className="mt-4 rounded-xl bg-mint-soft px-3 py-2.5 text-[10.5px] font-bold text-mint">
                Всё готово к отправке
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold">
                    <Bell size={13} weight="fill" />
                    Push о решении
                  </p>
                  <p className="mt-0.5 text-[9.5px] font-semibold text-muted">На это устройство</p>
                </div>
                <Toggle on />
              </div>
            </Panel>
            <Panel title="Как проходит проверка" subtitle="Обычно до 24 часов">
              <div className="space-y-3">
                <Bullet>Модератор проверяет аудио, обложку и метаданные.</Bullet>
                <Bullet>При одобрении трек появится в каталоге слушателей.</Bullet>
                <Bullet>При отказе сохранится причина — её можно прочитать здесь.</Bullet>
              </div>
              <div className="mt-4 rounded-lg bg-sun-soft px-3 py-2 text-[10px] font-bold leading-snug text-[#7a5a00]">
                Качественная обложка помогает пройти проверку быстрее.
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

export function ArtistUploadErrorsScreen() {
  return (
    <DesktopShell role="artist" active="upload">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="Новая заявка"
          subtitle="Передайте аудио, обложку и обязательные метаданные. После отправки заявка попадёт в очередь модерации."
          actions={<Button variant="outline" size="md">Сохранить черновик</Button>}
        />

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-rose/25 bg-rose-soft px-4 py-3">
          <WarningCircle size={20} weight="fill" className="text-rose" />
          <div>
            <p className="text-[11.5px] font-extrabold text-rose">Проверьте обязательные поля</p>
            <p className="text-[10.5px] font-semibold text-rose/75">Не хватает обложки, названия трека и имени исполнителя</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-5">
          <Panel className="col-span-2" title="Материалы трека" subtitle="Все поля со звёздочкой обязательны">
            <div>
              <p className="text-[11.5px] font-extrabold">
                Аудиофайл <span className="text-rose">*</span>
              </p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-line-strong bg-canvas/60 p-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-sun-soft text-[#7a5a00]">
                  <FileAudio size={22} weight="bold" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-extrabold">night-city-final.wav</p>
                  <p className="text-[10.5px] font-semibold text-muted">3:42 · WAV · 41 МБ · загружено</p>
                </div>
                <span className="flex size-7 items-center justify-center rounded-full bg-mint-soft text-mint">
                  <Check size={14} weight="bold" />
                </span>
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-muted">
                  <X size={13} weight="bold" />
                </span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11.5px] font-extrabold">
                Обложка <span className="text-rose">*</span>
              </p>
              <div className="mt-2 flex items-center gap-4 rounded-xl border-2 border-dashed border-rose/40 bg-rose-soft/30 p-3.5">
                <span className="flex size-[84px] items-center justify-center rounded-xl bg-rose-soft text-rose">
                  <ImageSquare size={28} weight="bold" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-extrabold text-rose">Обложка не загружена</p>
                  <p className="text-[10.5px] font-semibold text-muted">Загрузите изображение для обложки трека</p>
                  <p className="mt-1.5 text-[10px] font-bold text-rose">Загрузите файл обложки</p>
                </div>
                <Button variant="outline" size="sm">Выбрать файл</Button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <FormField label="Название трека" placeholder="Например, Ночной город" required error="Укажите название трека" />
              <FormField label="Имя исполнителя" placeholder="Как подписать трек" required error="Укажите имя исполнителя" />
            </div>

            <Divider className="my-5" />

            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-semibold text-rose">3 поля требуют внимания</p>
              <div className="flex gap-3">
                <Button variant="ghost" size="md">Отмена</Button>
                <Button variant="sun" size="md" icon={<CloudArrowUp size={17} weight="bold" />} disabled>
                  Отправить на модерацию
                </Button>
              </div>
            </div>
          </Panel>

          <div className="flex flex-col gap-5">
            <Panel title="Перед отправкой" subtitle="Проверка обязательных данных">
              <UploadChecklist state="error" />
              <div className="mt-4 rounded-xl bg-rose-soft px-3 py-2.5 text-[10.5px] font-bold text-rose">
                Заполните 3 обязательных пункта
              </div>
            </Panel>
            <Panel title="Требования к обложке" subtitle="Проверяется автоматически">
              <div className="space-y-2 text-[11px] font-semibold text-ink-soft">
                <p>· Изображение в хорошем качестве</p>
                <p>· Подходит для обложки трека</p>
                <p>· Без посторонних логотипов и текста</p>
              </div>
              <div className="mt-3 rounded-lg bg-sun-soft px-3 py-2 text-[10px] font-bold leading-snug text-[#7a5a00]">
                Черновик сохраняется автоматически. Можно вернуться и догрузить обложку позже.
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

export function ArtistUploadSuccessScreen() {
  return (
    <DesktopShell role="artist" active="upload">
      <div className="flex h-full items-center justify-center p-8">
        <div className="grid w-full max-w-[980px] grid-cols-[1.2fr_1fr] gap-6">
          <div className="rounded-[28px] border border-line bg-white p-8 text-center">
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-mint-soft text-mint">
              <CheckCircle size={50} weight="fill" />
            </span>
            <h1 className="mt-5 font-display text-[25px] tracking-tight">Заявка отправлена</h1>
            <p className="mx-auto mt-2 max-w-[360px] text-[12.5px] font-medium leading-relaxed text-muted">
              Трек «Ночной город» передан на модерацию. Статус обновится здесь, а также придёт push-уведомление.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3.5 text-left">
              <Cover src="/covers/cover-cassette.jpg" size={56} rounded="rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-extrabold">Ночной город</p>
                <p className="text-[10.5px] font-semibold text-muted">MIRA · A-2048 · 3:42</p>
              </div>
              <StatusBadge status="pending" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-canvas px-3 py-2.5 text-left">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-muted">Время отправки</p>
                <p className="mt-1 text-[11.5px] font-extrabold">06.12.2026, 10:24</p>
              </div>
              <div className="rounded-xl bg-canvas px-3 py-2.5 text-left">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-muted">Ожидаемое решение</p>
                <p className="mt-1 text-[11.5px] font-extrabold">до 24 часов</p>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <Button variant="outline" size="md">Отправить ещё</Button>
              <Button variant="sun" size="md" icon={<ArrowRight size={16} weight="bold" />}>
                К моим заявкам
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Panel title="Что дальше" subtitle="Жизненный цикл заявки">
              <div className="space-y-4">
                {[
                  { title: "Заявка создана", text: "Материалы сохранены", done: true },
                  { title: "На модерации", text: "Проверяет модератор", done: true, active: true },
                  { title: "Решение", text: "Публикация или причина отказа", done: false },
                ].map((step, index) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <span className="flex flex-col items-center">
                      <span
                        className={`flex size-6 items-center justify-center rounded-full text-[10px] font-black ${
                          step.done ? "bg-mint-soft text-mint" : "bg-canvas-deep text-muted"
                        }`}
                      >
                        {step.done ? <Check size={12} weight="bold" /> : index + 1}
                      </span>
                      {index < 2 && <span className="mt-1 h-6 w-px bg-line-strong" />}
                    </span>
                    <div>
                      <p className="text-[11.5px] font-extrabold">{step.title}</p>
                      <p className="text-[10.5px] font-semibold text-muted">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
            <div className="rounded-[22px] border border-line bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-sun-soft text-[#7a5a00]">
                  <Bell size={16} weight="fill" />
                </span>
                <p className="text-[11.5px] font-extrabold">Push включён</p>
              </div>
              <p className="mt-2 text-[11px] font-semibold leading-relaxed text-muted">
                Push-уведомление придёт на это устройство сразу после решения модератора.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}


export function ArtistUploadSaveErrorScreen() {
  return (
    <DesktopShell role="artist" active="upload">
      <div className="flex h-full items-center justify-center p-8">
        <div className="grid w-full max-w-[980px] grid-cols-[1.2fr_1fr] gap-6">
          <div className="rounded-[28px] border border-line bg-white p-8 text-center">
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-sun-soft text-[#8a6400]">
              <CloudSlash size={50} weight="bold" />
            </span>
            <h1 className="mt-5 font-display text-[24px] tracking-tight">Отправка не подтверждена</h1>
            <p className="mx-auto mt-2 max-w-[390px] text-[12.5px] font-medium leading-relaxed text-muted">
              Связь прервалась до сохранения заявки. Проверьте список своих заявок перед повторной отправкой.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3.5 text-left">
              <Cover src="/covers/cover-cassette.jpg" size={56} rounded="rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-extrabold">Ночной город</p>
                <p className="text-[10.5px] font-semibold text-muted">MIRA · 3:42</p>
              </div>
              <Badge tone="sun" dot="bg-sun-deep">Статус неизвестен</Badge>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <Button variant="outline" size="md">Вернуться к форме</Button>
              <Button variant="sun" size="md" icon={<Eye size={16} weight="bold" />}>
                Проверить мои заявки
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Panel title="Что сделать сейчас" subtitle="Перед повторной отправкой">
              <div className="space-y-3">
                <Bullet>Откройте список заявок и проверьте, появилась ли новая.</Bullet>
                <Bullet>Если заявка уже есть, повторять отправку не нужно.</Bullet>
                <Bullet>Если заявки нет, отправьте материалы ещё раз.</Bullet>
              </div>
            </Panel>
            <div className="rounded-[22px] bg-sun p-5">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7a5a00]">
                <WarningCircle size={14} weight="bold" />
                Важно
              </div>
              <p className="mt-2 text-[11.5px] font-bold leading-snug text-[#5e4700]">
                Заявка не считается созданной, пока сохранение не подтверждено.
              </p>
            </div>
            <div className="rounded-[22px] border border-line bg-white p-5">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                <Bell size={14} weight="fill" />
                Уведомление
              </div>
              <p className="mt-2 text-[11px] font-semibold leading-relaxed text-muted">
                Если заявка сохранилась, push о решении придёт на это устройство.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

function ApplicationDetail({ state }: { state: TrackStatus }) {
  const application = ARTIST_APPLICATIONS.find((item) => item.status === state) ?? ARTIST_APPLICATIONS[0]
  const actions =
    state === "pending" ? (
      <>
        <Button variant="outline" size="md" icon={<PencilSimple size={16} weight="bold" />}>
          Обновить материалы
        </Button>
      </>
    ) : state === "published" ? (
      <Button variant="sun" size="md" icon={<Eye size={16} weight="bold" />}>
        Открыть в каталоге
      </Button>
    ) : null

  return (
    <DesktopShell role="artist" active="tracks">
      <div className="h-full overflow-hidden p-8">
        <BackLink>Мои треки / {application.id}</BackLink>
        <div className="mt-2 flex items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-[27px] tracking-tight">{application.title}</h1>
              <StatusBadge status={state} />
            </div>
            <p className="mt-1.5 text-[12px] font-semibold text-muted">
              {application.artist} · заявка {application.id} · отправлена {application.sent}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">{actions}</div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            <Panel title="Материалы заявки" subtitle="Доступны отправителю и модератору">
              <div className="flex items-start gap-5">
                <Cover src={application.cover} size={156} rounded="rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[20px] tracking-tight">{application.title}</p>
                  <p className="mt-1 text-[12px] font-semibold text-muted">{application.artist}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <MiniMeta label="Формат" value={application.format} />
                    <MiniMeta label="Размер" value={application.size} />
                    <MiniMeta label="Длительность" value={application.duration} />
                    <MiniMeta label="Заявка" value={application.id} />
                  </div>
                  <div className="mt-4">
                    <AudioPlayer
                      cover={application.cover}
                      title={application.title}
                      artist={application.artist}
                      duration={application.duration}
                      progress={state === "rejected" ? 0.12 : 0.42}
                    />
                  </div>
                </div>
              </div>
            </Panel>

            {state === "rejected" && (
              <div className="rounded-[22px] border border-rose/25 bg-rose-soft p-5">
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-rose">
                  <WarningCircle size={16} weight="fill" />
                  Причина отклонения
                </div>
                <p className="mt-2 text-[12.5px] font-semibold leading-relaxed text-[#8a2b30]">
                  {application.reason}
                </p>
                <p className="mt-3 text-[10.5px] font-semibold text-rose/70">
                  Причина сохранена модератором {application.moderator} и доступна отправителю.
                </p>
              </div>
            )}

            {state === "published" && (
              <div className="grid grid-cols-2 gap-4">
                <Panel title="Прослушивания" className="col-span-1">
                  <p className="font-display text-[24px]">18 240</p>
                  <div className="mt-2 flex items-center gap-1 text-[10.5px] font-bold text-mint">
                    <TrendUp size={13} weight="bold" />
                    +12% за неделю
                  </div>
                </Panel>
                <Panel title="В плейлистах" className="col-span-1">
                  <p className="font-display text-[24px]">342</p>
                  <p className="mt-2 text-[10.5px] font-bold text-muted">слушателей</p>
                </Panel>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <Panel title="Статус заявки" subtitle="Хронология решения">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-mint-soft text-mint">
                    <Check size={12} weight="bold" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-extrabold">Отправлено</p>
                    <p className="text-[10.5px] font-semibold text-muted">{application.sent}</p>
                  </div>
                </div>
                <div className="ml-3 h-4 w-px bg-line-strong" />
                <div className="flex items-start gap-3">
                  <span
                    className={`flex size-6 items-center justify-center rounded-full ${
                      state === "pending" ? "bg-sun-soft text-[#8a6400]" : "bg-mint-soft text-mint"
                    }`}
                  >
                    {state === "pending" ? <HourglassMedium size={13} weight="bold" /> : <Check size={12} weight="bold" />}
                  </span>
                  <div>
                    <p className="text-[11.5px] font-extrabold">
                      {state === "pending" ? "На модерации" : "Рассмотрено"}
                    </p>
                    <p className="text-[10.5px] font-semibold text-muted">
                      {state === "pending" ? "Ожидает решения модератора" : application.decision}
                    </p>
                  </div>
                </div>
                {state !== "pending" && (
                  <>
                    <div className="ml-3 h-4 w-px bg-line-strong" />
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex size-6 items-center justify-center rounded-full ${
                          state === "published" ? "bg-mint-soft text-mint" : "bg-rose-soft text-rose"
                        }`}
                      >
                        {state === "published" ? <Check size={12} weight="bold" /> : <X size={12} weight="bold" />}
                      </span>
                      <div>
                        <p className="text-[11.5px] font-extrabold">
                          {state === "published" ? "Опубликован" : "Отклонён"}
                        </p>
                        <p className="text-[10.5px] font-semibold text-muted">Модератор: {application.moderator}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Panel>

            <div className="rounded-[22px] border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-extrabold">Push-уведомления</p>
                <Toggle on />
              </div>
              <p className="mt-2 text-[10.5px] font-semibold leading-relaxed text-muted">
                {state === "pending"
                  ? "Сообщим, когда модератор примет решение."
                  : state === "published"
                    ? "Push-уведомление о решении отправлено на устройство."
                    : "Push-уведомление об отклонении отправлено на устройство."}
              </p>
            </div>

            <div className="rounded-[22px] bg-canvas-deep p-5">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                <Info size={14} weight="bold" />
                {state === "pending" ? "Если обновить материалы" : state === "rejected" ? "Что учесть" : "Публикация"}
              </div>
              <p className="mt-2 text-[11.5px] font-semibold leading-relaxed text-ink-soft">
                {state === "pending"
                  ? "Изменение материалов приостановит текущее рассмотрение — модератор начнёт проверку заново."
                  : state === "rejected"
                    ? "Причина отказа сохранена и доступна отправителю. Учтите её при подготовке следующих материалов."
                    : "Трек доступен слушателям в каталоге. Статус и доступность изменяются согласованно."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

export function ArtistApplicationPendingScreen() {
  return <ApplicationDetail state="pending" />
}

export function ArtistApplicationPublishedScreen() {
  return <ApplicationDetail state="published" />
}

export function ArtistApplicationRejectedScreen() {
  return <ApplicationDetail state="rejected" />
}
