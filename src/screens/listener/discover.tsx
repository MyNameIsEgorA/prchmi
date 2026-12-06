import {
  ArrowClockwise,
  ArrowRight,
  CaretLeft,
  Clock,
  CloudSlash,
  DotsThree,
  MagnifyingGlass,
  Play,
  Sparkle,
  WifiSlash,
  X,
} from "@phosphor-icons/react"
import {
  AlbumCard,
  MobileHeader,
  MobileScreen,
  PageDots,
  SearchField,
  SectionTitle,
  TrackRow,
} from "../../components/mobile"
import {
  Avatar,
  Badge,
  Button,
  Cover,
  IconButton,
  Progress,
  Waveform,
} from "../../components/primitives"
import { ARTISTS, LISTENER, NOW_PLAYING, TRACKS, avatar, cover } from "../../data"

export function HomeScreen() {
  return (
    <MobileScreen nav="home" miniPlayer>
      <div className="h-full overflow-hidden">
        <MobileHeader
          eyebrow="Суббота, 6 декабря"
          title="Доброе утро, Егор"
          action={<Avatar src={LISTENER.avatar} size={44} />}
        />
        <div className="mt-4 px-6">
          <SearchField />
        </div>

        <SectionTitle title="Top Album" className="mt-6" onClickLabel="Все" />
        <div className="mt-3 flex gap-3 overflow-hidden px-6">
          <AlbumCard overlay src={cover("cover-yellow")} title="Hip Hop" artist="ABHIFLIX" width={172} height={208} />
          <AlbumCard overlay src={cover("cover-cassette")} title="Neon Nights" artist="MIRA" width={172} height={208} />
        </div>

        <SectionTitle title="Рекомендовано для вас" className="mt-6" onClickLabel="Ещё" />
        <div className="mt-1 px-6">
          {TRACKS.slice(0, 3).map((track, index) => (
            <TrackRow
              key={track.id}
              src={track.cover}
              title={track.title}
              artist={track.artist}
              duration={track.duration}
              downloaded={track.downloaded}
              active={index === 0}
            />
          ))}
        </div>

        <SectionTitle title="Новые релизы" className="mt-3" />
        <div className="mt-3 flex gap-3 overflow-hidden px-6">
          {TRACKS.slice(5, 9).map((track) => (
            <AlbumCard key={track.id} src={track.cover} title={track.title} artist={track.artist} width={120} />
          ))}
        </div>
        <div className="mt-4">
          <PageDots count={3} active={0} />
        </div>
      </div>
    </MobileScreen>
  )
}

export function SearchScreen() {
  return (
    <MobileScreen nav="search" miniPlayer>
      <div className="h-full overflow-hidden">
        <MobileHeader title="Поиск" subtitle="Треки, исполнители и подборки — всё в одном месте" />
        <div className="mt-4 px-6">
          <SearchField />
        </div>

        <SectionTitle title="Популярные запросы" className="mt-6" />
        <div className="mt-3 flex flex-wrap gap-2 px-6">
          {["Hip Hop", "MIRA", "Ночной город", "Jazz", "Lo-fi", "KOSMOS", "Для дороги"].map((tag, index) => (
            <Badge key={tag} tone={index === 0 ? "violet" : "neutral"} className="px-3 py-2 text-[12px]">
              {tag}
            </Badge>
          ))}
        </div>

        <SectionTitle title="Недавние запросы" className="mt-7" action={<span className="text-[11px] font-bold text-muted">Очистить</span>} />
        <div className="mt-2 px-6">
          {["ABHIFLIX", "тихий океан", "Jazz Trio"].map((query) => (
            <div key={query} className="flex h-12 items-center gap-3">
              <Clock size={17} className="text-muted" />
              <span className="flex-1 text-[13px] font-bold">{query}</span>
              <X size={15} className="text-muted" />
            </div>
          ))}
        </div>

        <SectionTitle title="Обзор жанров" className="mt-5" onClickLabel="Все" />
        <div className="mt-3 grid grid-cols-2 gap-3 px-6">
          {[
            { title: "Электроника", tone: "bg-violet text-white", icon: "≈" },
            { title: "Хип-хоп", tone: "bg-sun text-ink", icon: "◉" },
            { title: "Джаз", tone: "bg-[#1e2b3c] text-white", icon: "♫" },
            { title: "Инди", tone: "bg-mint text-white", icon: "✦" },
          ].map((genre) => (
            <div key={genre.title} className={`relative h-[74px] overflow-hidden rounded-2xl p-3.5 ${genre.tone}`}>
              <span className="text-[13px] font-extrabold">{genre.title}</span>
              <span className="absolute -bottom-3 -right-1 text-[42px] font-black opacity-25">{genre.icon}</span>
            </div>
          ))}
        </div>
      </div>
    </MobileScreen>
  )
}

const MIRA_RESULTS = [
  TRACKS[0],
  TRACKS[1],
  {
    ...TRACKS[0],
    id: "mira-midnight",
    title: "Полночь",
    cover: cover("cover-vinyl"),
    duration: "3:14",
    downloaded: false,
  },
  {
    ...TRACKS[0],
    id: "mira-hold-on",
    title: "Не отпускай",
    cover: cover("cover-studio"),
    duration: "3:51",
    downloaded: false,
  },
]

export function SearchResultsScreen() {
  return (
    <MobileScreen nav="search" miniPlayer>
      <div className="h-full overflow-hidden">
        <div className="flex items-center gap-3 px-6 pt-2">
          <IconButton variant="soft">
            <CaretLeft size={19} weight="bold" />
          </IconButton>
          <SearchField value="MIRA" compact className="flex-1" />
        </div>

        <div className="mt-4 flex gap-2 overflow-hidden px-6">
          {["Всё", "Треки", "Исполнители", "Плейлисты"].map((filter, index) => (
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

        <div className="mt-5 flex items-center gap-3 px-6">
          <span className="size-[54px] overflow-hidden rounded-full border-2 border-sun">
            <img src={ARTISTS[0].avatar} alt="" className="size-full object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-[14px] font-extrabold">MIRA</p>
              <Sparkle size={13} weight="fill" className="text-violet" />
            </div>
            <p className="text-[11px] font-semibold text-muted">Исполнитель · 128K слушателей</p>
          </div>
        </div>

        <SectionTitle title="Треки" className="mt-6" action={<span className="text-[11px] font-bold text-muted">4 результата</span>} />
        <div className="mt-1 px-6">
          {MIRA_RESULTS.map((track, index) => (
            <TrackRow
              key={track.id}
              src={track.cover}
              title={track.title}
              artist={track.artist}
              duration={track.duration}
              downloaded={track.downloaded}
              active={index === 0}
            />
          ))}
        </div>

        <SectionTitle title="Рекомендуем" className="mt-5" action={<span className="text-[11px] font-bold text-muted">Не по запросу</span>} />
        <div className="mt-1 px-6">
          {[TRACKS[5], TRACKS[6]].map((track) => (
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
    </MobileScreen>
  )
}

export function SearchEmptyScreen() {
  return (
    <MobileScreen nav="search">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 px-6 pt-2">
          <IconButton variant="soft">
            <CaretLeft size={19} weight="bold" />
          </IconButton>
          <SearchField value="неизвестный трек" compact className="flex-1" />
        </div>

        <div className="flex flex-1 flex-col items-center px-8 pt-16 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-white text-violet shadow-card">
            <MagnifyingGlass size={40} weight="bold" />
          </span>
          <h2 className="mt-7 font-display text-[22px] tracking-tight">Ничего не найдено</h2>
          <p className="mt-2 text-[12.5px] font-medium leading-relaxed text-muted">
            По запросу «неизвестный трек» нет совпадений. Попробуйте изменить название или найти исполнителя.
          </p>
          <Button variant="sun" className="mt-7">
            Изменить запрос
          </Button>

          <div className="mt-10 w-full text-left">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">Возможно, вы искали</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Ночной город", "MIRA", "The Last Beat", "KOSMOS"].map((tag) => (
                <span key={tag} className="rounded-full border border-line bg-white px-3.5 py-2 text-[11px] font-bold text-ink-soft">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MobileScreen>
  )
}

export function RecommendationsNewScreen() {
  return (
    <MobileScreen nav="home" miniPlayer>
      <div className="h-full overflow-hidden">
        <MobileHeader
          eyebrow="Новый слушатель"
          title="Для вас"
          subtitle="Начальная подборка, чтобы познакомиться с Volna"
          action={<Badge tone="sun">Подборка дня</Badge>}
        />

        <div className="relative mx-6 mt-5 h-[184px] overflow-hidden rounded-[28px] bg-sun p-5">
          <div className="relative z-10 max-w-[190px]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7a5a00]">Стартовая волна</p>
            <h2 className="mt-2 font-display text-[20px] leading-tight">Начните с Volna</h2>
            <p className="mt-2 text-[11.5px] font-semibold leading-snug text-[#6b5307]">
              20 треков, с которых удобно начать знакомство с сервисом.
            </p>
            <Button variant="primary" size="sm" className="mt-4" icon={<Play size={14} weight="fill" />}>
              Слушать
            </Button>
          </div>
          <div className="absolute -right-4 top-5 rotate-6">
            <Cover src={cover("cover-abstract")} size={112} rounded="rounded-2xl" className="shadow-soft" />
          </div>
          <div className="absolute -bottom-8 right-16 -rotate-6">
            <Cover src={cover("cover-cassette")} size={92} rounded="rounded-2xl" className="shadow-soft" />
          </div>
          <div className="absolute -bottom-10 right-0 rotate-12">
            <Cover src={cover("cover-neon")} size={76} rounded="rounded-2xl" className="shadow-soft" />
          </div>
        </div>

        <SectionTitle title="С чего начать" className="mt-6" onClickLabel="Все" />
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 px-6">
          {TRACKS.slice(3, 7).map((track) => (
            <AlbumCard key={track.id} src={track.cover} title={track.title} artist={track.artist} width={186} />
          ))}
        </div>

        <SectionTitle title="Выберите настроение" className="mt-5" />
        <div className="mt-3 flex gap-2 overflow-hidden px-6">
          {["Спокойное", "Бодрое", "В дорогу", "Фокус"].map((mood) => (
            <span key={mood} className="shrink-0 rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-ink-soft">
              {mood}
            </span>
          ))}
        </div>
      </div>
    </MobileScreen>
  )
}

export function RecommendationsPersonalScreen() {
  return (
    <MobileScreen nav="home" miniPlayer>
      <div className="h-full overflow-hidden">
        <MobileHeader
          eyebrow="На основе истории"
          title="Для вас"
          subtitle="Обновлено сегодня в 09:41"
          action={<Badge tone="violet">Персонально</Badge>}
        />

        <div className="relative mx-6 mt-5 overflow-hidden rounded-[28px] bg-[#1a1720] p-5 text-white">
          <div className="absolute -right-10 -top-16 size-44 rounded-full bg-violet/50 blur-2xl" />
          <div className="absolute -bottom-16 left-10 size-40 rounded-full bg-sun/30 blur-2xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <Badge tone="dark" className="bg-white/10 text-white/80">Ваш микс дня</Badge>
              <span className="flex size-11 items-center justify-center rounded-full bg-sun text-ink">
                <Play size={17} weight="fill" />
              </span>
            </div>
            <h2 className="mt-3 max-w-[230px] font-display text-[19px] leading-tight">
              MIRA, KOSMOS и ещё 18 исполнителей
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <Waveform
                progress={0.28}
                height={34}
                playedClassName="bg-sun"
                restClassName="bg-white/20"
                className="flex-1"
              />
              <span className="text-[10px] font-bold text-white/50">1 ч 12 мин</span>
            </div>
          </div>
        </div>

        <SectionTitle title="Потому что вы слушали MIRA" className="mt-6" onClickLabel="Ещё" />
        <div className="mt-3 flex gap-3 overflow-hidden px-6">
          {[TRACKS[1], TRACKS[0], TRACKS[5], TRACKS[9]].map((track) => (
            <AlbumCard key={track.id} src={track.cover} title={track.title} artist={track.artist} width={128} />
          ))}
        </div>

        <SectionTitle title="Новинки для вас" className="mt-6" onClickLabel="Все" />
        <div className="mt-1 px-6">
          {[TRACKS[4], TRACKS[7], TRACKS[8]].map((track) => (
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
    </MobileScreen>
  )
}


export function PlaybackErrorScreen() {
  return (
    <MobileScreen nav="search">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-6 pt-2">
          <IconButton variant="soft">
            <CaretLeft size={19} weight="bold" />
          </IconButton>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">Воспроизведение</p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-7 pb-8 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-rose-soft text-rose">
            <WifiSlash size={44} weight="bold" />
          </span>
          <h1 className="mt-6 font-display text-[22px] tracking-tight">Не удалось включить трек</h1>
          <p className="mt-2 text-[12.5px] font-medium leading-relaxed text-muted">
            Нет связи или аудио недоступно. Проверьте подключение к сети и попробуйте снова.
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
          >
            Повторить
          </Button>
          <Button variant="outline" size="lg" className="mt-3 w-full">
            Выбрать другой трек
          </Button>
          <p className="mt-4 text-[10.5px] font-semibold text-muted">
            Воспроизведение начнётся только после успешного подключения к сервису.
          </p>
        </div>
      </div>
    </MobileScreen>
  )
}

export function RecommendationsErrorScreen() {
  return (
    <MobileScreen nav="home">
      <div className="flex h-full flex-col overflow-hidden">
        <MobileHeader
          eyebrow="Рекомендации"
          title="Для вас"
          subtitle="Не удалось получить подборку"
          action={<Badge tone="rose" dot="bg-rose">Ошибка</Badge>}
        />

        <div className="flex flex-1 flex-col items-center justify-center px-7 pb-8 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-violet-soft text-violet">
            <CloudSlash size={44} weight="bold" />
          </span>
          <h2 className="mt-6 font-display text-[22px] tracking-tight">Подборка недоступна</h2>
          <p className="mt-2 text-[12.5px] font-medium leading-relaxed text-muted">
            Сервис не смог собрать рекомендации. Проверьте соединение и обновите экран.
          </p>

          <Button
            variant="sun"
            size="lg"
            className="mt-6 w-full"
            icon={<ArrowClockwise size={18} weight="bold" />}
          >
            Обновить
          </Button>
          <Button variant="outline" size="lg" className="mt-3 w-full">
            Открыть поиск
          </Button>

          <div className="mt-8 w-full rounded-2xl border border-line bg-white p-4 text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">Пока можно начать с поиска</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {["MIRA", "Hip Hop", "Jazz", "Ночной город"].map((tag) => (
                <span key={tag} className="rounded-full bg-canvas px-3 py-1.5 text-[10.5px] font-bold text-ink-soft">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MobileScreen>
  )
}

export function DiscoverMiniPlayerPreview() {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3">
      <Cover src={NOW_PLAYING.cover} size={40} rounded="rounded-xl" />
      <div className="flex-1">
        <p className="text-[12px] font-bold">{NOW_PLAYING.title}</p>
        <Progress value={36} className="mt-1.5" />
      </div>
      <DotsThree size={18} weight="bold" className="text-muted" />
      <ArrowRight size={16} weight="bold" className="text-muted" />
    </div>
  )
}
