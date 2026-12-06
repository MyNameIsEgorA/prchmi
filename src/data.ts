export const cover = (name: string) => `/covers/${name}.jpg`
export const avatar = (name: string) => `/avatars/${name}.jpg`

export type TrackStatus = "pending" | "published" | "rejected"

export type Track = {
  id: string
  title: string
  artist: string
  cover: string
  duration: string
  album: string
  downloads?: number
  downloaded?: boolean
  downloading?: number
}

export const TRACKS: Track[] = [
  {
    id: "night-city",
    title: "Ночной город",
    artist: "MIRA",
    album: "Neon Nights",
    cover: cover("cover-cassette"),
    duration: "3:42",
    downloaded: true,
    downloads: 184200,
  },
  {
    id: "neon-nights",
    title: "Neon Nights",
    artist: "MIRA",
    album: "Neon Nights",
    cover: cover("cover-abstract"),
    duration: "3:20",
    downloaded: true,
    downloads: 962000,
  },
  {
    id: "last-beat",
    title: "The Last Beat",
    artist: "Jazz Trio",
    album: "Vinyl Dreams",
    cover: cover("cover-vinyl2"),
    duration: "3:30",
    downloads: 42100,
  },
  {
    id: "hip-hop",
    title: "Hip Hop",
    artist: "ABHIFLIX",
    album: "Yellow Room",
    cover: cover("cover-yellow"),
    duration: "3:12",
    downloads: 1280000,
  },
  {
    id: "purple-sky",
    title: "Purple Sky",
    artist: "KOSMOS",
    album: "Afterglow",
    cover: cover("cover-concert"),
    duration: "4:05",
    downloading: 64,
    downloads: 30800,
  },
  {
    id: "after-rain",
    title: "После дождя",
    artist: "Lumen",
    album: "Тихие этажи",
    cover: cover("cover-neon"),
    duration: "3:58",
    downloads: 74300,
  },
  {
    id: "silent-ocean",
    title: "Тихий океан",
    artist: "Аня Волкова",
    album: "Берег",
    cover: cover("cover-guitar"),
    duration: "3:44",
    downloaded: true,
    downloads: 51200,
  },
  {
    id: "slowly",
    title: "Медленно",
    artist: "Soul Wave",
    album: "Комната",
    cover: cover("cover-studio"),
    duration: "4:21",
    downloads: 12800,
  },
  {
    id: "lights",
    title: "Огни",
    artist: "KOSMOS",
    album: "Afterglow",
    cover: cover("cover-crowd"),
    duration: "2:58",
    downloads: 234500,
  },
  {
    id: "analog-love",
    title: "Analog Love",
    artist: "ABHIFLIX",
    album: "Yellow Room",
    cover: cover("cover-purple"),
    duration: "3:36",
    downloads: 189000,
  },
  {
    id: "voice",
    title: "Голос",
    artist: "Tim",
    album: "Один",
    cover: cover("cover-mic"),
    duration: "3:09",
    downloads: 6400,
  },
  {
    id: "vinyl-dreams",
    title: "Vinyl Dreams",
    artist: "Jazz Trio",
    album: "Vinyl Dreams",
    cover: cover("cover-vinyl"),
    duration: "5:02",
    downloads: 87300,
  },
]

export const NOW_PLAYING = TRACKS[0]
export const NEXT_TRACK = TRACKS[2]

export const ARTISTS = [
  {
    id: "mira",
    name: "MIRA",
    avatar: avatar("mira"),
    cover: cover("cover-abstract"),
    listeners: "128K",
    tag: "Поп · Электроника",
  },
  {
    id: "abhiflix",
    name: "ABHIFLIX",
    avatar: avatar("artist"),
    cover: cover("cover-yellow"),
    listeners: "84K",
    tag: "Хип-хоп",
  },
  {
    id: "kosmos",
    name: "KOSMOS",
    avatar: avatar("artist"),
    cover: cover("cover-concert"),
    listeners: "61K",
    tag: "Электроника",
  },
]

export type Playlist = {
  id: string
  title: string
  count: number
  duration: string
  covers: string[]
  private?: boolean
}

export const PLAYLISTS: Playlist[] = [
  {
    id: "night-wave",
    title: "Ночная волна",
    count: 12,
    duration: "48 мин",
    covers: [cover("cover-cassette"), cover("cover-abstract"), cover("cover-concert"), cover("cover-neon")],
  },
  {
    id: "focus",
    title: "Фокус",
    count: 8,
    duration: "32 мин",
    covers: [cover("cover-studio"), cover("cover-guitar"), cover("cover-vinyl2"), cover("cover-mic")],
  },
  {
    id: "morning",
    title: "Утро",
    count: 5,
    duration: "18 мин",
    covers: [cover("cover-yellow"), cover("cover-crowd"), cover("cover-purple"), cover("cover-vinyl")],
    private: true,
  },
  {
    id: "road",
    title: "Для дороги",
    count: 16,
    duration: "64 мин",
    covers: [cover("cover-neon"), cover("cover-concert"), cover("cover-yellow"), cover("cover-cassette")],
  },
]

export type ApplicationStatus = TrackStatus

export type Application = {
  id: string
  title: string
  artist: string
  cover: string
  status: ApplicationStatus
  sent: string
  decision?: string
  moderator?: string
  reason?: string
  duration: string
  format: string
  size: string
  updated?: string
}

export const ARTIST_APPLICATIONS: Application[] = [
  {
    id: "A-2048",
    title: "Ночной город",
    artist: "MIRA",
    cover: cover("cover-cassette"),
    status: "pending",
    sent: "06.12.2026, 10:24",
    duration: "3:42",
    format: "WAV",
    size: "41 МБ",
  },
  {
    id: "A-2047",
    title: "Neon Nights",
    artist: "MIRA",
    cover: cover("cover-abstract"),
    status: "published",
    sent: "03.12.2026, 18:10",
    decision: "04.12.2026, 09:15",
    moderator: "А. Соколова",
    duration: "3:20",
    format: "WAV",
    size: "38 МБ",
  },
  {
    id: "A-2046",
    title: "После дождя",
    artist: "MIRA",
    cover: cover("cover-neon"),
    status: "rejected",
    sent: "01.12.2026, 14:02",
    decision: "02.12.2026, 11:40",
    moderator: "А. Соколова",
    reason:
      "Обложка не соответствует требованиям: разрешение ниже 1400 × 1400 px. Загрузите изображение в более высоком качестве и отправьте заявку повторно.",
    duration: "3:58",
    format: "WAV",
    size: "44 МБ",
  },
  {
    id: "A-2045",
    title: "Огни",
    artist: "MIRA",
    cover: cover("cover-crowd"),
    status: "published",
    sent: "27.11.2026, 09:31",
    decision: "28.11.2026, 15:05",
    moderator: "И. Гордеев",
    duration: "2:58",
    format: "MP3",
    size: "9,4 МБ",
  },
  {
    id: "A-2044",
    title: "Analog Love",
    artist: "MIRA",
    cover: cover("cover-purple"),
    status: "published",
    sent: "21.11.2026, 20:14",
    decision: "22.11.2026, 10:20",
    moderator: "А. Соколова",
    duration: "3:36",
    format: "WAV",
    size: "36 МБ",
  },
]

export const MODERATION_QUEUE: Application[] = [
  {
    id: "A-2051",
    title: "Тихий океан",
    artist: "Аня Волкова",
    cover: cover("cover-guitar"),
    status: "pending",
    sent: "06.12.2026, 11:42",
    duration: "3:44",
    format: "WAV",
    size: "42 МБ",
  },
  {
    id: "A-2050",
    title: "Голос",
    artist: "Tim",
    cover: cover("cover-mic"),
    status: "pending",
    sent: "06.12.2026, 11:18",
    duration: "3:09",
    format: "MP3",
    size: "10 МБ",
  },
  {
    id: "A-2049",
    title: "Analog Love",
    artist: "ABHIFLIX",
    cover: cover("cover-purple"),
    status: "pending",
    sent: "06.12.2026, 10:57",
    duration: "3:36",
    format: "WAV",
    size: "36 МБ",
  },
  {
    id: "A-2048",
    title: "Ночной город",
    artist: "MIRA",
    cover: cover("cover-cassette"),
    status: "pending",
    sent: "06.12.2026, 10:24",
    duration: "3:42",
    format: "WAV",
    size: "41 МБ",
  },
  {
    id: "A-2046",
    title: "После дождя",
    artist: "Lumen",
    cover: cover("cover-neon"),
    status: "pending",
    sent: "05.12.2026, 22:31",
    duration: "3:58",
    format: "WAV",
    size: "44 МБ",
  },
]

export const REVIEW_APPLICATION = MODERATION_QUEUE[0]

export type Decision = {
  id: string
  title: string
  artist: string
  status: ApplicationStatus
  moderator: string
  date: string
  reason?: string
}

export const DECISIONS: Decision[] = [
  {
    id: "A-2047",
    title: "Neon Nights",
    artist: "MIRA",
    status: "published",
    moderator: "А. Соколова",
    date: "04.12.2026, 09:15",
  },
  {
    id: "A-2046",
    title: "После дождя",
    artist: "Lumen",
    status: "rejected",
    moderator: "А. Соколова",
    date: "02.12.2026, 11:40",
    reason: "Обложка не соответствует требованиям по разрешению.",
  },
  {
    id: "A-2045",
    title: "Огни",
    artist: "KOSMOS",
    status: "published",
    moderator: "И. Гордеев",
    date: "28.11.2026, 15:05",
  },
  {
    id: "A-2044",
    title: "Analog Love",
    artist: "ABHIFLIX",
    status: "rejected",
    moderator: "И. Гордеев",
    date: "25.11.2026, 12:22",
    reason: "Неполные метаданные: не указано имя исполнителя.",
  },
  {
    id: "A-2043",
    title: "Медленно",
    artist: "Soul Wave",
    status: "published",
    moderator: "А. Соколова",
    date: "23.11.2026, 16:48",
  },
]

export const SUBSCRIPTION = {
  plan: "Volna Plus",
  price: "299 ₽",
  periodLabel: "06.12.2026 — 06.01.2027",
  started: "06.12.2026",
  ends: "06.01.2027",
  status: "active" as "active" | "none" | "expired",
  order: "ORD-2026-1206-014",
}

export const LISTENER = {
  name: "Егор",
  fullName: "Егор Анахин",
  avatar: avatar("mira"),
}

export const ARTIST = {
  name: "MIRA",
  fullName: "Мария Волкова",
  email: "mira@volna.music",
  avatar: avatar("mira"),
}

export const MODERATOR = {
  name: "Алина Соколова",
  short: "А. Соколова",
  avatar: avatar("moderator"),
}

export const PRICE = "299 ₽"

export const statusMeta: Record<
  ApplicationStatus,
  { label: string; tone: "sun" | "mint" | "rose"; dot: string }
> = {
  pending: { label: "На модерации", tone: "sun", dot: "bg-sun-deep" },
  published: { label: "Опубликован", tone: "mint", dot: "bg-mint" },
  rejected: { label: "Отклонён", tone: "rose", dot: "bg-rose" },
}
