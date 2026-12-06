import {
  ArrowClockwise,
  Calendar,
  CaretLeft,
  Check,
  CheckCircle,
  CreditCard,
  Crown,
  DownloadSimple,
  HourglassMedium,
  Lock,
  Receipt,
  ShieldCheck,
  SpinnerGap,
  Waveform,
  WifiSlash,
  X,
  XCircle,
} from "@phosphor-icons/react"
import { Badge, Button, Cover, Divider, Progress } from "../../components/primitives"
import { MobileScreen } from "../../components/mobile"
import { PRICE, SUBSCRIPTION, cover } from "../../data"

export function SubscriptionScreen() {
  return (
    <MobileScreen nav="plus">
      <div className="h-full overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-canvas-deep">
            <CaretLeft size={19} weight="bold" />
          </span>
          <p className="font-display text-[15px] tracking-tight">Volna Plus</p>
          <span className="flex size-10 items-center justify-center rounded-full bg-sun-soft text-[#7a5a00]">
            <Crown size={19} weight="fill" />
          </span>
        </div>

        <div className="relative mx-6 mt-4 h-[196px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2a1a5e] via-[#4b25c9] to-[#7a4bff] p-5 text-white">
          <div className="absolute -right-10 -top-12 size-40 rounded-full bg-sun/25 blur-2xl" />
          <div className="absolute -bottom-14 -left-6 size-40 rounded-full bg-[#b79bff]/30 blur-2xl" />
          <div className="relative z-10">
            <Badge tone="dark" className="bg-white/12 text-white/75" dot="bg-sun">
              Подписка
            </Badge>
            <h1 className="mt-3 max-w-[220px] font-display text-[22px] leading-tight">
              Музыка без границ
            </h1>
            <p className="mt-2 max-w-[200px] text-[11px] font-semibold leading-snug text-white/70">
              Скачивайте треки и слушайте их офлайн в оплаченный период.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold">{PRICE} / мес</span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold">Офлайн-режим</span>
            </div>
          </div>
          <div className="absolute -bottom-6 right-3 rotate-6">
            <Cover src={cover("cover-abstract")} size={98} rounded="rounded-2xl" className="shadow-soft" />
          </div>
        </div>

        <div className="mt-5 px-6">
          <p className="font-display text-[16px] tracking-tight">Что входит</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              { icon: <DownloadSimple size={18} weight="bold" />, title: "Скачивание", text: "Треки на устройство" },
              { icon: <WifiSlash size={18} weight="bold" />, title: "Офлайн", text: "Без подключения" },
            ].map((benefit) => (
              <div key={benefit.title} className="rounded-2xl border border-line bg-white p-3.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-sun-soft text-[#7a5a00]">
                  {benefit.icon}
                </span>
                <p className="mt-2.5 text-[12px] font-extrabold">{benefit.title}</p>
                <p className="text-[10px] font-semibold text-muted">{benefit.text}</p>
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-2 rounded-2xl border border-line bg-white px-3.5 py-3 text-[10.5px] font-semibold text-ink-soft">
              <Calendar size={15} className="shrink-0 text-violet" />
              Скачивание и офлайн-прослушивание действуют в оплаченный период.
            </div>
          </div>
        </div>

        <div className="mx-6 mt-4 rounded-[22px] border border-line bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Период подписки</p>
              <p className="mt-1 text-[13px] font-extrabold">{SUBSCRIPTION.periodLabel}</p>
            </div>
            <Badge tone="rose" dot="bg-rose">Не активна</Badge>
          </div>
          <Divider className="my-3" />
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-muted">Volna Plus · 1 месяц</span>
            <span className="font-display text-[18px]">{PRICE}</span>
          </div>
          <Button variant="sun" size="lg" className="mt-3 w-full">
            Оформить подписку
          </Button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-muted">
            <Lock size={12} weight="bold" />
            Оплата проходит на внешнем сервисе
          </p>
        </div>
      </div>
    </MobileScreen>
  )
}

function PayField({
  label,
  value,
  placeholder,
  icon,
  className,
}: {
  label: string
  value?: string
  placeholder?: string
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <p className="text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-[#68738a]">{label}</p>
      <div className="mt-1.5 flex h-12 items-center gap-2 rounded-xl border border-[#d5dce8] bg-white px-3.5">
        {icon}
        <span className={value ? "text-[13px] font-bold text-[#1b2436]" : "text-[13px] font-semibold text-[#9aa4b6]"}>
          {value || placeholder}
        </span>
      </div>
    </div>
  )
}

export function PaymentExternalScreen() {
  return (
    <MobileScreen tone="dark" bg="bg-[#eef2f8]">
      <div className="flex h-full flex-col overflow-hidden px-6 text-[#1b2436]">
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#12305a] text-white">
              <span className="text-[13px] font-black tracking-tight">pw</span>
            </span>
            <div>
              <p className="text-[13px] font-black leading-none">paywave</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#7b879b]">Безопасная оплата</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[9px] font-bold text-[#3f7a5c]">
            <Lock size={11} weight="bold" />
            SSL
          </span>
        </div>

        <div className="mt-5 rounded-[20px] bg-white p-4 shadow-[0_10px_30px_-24px_rgba(18,48,90,0.6)]">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-sun text-ink">
              <Waveform size={20} weight="bold" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-extrabold text-[#1b2436]">Volna Plus</p>
              <p className="text-[10.5px] font-semibold text-[#7b879b]">Подписка · 1 месяц</p>
            </div>
            <div className="text-right">
              <p className="font-display text-[18px] text-[#1b2436]">{PRICE}</p>
              <p className="text-[9px] font-bold text-[#9aa4b6]">к оплате</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-[#f4f7fb] px-3 py-2 text-[9.5px] font-bold text-[#7b879b]">
            <span>Заказ {SUBSCRIPTION.order}</span>
            <span>{SUBSCRIPTION.periodLabel}</span>
          </div>
        </div>

        <div className="mt-4 flex-1 rounded-[20px] bg-white p-4 shadow-[0_10px_30px_-24px_rgba(18,48,90,0.6)]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-extrabold text-[#1b2436]">Оплата картой</p>
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-[#e8eef8] px-1.5 py-0.5 text-[8px] font-black italic text-[#1a1f71]">VISA</span>
              <span className="rounded bg-[#e8eef8] px-1.5 py-0.5 text-[8px] font-black text-[#eb001b]">MC</span>
            </div>
          </div>

          <PayField label="Номер карты" value="4242 4242 4242 4242" icon={<CreditCard size={17} className="text-[#7b879b]" />} className="mt-3" />
          <div className="mt-3 flex gap-3">
            <PayField label="Срок" value="12/28" className="flex-1" />
            <PayField label="CVC" value="•••" className="w-[104px]" icon={<Lock size={14} className="text-[#9aa4b6]" />} />
          </div>
          <PayField label="Имя на карте" value="EGOR ANAKHIN" className="mt-3" />
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#f4f7fb] px-3 py-2 text-[9.5px] font-semibold text-[#68738a]">
            <ShieldCheck size={14} weight="fill" className="shrink-0 text-[#3f8a62]" />
            Реквизиты обрабатываются PayWave. Volna не получает данные карты.
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-[#e3e9f2] px-3.5 py-2.5">
            <div>
              <p className="text-[10.5px] font-bold text-[#1b2436]">Сохранить карту</p>
              <p className="text-[9px] font-semibold text-[#9aa4b6]">Для следующих покупок</p>
            </div>
            <span className="relative h-5 w-9 rounded-full bg-[#12305a]">
              <span className="absolute left-[18px] top-0.5 size-4 rounded-full bg-white shadow" />
            </span>
          </div>

          <div className="mt-4 border-t border-[#e9eef6] pt-3">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#9aa4b6]">Другие способы</p>
            <div className="mt-2 flex gap-2">
              {["СБП", "ЮMoney", "PayPal"].map((method) => (
                <span
                  key={method}
                  className="rounded-lg border border-[#e3e9f2] bg-[#f4f7fb] px-2.5 py-1.5 text-[9.5px] font-bold text-[#3f4a5f]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[8.5px] font-semibold text-[#9aa4b6]">
            <ShieldCheck size={11} weight="fill" className="text-[#3f8a62]" />
            PCI DSS · 3-D Secure · данные защищены
          </div>
        </div>

        <div className="py-4">
          <button className="flex h-13 w-full items-center justify-center rounded-xl bg-[#12305a] py-3.5 text-[14px] font-extrabold text-white">
            Оплатить {PRICE}
          </button>
          <p className="mt-2.5 text-center text-[10px] font-semibold text-[#7b879b]">
            Нажимая «Оплатить», вы принимаете условия сервиса PayWave
          </p>
          <p className="mt-2 text-center text-[10.5px] font-bold text-[#3f6bb3]">Отменить и вернуться в Volna</p>
        </div>
      </div>
    </MobileScreen>
  )
}

export function PaymentPendingScreen() {
  return (
    <MobileScreen nav="plus">
      <div className="flex h-full flex-col overflow-hidden px-6">
        <div className="flex items-center justify-between pt-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-canvas-deep">
            <CaretLeft size={19} weight="bold" />
          </span>
          <p className="font-display text-[15px] tracking-tight">Оплата</p>
          <span className="size-10" />
        </div>

        <div className="flex flex-1 flex-col items-center pt-10 text-center">
          <div className="relative flex size-24 items-center justify-center rounded-full bg-violet-soft text-violet">
            <SpinnerGap size={46} weight="bold" className="animate-spin [animation-duration:2.4s]" />
            <span className="absolute inset-0 rounded-full border-2 border-dashed border-violet/25" />
          </div>
          <h1 className="mt-6 font-display text-[23px] tracking-tight">Проверяем оплату</h1>
          <p className="mt-2 max-w-[290px] text-[12.5px] font-medium leading-relaxed text-muted">
            Платёжный сервис ещё не прислал результат. Обычно это занимает до минуты — не закрывайте приложение.
          </p>

          <div className="mt-7 w-full rounded-[22px] border border-line bg-white p-4 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted">Заказ {SUBSCRIPTION.order}</span>
              <Badge tone="sun" dot="bg-sun-deep">Ожидает оплаты</Badge>
            </div>
            <Divider className="my-3" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12.5px] font-extrabold">Volna Plus · 1 месяц</p>
                <p className="mt-0.5 text-[10.5px] font-semibold text-muted">{SUBSCRIPTION.periodLabel}</p>
              </div>
              <p className="font-display text-[19px]">{PRICE}</p>
            </div>
          </div>

          <div className="mt-4 flex w-full items-start gap-2 rounded-xl bg-sun-soft px-3.5 py-2.5 text-left text-[10.5px] font-semibold leading-snug text-[#7a5a00]">
            <HourglassMedium size={16} weight="bold" className="mt-0.5 shrink-0" />
            Закрытие окна оплаты не отменяет заказ. Статус обновится автоматически после подтверждения.
          </div>

          <Button variant="sun" size="lg" className="mt-5 w-full" icon={<ArrowClockwise size={18} weight="bold" />}>
            Обновить статус
          </Button>
          <Button variant="outline" size="lg" className="mt-3 w-full">
            Вернуться на главную
          </Button>
        </div>
      </div>
    </MobileScreen>
  )
}

export function PaymentSuccessScreen() {
  return (
    <MobileScreen nav="plus">
      <div className="relative flex h-full flex-col overflow-hidden px-6">
        <div className="pointer-events-none absolute -right-16 top-20 size-48 rounded-full bg-mint/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 top-56 size-40 rounded-full bg-sun/25 blur-3xl" />

        <div className="relative flex items-center justify-between pt-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-canvas-deep">
            <X size={18} weight="bold" />
          </span>
          <p className="font-display text-[15px] tracking-tight">Подписка</p>
          <span className="size-10" />
        </div>

        <div className="relative flex flex-1 flex-col items-center pt-9 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-mint-soft text-mint">
            <CheckCircle size={58} weight="fill" />
          </span>
          <h1 className="mt-6 font-display text-[25px] tracking-tight">Подписка активна</h1>
          <p className="mt-2 max-w-[280px] text-[12.5px] font-medium leading-relaxed text-muted">
            Volna Plus оформлен. Скачивание и офлайн-прослушивание уже доступны на этом устройстве.
          </p>

          <div className="mt-7 w-full rounded-[22px] border border-line bg-white p-4 text-left">
            <div className="flex items-center justify-between">
              <Badge tone="mint" dot="bg-mint">Оплачено</Badge>
              <span className="text-[10.5px] font-bold text-muted">{SUBSCRIPTION.order}</span>
            </div>
            <p className="mt-3 font-display text-[20px]">Volna Plus</p>
            <div className="mt-2 flex items-center gap-2 text-[12px] font-extrabold">
              <Calendar size={15} className="text-violet" />
              {SUBSCRIPTION.periodLabel}
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-[10px] font-bold text-muted">
                <span>Период действует</span>
                <span>31 день</span>
              </div>
              <Progress value={100} className="mt-1.5" barClassName="bg-mint" />
            </div>
          </div>

          <div className="mt-4 w-full space-y-2">
            {["Скачивание треков", "Офлайн-прослушивание", "Доступ в оплаченный период"].map((benefit) => (
              <div key={benefit} className="flex items-center gap-2.5 text-[11.5px] font-bold text-ink-soft">
                <span className="flex size-5 items-center justify-center rounded-full bg-mint-soft text-mint">
                  <Check size={12} weight="bold" />
                </span>
                {benefit}
              </div>
            ))}
          </div>

          <Button variant="sun" size="lg" className="mt-6 w-full">
            Начать слушать
          </Button>
          <p className="mt-3 text-[10.5px] font-semibold text-muted">Чек об оплате сохранён в заказе</p>
        </div>
      </div>
    </MobileScreen>
  )
}

export function PaymentFailedScreen() {
  return (
    <MobileScreen nav="plus">
      <div className="flex h-full flex-col overflow-hidden px-6">
        <div className="flex items-center justify-between pt-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-canvas-deep">
            <CaretLeft size={19} weight="bold" />
          </span>
          <p className="font-display text-[15px] tracking-tight">Оплата</p>
          <span className="size-10" />
        </div>

        <div className="flex flex-1 flex-col items-center pt-10 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-rose-soft text-rose">
            <XCircle size={58} weight="fill" />
          </span>
          <h1 className="mt-6 font-display text-[24px] tracking-tight">Оплата не прошла</h1>
          <p className="mt-2 max-w-[290px] text-[12.5px] font-medium leading-relaxed text-muted">
            Банк отклонил операцию. Деньги не списаны — попробуйте другую карту или повторите попытку.
          </p>

          <div className="mt-7 w-full rounded-[22px] border border-line bg-white p-4 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted">Заказ {SUBSCRIPTION.order}</span>
              <Badge tone="rose" dot="bg-rose">Не оплачен</Badge>
            </div>
            <Divider className="my-3" />
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-rose-soft text-rose">
                <Receipt size={17} weight="bold" />
              </span>
              <div>
                <p className="text-[11.5px] font-extrabold">Причина отказа</p>
                <p className="text-[10.5px] font-semibold text-muted">Банк отклонил операцию · код 05</p>
              </div>
            </div>
          </div>

          <Button variant="primary" size="lg" className="mt-5 w-full" icon={<CreditCard size={18} weight="bold" />}>
            Попробовать снова
          </Button>
          <Button variant="outline" size="lg" className="mt-3 w-full">
            Выбрать другой способ
          </Button>
          <p className="mt-4 text-[10.5px] font-semibold text-muted">
            Средства не списаны. Подписка не активирована.
          </p>
        </div>
      </div>
    </MobileScreen>
  )
}
