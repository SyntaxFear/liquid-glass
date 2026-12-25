# GlassCalendar

> Bir cam parçasının üstünde bir ayın günleri. Birini, birkaçını ya da bir günden ötekine bir aralığı seç: seçilen, sonraki güne yolculuk eden mavi bir diskin üstünde durur; aralık ise iki disk arasında esneyen bir banttır.

```tsx
'use client'

import { addDays } from '@ui-sdk/react/date'
import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { useToday } from '@/components/liquid-glass/glass-dates'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a day: the disc travels to it and settles. Go on a month and it slides by the way time goes;
// press the title for the months, and again for the years. Today has a dot. The day it starts on is
// three days from now, which only the browser knows (`useToday`).
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const today = useToday()
  const [day, setDay] = useState<string | null>(null)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCalendar aria-label="Delivery day" value={day ?? (today && addDays(today, 3))} onValueChange={setDay} />
    </div>
  )
}
```

**Şunun için**

- Bir günü nereye düştüğüne bakarak seçmek: hangi hafta, haftanın hangi günü, bir başkasına ne kadar yakın.
- Birkaç gün ya da bir veya daha çok aya yayılan, hep göz önünde bir aralık (`mode`, `months`).
- Hangi günde ne olduğunu, günlerin altındaki noktalarla göstermek (`marks`).

**Şunun için değil**

- Bir formdaki tarih: Date Picker, ikisi için Date Range Picker kullan. Bu takvimi açarlar ve içlerine yazılabilir.
- Yakın, aşağı yukarı bilinen bir gün ve saat: Date Reel kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/calendar.json
```

> Davranış (basmanın ve tuşların yaptıkları, günden güne ve aydan aya geçen odak, aralıklar ve kuralları, seçilemeyen günler ve ARIA) UI SDK'nın Calendar'ından gelir; bu yüzden Calendar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

const [day, setDay] = useState<string | null>('2026-10-16')

<GlassCalendar value={day} onValueChange={setDay} aria-label="Delivery day" />
```

Bir gün düz bir metindir, `"2026-10-16"`; hiçbir zaman bir `Date` değildir: içindeki hiçbir şey sunucuyla tarayıcı arasında ya da saatlerin değiştiği gece bir gün kaymaz. `@ui-sdk/react/date` içindeki `addDays`, `addMonths`, `daysBetween`, `formatDate` ve ötekiler böyle metinler alır ve verir; `glass-dates.ts` de bugünün tarihini (`useToday`) ve haftanın numarasını ekler.

Yılın ayları için başlığa, yıllar için bir daha bas. Hep altı hafta gösterir, böylece aydan aya boyu değişmez. Adlar, haftanın sırası ve ilk günü sayfanın dilindendir.

## Örnekler

### İki aya yayılan bir aralık

```tsx
'use client'

import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

// Press the first day, then the last: a band stretches from the one to the pointer, over the end of a
// week and of a month, and its two ends are discs. Two nights at least (`minDays={3}` counts both ends),
// and never over a night that is taken. On a phone the months stand one under the other.
export default function Demo() {
  const [stay, setStay] = useState<[string, string] | null>(['2027-05-27', '2027-06-02'])
  return <GlassCalendar mode="range" months={2} aria-label="Your stay" value={stay} onValueChange={setStay} minDays={3} unavailable={[{ from: '2027-05-11', to: '2027-05-14' }, '2027-06-19']} />
}
```

Bant, işaretçinin ya da ok tuşlarının her hareketinde aralığın alacağı hâldir; `minDays`, `maxDays` ya da dolu bir gün izin vermediğinde ilk güne geri döner. Escape, yeni başlamış bir aralığı bırakır; ulaşamadığı bir güne basmak yeni bir aralık başlatır.

### Birkaç gün, işaretler ve hafta numaraları

```tsx
import { GlassCalendar, type GlassCalendarMark } from '@/components/liquid-glass/glass-calendar'

const marks: GlassCalendarMark[] = [
  { date: '2026-10-05', label: 'Rent' },
  { date: '2026-10-14', tone: 'blue', label: 'Dentist, 10:30' },
  { date: '2026-10-22', tone: 'green', label: 'Mei lands' },
  { date: '2026-10-22', tone: 'red', label: 'Tax return is due' },
]

// Any number of days (`mode="multiple"`): press one to choose it, and again to let it go. The dots are what
// is on a day (`marks`), and a screen reader hears their words after the date. The numbers before the weeks
// are their ISO numbers, and the days of the weekend cannot be chosen.
export default function Demo() {
  return <GlassCalendar mode="multiple" aria-label="Days at the office" defaultValue={['2026-10-13', '2026-10-15', '2026-10-20']} today="2026-10-12" marks={marks} weekNumbers weekStartsOn={1} unavailable={{ weekday: [0, 6] }} />
}
```

Bir popover'ın, sheet'in ya da kendi panelinin içinde `variant="plain"` camı çıkarır: cam, camın üstüne konmaz. `GlassCalendarMonths` aynı takvimin köksüz hâlidir; UI SDK'nın Calendar'ı ya da Date Picker'ı üstüne kuracağın kendi seçicin için.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `mode` | `'single' \| 'multiple' \| 'range'` | `'single'` | Kaç gün seçildiği: bir, istediğin kadar ya da birinden ötekine. |
| `value` | `string \| string[] \| [string, string] \| null` | — | `mode`'a göre seçilen: bir gün, bir gün listesi ya da ilk ve son gün. |
| `defaultValue` | `as value` | — | Değeri kendi tuttuğunda başladığı seçim. |
| `onValueChange` | `(value, details) => void` | — | Yeni değerle çağrılır; bir aralık iki ucu da seçilince değişir. `details.cancel()` eskisinde kalır. |
| `months` | `number` | `1` | Kaç ayın yan yana durduğu. Telefonda alt alta dururlar. |
| `month / defaultMonth / onMonthChange` | `string` | — | Gösterilen ilk ay, `"2026-10"`. Varsayılan olarak seçilen günün ayı, yoksa bugünün ayı. |
| `min / max` | `string` | — | Seçilebilen ilk ve son gün. Aylar orada durur. |
| `unavailable` | `DateMatchers` | — | Seçilemeyen günler: bir gün, `{ from, to }`, `{ weekday: [0, 6] }`, günü alan bir fonksiyon ya da bunların bir listesi. |
| `minDays / maxDays` | `number` | — | Bir aralığın ne kadar uzun olabileceği, iki uç da sayılır. |
| `marks` | `{ date, tone?, label? }[]` | — | Günlerin altında noktalar, bir güne en çok üç tane. `label` tarihten sonra okunur. |
| `weekNumbers` | `boolean` | `false` | Her haftanın önünde ISO numarası. |
| `locale` | `string` | — | Adların dili ve haftanın sırası. Varsayılan olarak sayfanınki. Kısa gün adları tam sözcük olan dillerde (Arapça, Farsça, Tayca) günler tek harfle yazılır. |
| `weekStartsOn` | `number` | — | Haftanın ilk günü, pazar için 0. Varsayılan olarak dilinki. |
| `showOutsideDays` | `boolean` | `true` | Önceki ve sonraki ayın kenarlarda kalan günleri. |
| `today / timeZone` | `string` | — | Noktalı gün ya da onun hangisi olduğunu söyleyen saat dilimi. Varsayılan olarak ziyaretçininki. |
| `disabled / readOnly` | `boolean` | `false` | Hiçbir şey seçilemez; salt okunurken günler arasında tuşlarla yine gezilir. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | Bir cam parçasının üstünde ya da kendi yüzeyin için altında hiçbir şey olmadan. |
| `previousLabel` | `string` | `'Previous'` | Bir ay, bir yıl ya da on iki yıl geri giden okun ekran okuyucudaki adı. |
| `nextLabel` | `string` | `'Next'` | İleri giden okun ekran okuyucudaki adı. |
| `weekLabel` | `(week: number) => string` | `Week 42` | Bir hafta numarasının ekran okuyucudaki adı. |
| `controller` | `CalendarController` | — | `createCalendarController()` ile: değeri her yerden değiştirir, ayları çevirir ve odağı taşır. |
| `className` | `string` | — | Camın üstünde: yeri ve bir `rounded-*` verirsen köşeleri. |
| `…` | `UI SDK Calendar` | — | `allowUnavailable`, `deselectable`, `pageBy`, `weekdayFormat`, `onFocusedChange`, `onAnchorChange` ve bir `div`'in prop'ları. |
| `header` | `boolean` | `true` | Günlerin üstündeki başlık ve oklar. Onlar olmadan ayları senin bir öğen çevirir. |

## Erişilebilirlik

- Her ay, Tab tuşunun tek durağı olan bir ızgaradır. Ok tuşları bir gün ya da bir hafta, Home ve End haftanın uçlarına, Page Up ve Page Down bir ay, Shift ile bir yıl gider; Enter ya da Boşluk seçer.
- Başlığın ardındaki aylar ve yıllar da aynı tuşlarla gezilen ızgaralardır. Escape günlere döner.
- Bir gün; haftanın günü, ayı ve yılıyla, ardından işaretlerinin dediğiyle okunur; seçilemeyen gün böyle söylenir ve ona yine ulaşılabilir.
- Hareketi azalt açıksa disk doğrudan geçer, aylar yalnızca solar. WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/calendar
