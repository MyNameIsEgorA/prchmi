import {
  ArrowClockwise,
  ArrowRight,
  Bell,
  CaretRight,
  Check,
  CheckCircle,
  Clock,
  DotsThree,
  EnvelopeSimple,
  Eye,
  FileAudio,
  FileText,
  FunnelSimple,
  HourglassMedium,
  ImageSquare,
  Info,
  ListChecks,
  MagnifyingGlass,
  ShieldCheck,
  Sparkle,
  WarningCircle,
  X,
  XCircle,
} from "@phosphor-icons/react"
import {
  AudioPlayer,
  BackLink,
  Bullet,
  DesktopShell,
  MiniMeta,
  PageHeader,
  Panel,
  TableHead,
  Toggle,
} from "../components/desktop"
import {
  Badge,
  Button,
  Cover,
  Divider,
  StatusBadge,
} from "../components/primitives"
import {
  DECISIONS,
  MODERATION_QUEUE,
  MODERATOR,
  REVIEW_APPLICATION,
  type ApplicationStatus,
} from "../data"

const WAITING = ["12 мин", "36 мин", "57 мин", "1 ч 30 мин", "2 ч 04 мин"]

export function ModeratorQueueScreen() {
  const selected = MODERATION_QUEUE[0]
  return (
    <DesktopShell role="moderator" active="queue">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="Очередь модерации"
          subtitle="12 заявок ожидают решения. Материалы доступны только отправителю и модератору."
          actions={
            <>
              <Button variant="outline" size="md" icon={<FileText size={16} weight="bold" />}>
                Правила
              </Button>
              <Button variant="violet" size="md" icon={<ListChecks size={16} weight="bold" />}>
                Начать проверку
              </Button>
            </>
          }
        />

        <div className="mt-5 grid grid-cols-[480px_minmax(0,1fr)] gap-5">
          <Panel className="h-[652px]" padded={false}>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[16px] tracking-tight">На модерации</h2>
                <Badge tone="sun" dot="bg-sun-deep">12 заявок</Badge>
              </div>
              <div className="mt-3 flex h-9 items-center gap-2 rounded-full border border-line bg-canvas px-3.5 text-muted">
                <MagnifyingGlass size={15} weight="bold" />
                <span className="text-[11px] font-semibold">Поиск по названию или исполнителю</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[10.5px] font-bold text-white">
                  Все
                </span>
                <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft">
                  <FunnelSimple size={12} />
                  Сначала новые
                </span>
                <span className="ml-auto text-[10px] font-bold text-muted">Ср. проверка 6 мин</span>
              </div>
            </div>

            <div className="px-2">
              {MODERATION_QUEUE.map((application, index) => {
                const isSelected = index === 0
                return (
                  <div
                    key={application.id}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-3 ${
                      isSelected ? "bg-violet-soft/70 ring-1 ring-violet/30" : ""
                    }`}
                  >
                    <Cover src={application.cover} size={48} rounded="rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-extrabold">{application.title}</p>
                      <p className="truncate text-[10.5px] font-semibold text-muted">
                        {application.artist} · {application.id}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-extrabold text-[#8a6400]">{WAITING[index]}</p>
                      <p className="text-[9.5px] font-semibold text-muted">в очереди</p>
                    </div>
                    {isSelected && <span className="size-1.5 shrink-0 rounded-full bg-violet" />}
                  </div>
                )
              })}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-line px-5 py-4 text-[10.5px] font-bold text-muted">
              <span>Показано 5 из 12</span>
              <span className="flex items-center gap-1 text-violet">Вся очередь <CaretRight size={12} weight="bold" /></span>
            </div>
          </Panel>

          <Panel className="h-[652px]" padded={false}>
            <div className="flex items-start justify-between border-b border-line px-6 py-5">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Выбранная заявка</p>
                <h2 className="mt-1 font-display text-[20px] tracking-tight">{selected.title}</h2>
                <p className="mt-1 text-[11px] font-semibold text-muted">{selected.artist} · {selected.id}</p>
              </div>
              <StatusBadge status="pending" />
            </div>

            <div className="p-6">
              <div className="flex items-start gap-5">
                <Cover src={selected.cover} size={140} rounded="rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <AudioPlayer
                    cover={selected.cover}
                    title={selected.title}
                    artist={selected.artist}
                    duration={selected.duration}
                    progress={0.22}
                  />
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <MiniMeta label="Формат" value={selected.format} />
                    <MiniMeta label="Размер" value={selected.size} />
                    <MiniMeta label="Отправлено" value={selected.sent} />
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-canvas px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Название</p>
                  <p className="mt-1 text-[12px] font-extrabold">{selected.title}</p>
                </div>
                <div className="rounded-xl bg-canvas px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Исполнитель</p>
                  <p className="mt-1 text-[12px] font-extrabold">{selected.artist}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-mint-soft px-3.5 py-2.5 text-[10.5px] font-bold text-mint">
                <ShieldCheck size={15} weight="fill" />
                Автопроверка пройдена: аудио доступно, обложка загружена, метаданные заполнены
              </div>

              <Divider className="my-5" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-muted">
                  <Clock size={14} />
                  В очереди {WAITING[0]}
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="md" icon={<Eye size={16} weight="bold" />}>
                    Открыть
                  </Button>
                  <Button variant="dangerSoft" size="md" icon={<X size={16} weight="bold" />}>
                    Отклонить
                  </Button>
                  <Button variant="sun" size="md" icon={<Check size={16} weight="bold" />}>
                    Опубликовать
                  </Button>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </DesktopShell>
  )
}

function ReviewContent() {
  const application = REVIEW_APPLICATION
  return (
    <div className="h-full overflow-hidden p-8">
      <BackLink>Очередь модерации / {application.id}</BackLink>

      <div className="mt-2 flex items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-[27px] tracking-tight">{application.title}</h1>
            <StatusBadge status="pending" />
          </div>
          <p className="mt-1.5 text-[12px] font-semibold text-muted">
            {application.artist} · заявка {application.id} · отправлена {application.sent}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Button variant="outline" size="md">Пропустить</Button>
          <Button variant="soft" size="md" icon={<CaretRight size={15} weight="bold" />}>
            Следующая
          </Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-5">
        <div className="col-span-2 flex flex-col gap-5">
          <Panel title="Материалы заявки" subtitle="Аудио, обложка и метаданные">
            <div className="flex items-start gap-5">
              <Cover src={application.cover} size={188} rounded="rounded-2xl" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[21px] tracking-tight">{application.title}</p>
                <p className="mt-1 text-[12px] font-semibold text-muted">{application.artist}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MiniMeta label="Аудио" value={`${application.format} · ${application.size}`} />
                  <MiniMeta label="Длительность" value={application.duration} />
                  <MiniMeta label="Отправитель" value="Аня Волкова" />
                  <MiniMeta label="В очереди" value="12 мин" />
                </div>
                <div className="mt-4">
                  <AudioPlayer
                    cover={application.cover}
                    title={application.title}
                    artist={application.artist}
                    duration={application.duration}
                    progress={0.18}
                  />
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Проверка по правилам" subtitle="Все пункты пройдены автоматически и вручную">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <FileAudio size={17} weight="bold" />, title: "Аудио", text: "Файл передан и доступен" },
                { icon: <ImageSquare size={17} weight="bold" />, title: "Обложка", text: "Изображение загружено" },
                { icon: <ListChecks size={17} weight="bold" />, title: "Метаданные", text: "Название и исполнитель заполнены" },
                { icon: <ShieldCheck size={17} weight="bold" />, title: "Доступ", text: "Материалы доступны модератору" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-line bg-canvas/50 p-3.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-mint-soft text-mint">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[11.5px] font-extrabold">{item.title}</p>
                    <p className="text-[10px] font-semibold text-muted">{item.text}</p>
                  </div>
                  <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-mint-soft text-mint">
                    <Check size={11} weight="bold" />
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-line-strong bg-white px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Комментарий модератора</p>
              <p className="mt-1 text-[11.5px] font-semibold text-muted/80">Добавьте заметку для истории решений (необязательно)…</p>
            </div>
          </Panel>
        </div>

        <div className="flex flex-col gap-5">
          <Panel title="Решение модератора" subtitle="Публикация откроет трек слушателям">
            <div className="space-y-2.5">
              <Button variant="sun" size="lg" className="w-full" icon={<CheckCircle size={19} weight="fill" />}>
                Опубликовать трек
              </Button>
              <Button variant="dangerSoft" size="lg" className="w-full" icon={<XCircle size={19} weight="fill" />}>
                Отклонить заявку
              </Button>
            </div>
            <p className="mt-3 text-[10px] font-semibold leading-relaxed text-muted">
              Отклонение требует непустой причины. Она сохранится и будет доступна исполнителю.
            </p>
          </Panel>

          <div className="rounded-[22px] border border-line bg-white p-5">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
              <Bell size={14} weight="fill" />
              Уведомление
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-[11.5px] font-bold text-ink-soft">Push исполнителю</p>
              <Toggle on />
            </div>
            <p className="mt-2 text-[10px] font-semibold text-muted">
              Отправитель получит уведомление о решении, если канал разрешён.
            </p>
          </div>

          <Panel title="История заявки" subtitle="Хронология событий">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 rounded-full bg-mint" />
                <div>
                  <p className="text-[11px] font-extrabold">Заявка отправлена</p>
                  <p className="text-[10px] font-semibold text-muted">{application.sent}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 rounded-full bg-sun-deep" />
                <div>
                  <p className="text-[11px] font-extrabold">Материалы получены</p>
                  <p className="text-[10px] font-semibold text-muted">Автопроверка пройдена</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 rounded-full bg-line-strong" />
                <div>
                  <p className="text-[11px] font-extrabold">Решение не принято</p>
                  <p className="text-[10px] font-semibold text-muted">Ожидает проверки</p>
                </div>
              </div>
            </div>
          </Panel>

          <div className="rounded-[22px] bg-sun p-5">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7a5a00]">
              <Info size={14} weight="bold" />
              Напоминание
            </div>
            <p className="mt-2 text-[11.5px] font-bold leading-snug text-[#5e4700]">
              Только одобрение открывает трек слушателям. Отклонение не публикует материал.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReviewModal({ filled }: { filled: boolean }) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-ink/50 p-8">
      <div className="w-[600px] rounded-[26px] border border-line bg-white p-6 shadow-soft">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-[21px] tracking-tight">Отклонить заявку</h2>
            <p className="mt-1 text-[11px] font-semibold text-muted">
              {REVIEW_APPLICATION.title} · {REVIEW_APPLICATION.artist} · {REVIEW_APPLICATION.id}
            </p>
          </div>
          <span className="flex size-9 items-center justify-center rounded-full bg-canvas-deep text-muted">
            <X size={16} weight="bold" />
          </span>
        </div>

        <div className="mt-5">
          <p className="text-[11.5px] font-extrabold">
            Причина отклонения <span className="text-rose">*</span>
          </p>
          <div
            className={`mt-2 min-h-[128px] rounded-xl border p-4 text-[12.5px] ${
              filled ? "border-line-strong bg-white font-semibold text-ink" : "border-rose/60 bg-rose-soft/25 text-muted"
            }`}
          >
            {filled
              ? "Аудиозапись обрывается до окончания трека. Загрузите полную версию и отправьте заявку повторно."
              : "Опишите, что не соответствует правилам: качество аудио, обложка, метаданные…"}
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            {filled ? (
              <span className="text-[10.5px] font-bold text-mint">Причина заполнена · 86/300</span>
            ) : (
              <span className="text-[10.5px] font-bold text-rose">Укажите причину отклонения</span>
            )}
            <span className="text-[10px] font-semibold text-muted">не более 300 символов</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["Проблема с аудио", "Обложка не соответствует", "Некорректные метаданные", "Материал не соответствует правилам"].map(
            (reason, index) => (
              <span
                key={reason}
                className={
                  filled && index === 0
                    ? "rounded-full border border-violet bg-violet-soft px-3 py-1.5 text-[10.5px] font-bold text-violet"
                    : "rounded-full border border-line bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-soft"
                }
              >
                {reason}
              </span>
            ),
          )}
        </div>

        {filled && (
          <div className="mt-4 rounded-xl border border-line bg-canvas px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Проверьте перед подтверждением</p>
            <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-ink-soft">
              Этот текст увидит исполнитель. Заявка получит статус «Отклонён», трек не попадёт в каталог.
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-3">
          <Button variant="ghost" size="md">Отмена</Button>
          {filled ? (
            <Button variant="danger" size="md" icon={<XCircle size={16} weight="fill" />}>
              Подтвердить отклонение
            </Button>
          ) : (
            <Button variant="danger" size="md" disabled>
              Подтвердить отклонение
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export function ModeratorReviewScreen() {
  return (
    <DesktopShell role="moderator" active="queue">
      <ReviewContent />
    </DesktopShell>
  )
}

export function ModeratorRejectScreen() {
  return (
    <DesktopShell role="moderator" active="queue" overlay={<ReviewModal filled={false} />}>
      <ReviewContent />
    </DesktopShell>
  )
}

export function ModeratorRejectConfirmScreen() {
  return (
    <DesktopShell role="moderator" active="queue" overlay={<ReviewModal filled />}>
      <ReviewContent />
    </DesktopShell>
  )
}


function SaveErrorModal() {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-ink/50 p-8">
      <div className="w-[580px] rounded-[26px] border border-line bg-white p-6 shadow-soft">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-rose-soft text-rose">
            <WarningCircle size={26} weight="fill" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[21px] tracking-tight">Решение не сохранено</h2>
            <p className="mt-1 text-[11px] font-semibold text-muted">
              {REVIEW_APPLICATION.title} · {REVIEW_APPLICATION.artist} · {REVIEW_APPLICATION.id}
            </p>
          </div>
          <span className="flex size-9 items-center justify-center rounded-full bg-canvas-deep text-muted">
            <X size={16} weight="bold" />
          </span>
        </div>

        <p className="mt-4 text-[12.5px] font-semibold leading-relaxed text-ink-soft">
          Связь прервалась до подтверждения сохранения. Обновите статус заявки, чтобы проверить, применилось ли решение.
        </p>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose/20 bg-rose-soft px-3.5 py-3 text-[10.5px] font-bold text-rose">
          <WarningCircle size={15} weight="fill" className="mt-0.5 shrink-0" />
          Не повторяйте решение, пока не обновите статус — иначе возможна повторная обработка.
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <Button variant="ghost" size="md">Отмена</Button>
          <Button variant="violet" size="md" icon={<ArrowClockwise size={16} weight="bold" />}>
            Обновить статус заявки
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ModeratorSaveErrorScreen() {
  return (
    <DesktopShell role="moderator" active="queue" overlay={<SaveErrorModal />}>
      <ReviewContent />
    </DesktopShell>
  )
}

function DecisionSuccess({
  status,
  title,
  subtitle,
  children,
}: {
  status: ApplicationStatus
  title: string
  subtitle: string
  children?: React.ReactNode
}) {
  const published = status === "published"
  return (
    <DesktopShell role="moderator" active="queue">
      <div className="flex h-full items-center justify-center p-8">
        <div className="grid w-full max-w-[980px] grid-cols-[1.2fr_1fr] gap-6">
          <div className="rounded-[28px] border border-line bg-white p-8 text-center">
            <span
              className={`mx-auto flex size-20 items-center justify-center rounded-full ${
                published ? "bg-mint-soft text-mint" : "bg-rose-soft text-rose"
              }`}
            >
              {published ? <CheckCircle size={50} weight="fill" /> : <XCircle size={50} weight="fill" />}
            </span>
            <h1 className="mt-5 font-display text-[24px] tracking-tight">{title}</h1>
            <p className="mx-auto mt-2 max-w-[370px] text-[12.5px] font-medium leading-relaxed text-muted">{subtitle}</p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3.5 text-left">
              <Cover src={REVIEW_APPLICATION.cover} size={56} rounded="rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-extrabold">{REVIEW_APPLICATION.title}</p>
                <p className="text-[10.5px] font-semibold text-muted">
                  {REVIEW_APPLICATION.artist} · {REVIEW_APPLICATION.id}
                </p>
              </div>
              <StatusBadge status={status} />
            </div>

            {children}

            <div className="mt-6 flex justify-center gap-3">
              <Button variant="outline" size="md">К очереди</Button>
              <Button variant="violet" size="md" icon={<ArrowRight size={16} weight="bold" />}>
                Следующая заявка
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Panel title="Что изменилось" subtitle="Результат сохранён">
              <div className="space-y-3">
                {[
                  { label: "Статус заявки", value: published ? "Опубликован" : "Отклонён" },
                  { label: "Доступ в каталоге", value: published ? "Открыт слушателям" : "Закрыт" },
                  { label: "Модератор", value: MODERATOR.short },
                  { label: "Время решения", value: "06.12.2026, 12:08" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold text-muted">{item.label}</span>
                    <span className="text-[11px] font-extrabold">{item.value}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <div className="rounded-[22px] border border-line bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-sun-soft text-[#7a5a00]">
                  <Bell size={16} weight="fill" />
                </span>
                <p className="text-[11.5px] font-extrabold">Уведомление отправлено</p>
              </div>
              <p className="mt-2 text-[11px] font-semibold leading-relaxed text-muted">
                {published
                  ? "Исполнитель получил push о публикации трека."
                  : "Исполнитель получил push об отклонении. Причина доступна в кабинете."}
              </p>
            </div>

            <div className={`rounded-[22px] p-5 ${published ? "bg-sun" : "bg-rose-soft"}`}>
              <div className={`flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] ${published ? "text-[#7a5a00]" : "text-rose"}`}>
                {published ? <Sparkle size={14} weight="fill" /> : <Info size={14} weight="bold" />}
                {published ? "Готово" : "Важно"}
              </div>
              <p className={`mt-2 text-[11.5px] font-bold leading-snug ${published ? "text-[#5e4700]" : "text-[#8a2b30]"}`}>
                {published
                  ? "Трек сразу появился в каталоге слушателей и доступен для поиска."
                  : "Причина сохранена и доступна отправителю. Трек не включён в каталог."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

export function ModeratorPublishedScreen() {
  return (
    <DecisionSuccess
      status="published"
      title="Трек опубликован"
      subtitle="Заявка одобрена. Трек сразу стал доступен слушателям в общем каталоге."
    />
  )
}

export function ModeratorRejectedScreen() {
  return (
    <DecisionSuccess
      status="rejected"
      title="Заявка отклонена"
      subtitle="Решение сохранено вместе с причиной. Исполнитель сможет прочитать её в своём кабинете."
    >
      <div className="mt-4 rounded-xl border border-rose/20 bg-rose-soft p-4 text-left">
        <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-rose">Причина отклонения</p>
        <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-[#8a2b30]">
          Аудиозапись обрывается до окончания трека.
        </p>
      </div>
    </DecisionSuccess>
  )
}

export function ModeratorInterruptedScreen() {
  return (
    <DesktopShell role="moderator" active="queue">
      <div className="flex h-full items-center justify-center p-8">
        <div className="w-full max-w-[900px]">
          <div className="flex items-center gap-4 rounded-[24px] border border-sun-deep/30 bg-sun-soft px-6 py-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sun text-ink">
              <WarningCircle size={26} weight="fill" />
            </span>
            <div className="flex-1">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a6400]">Рассмотрение приостановлено</p>
              <h1 className="mt-1 font-display text-[21px] tracking-tight text-[#5e4700]">Исполнитель обновил заявку</h1>
              <p className="mt-1 text-[11.5px] font-semibold text-[#7a5a00]">
                Материалы заявки {REVIEW_APPLICATION.id} изменились во время проверки. Текущее рассмотрение остановлено.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-5">
            <div className="col-span-2 rounded-[24px] border border-line bg-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Обновлённая заявка</p>
                  <h2 className="mt-1 font-display text-[20px] tracking-tight">{REVIEW_APPLICATION.title}</h2>
                  <p className="mt-1 text-[11px] font-semibold text-muted">{REVIEW_APPLICATION.artist} · {REVIEW_APPLICATION.id}</p>
                </div>
                <StatusBadge status="pending" />
              </div>

              <div className="mt-5 flex items-start gap-5">
                <Cover src={REVIEW_APPLICATION.cover} size={148} rounded="rounded-2xl" />
                <div className="flex-1">
                  <div className="rounded-xl border border-sun-deep/30 bg-sun-soft/60 px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a6400]">Что изменилось</p>
                    <p className="mt-1 text-[11.5px] font-semibold text-[#6b5307]">
                      Обновлена обложка · 06.12.2026, 11:58
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <MiniMeta label="Было" value="cover-v1.jpg" />
                    <MiniMeta label="Стало" value="cover-v2.jpg" />
                    <MiniMeta label="Отправитель" value="Аня Волкова" />
                    <MiniMeta label="Новая отправка" value="06.12.2026, 11:58" />
                  </div>
                </div>
              </div>

              <Divider className="my-5" />

              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-muted">
                  <Clock size={14} />
                  Рассмотрение начнётся заново
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" size="md">Открыть заявку</Button>
                  <Button variant="violet" size="md" icon={<ArrowClockwise size={16} weight="bold" />}>
                    Начать рассмотрение заново
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <Panel title="Почему остановлено" subtitle="Правило рассмотрения">
                <div className="space-y-3">
                  <Bullet>Исполнитель может обновить материалы после отправки.</Bullet>
                  <Bullet>Проверка старой версии больше не актуальна.</Bullet>
                  <Bullet>Модератор возвращается к очереди и начинает заново.</Bullet>
                </div>
              </Panel>
              <div className="rounded-[22px] bg-canvas-deep p-5">
                <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  <Info size={14} weight="bold" />
                  Статус заявки
                </div>
                <p className="mt-2 text-[11.5px] font-semibold text-ink-soft">
                  Заявка остаётся «На модерации». Решение по предыдущей версии не сохранено.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DesktopShell>
  )
}

export function ModeratorHistoryScreen() {
  return (
    <DesktopShell role="moderator" active="history">
      <div className="h-full overflow-hidden p-8">
        <PageHeader
          title="История решений"
          subtitle="Все рассмотренные заявки, причины отказов и решения модераторов"
        />

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {["Все", "Опубликованы", "Отклонены"].map((filter, index) => (
              <span
                key={filter}
                className={
                  index === 0
                    ? "rounded-full bg-ink px-4 py-2 text-[11.5px] font-bold text-white"
                    : "rounded-full border border-line bg-white px-4 py-2 text-[11.5px] font-bold text-ink-soft"
                }
              >
                {filter}
              </span>
            ))}
          </div>
          <span className="flex h-9 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-[11px] font-bold text-muted">
            <Clock size={13} />
            За декабрь 2026
          </span>
        </div>

        <Panel className="mt-4" padded={false}>
          <div className="px-6 py-5">
            <TableHead className="px-1">
              <span className="flex-1">Трек / заявка</span>
              <span className="w-[150px]">Решение</span>
              <span className="w-[300px]">Причина</span>
              <span className="w-[150px]">Модератор</span>
              <span className="w-[160px]">Дата</span>
            </TableHead>
            {DECISIONS.map((decision) => (
              <div
                key={decision.id}
                className="grid grid-cols-[minmax(0,1fr)_150px_300px_150px_160px] items-center gap-4 border-b border-line/70 px-1 py-4 last:border-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-extrabold">{decision.title}</p>
                  <p className="truncate text-[10.5px] font-semibold text-muted">{decision.artist} · {decision.id}</p>
                </div>
                <StatusBadge status={decision.status} />
                <p className={`truncate text-[10.5px] font-semibold ${decision.reason ? "text-ink-soft" : "text-muted"}`}>
                  {decision.reason ?? "—"}
                </p>
                <p className="text-[10.5px] font-bold text-ink-soft">{decision.moderator}</p>
                <p className="text-[10.5px] font-bold text-muted">{decision.date}</p>
              </div>
            ))}
            <div className="flex items-center justify-between pt-4 text-[10.5px] font-bold text-muted">
              <span>Показано 5 из 48 решений</span>
              <span className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full border border-line bg-white">1</span>
                <span className="flex size-7 items-center justify-center rounded-full text-muted">2</span>
                <span className="flex size-7 items-center justify-center rounded-full text-muted">3</span>
              </span>
            </div>
          </div>
        </Panel>

        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { icon: <CheckCircle size={16} weight="fill" />, label: "Опубликовано за месяц", value: "41", tone: "text-mint", bg: "bg-mint-soft" },
            { icon: <XCircle size={16} weight="fill" />, label: "Отклонено за месяц", value: "7", tone: "text-rose", bg: "bg-rose-soft" },
            { icon: <HourglassMedium size={16} weight="fill" />, label: "Среднее время проверки", value: "5 мин", tone: "text-violet", bg: "bg-violet-soft" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
              <span className={`flex size-9 items-center justify-center rounded-xl ${stat.bg} ${stat.tone}`}>{stat.icon}</span>
              <div>
                <p className="font-display text-[18px] leading-none">{stat.value}</p>
                <p className="mt-1 text-[10px] font-bold text-muted">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DesktopShell>
  )
}
