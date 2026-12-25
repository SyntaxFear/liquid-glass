# GlassEventCalendar

> Bir güne, bir haftaya, bir aya yayılan ya da liste hâlinde randevular. Birini tut, bir cam parçası olarak sayfadan kalkar, ötekiler de ineceği yerde ona yer açar; yenisi için boş bir saatin üstüne çiz.

```tsx
'use client'

import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const week: GlassEventCalendarEvent[] = [
  { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' },
  { value: 'standup-1', label: 'Stand-up', start: '2026-10-12T09:00', end: '2026-10-12T09:15' },
  { value: 'kickoff', label: 'Kick-off', description: 'Room 2, with the printers', start: '2026-10-12T10:00', end: '2026-10-12T11:30', tone: 'orange' },
  { value: 'kofi', label: 'Call Kofi', start: '2026-10-12T12:00', end: '2026-10-12T13:00' },
  { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
  { value: 'lunch', label: 'Lunch with Priya', description: 'The place by the canal', start: '2026-10-13T12:30', end: '2026-10-13T14:00', tone: 'green' },
  { value: 'review', label: 'Review', start: '2026-10-14T09:00', end: '2026-10-14T11:00' },
  { value: 'tomas', label: 'Interview, Tomás', start: '2026-10-14T09:30', end: '2026-10-14T10:30', tone: 'orange' },
  { value: 'printer', label: 'Proofs', start: '2026-10-14T11:30', end: '2026-10-14T13:00', tone: 'green' },
  { value: 'standup-2', label: 'Stand-up', start: '2026-10-15T09:00', end: '2026-10-15T09:15' },
  { value: 'budget', label: 'Budget', start: '2026-10-15T10:30', end: '2026-10-15T12:00', tone: 'neutral' },
  { value: 'visit', label: 'Site visit', description: 'Bring boots', start: '2026-10-16T10:00', end: '2026-10-16T13:00', tone: 'orange' },
  { value: 'birthday', label: 'Ana turns 30', start: '2026-10-16T21:00', end: '2026-10-17T01:00', tone: 'red' },
  { value: 'market', label: 'Flower market', start: '2026-10-17T09:30', end: '2026-10-17T11:00', tone: 'green' },
]

// Take an event and carry it to another day or hour: it comes off as glass, and the others make room where it
// would land. Pull its lower edge to make it longer. Press an empty hour, or draw over it, for a new one; press
// an event for its details. From the keyboard: Tab into the days, the arrow keys, Space to lift. (The clock is
// held at a Wednesday in October. Leave `now` out for the real one.)
export default function Demo() {
  const [events, setEvents] = useState(week)
  return (
    <GlassEventCalendar
      events={events}
      onEventsChange={setEvents}
      onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
      now="2026-10-14T10:24"
      weekStartsOn={1}
      hourCycle={24}
    />
  )
}
```

**Şunun için**

- Bir saati ve süresi olan şeyler: toplantılar, vardiyalar, oda rezervasyonları, dersler.
- İnsanların bunları elle taşıyıp uzattığı ve neyin çakıştığını hemen gördüğü yerler.
- Yalnızca okunan bir program (tek başına `events`): o zaman hiçbir şey taşınmaz, her etkinlik yine açılır.

**Şunun için değil**

- Bir gün ya da aralık seçmek: Calendar, bir formda Date Picker kullan.
- Saati olmayan işler: Kanban ya da Sortable List kullan.
- Olup bitenler, sırasıyla: Timeline kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/event-calendar.json
```

> Açılan ayrıntılar (yerleri, odak, Escape, ARIA) UI SDK'nın Popover'ından, görünümler onun segmentli kontrolünden, günlerin aritmetiği de tarih fonksiyonlarından gelir; bu yüzden Event Calendar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Saatler, sürükleme ve tuşlar kitin kendisinindir. Kurulum komutu paketleri, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const [events, setEvents] = useState<GlassEventCalendarEvent[]>([
  { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
  { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }, // whole days
])

<GlassEventCalendar
  events={events}
  onEventsChange={setEvents}
  onEventChange={(event) => save(event)}
  onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
/>
```

`start` ve `end` düz metindir, `"2026-10-14T09:00"`: birinin kendi duvarındaki saatten okuduğu. İçlerinde saat dilimi yoktur ve takvim hiçbir şeyi dönüştürmez. Dokuzdaki bir etkinlik bakan herkes için dokuzdadır; saatlerin değiştiği gece de bir saat yine bir saat boyundadır. Sunucun anları UTC olarak tutuyorsa, vermeden önce onları ziyaretçinin dilimine çevir, kaydederken de geri çevir. Saati olmayan bir etkinlik tam günlerdedir ve `end` o günlerin sonuncusudur.

Etkinlikler, bunu duyan biri olduğunda taşınabilir: `onEventsChange` (hepsi) ya da `onEventChange` (yalnızca o) ile. Çeyrek saat adımlarla gider (`step`), saatlerden tam günlere çıkar, oradan geri iner; alt kenarları onları uzatır. Değişen etkinlikleri hemen geri ver, sunucuna sonra gönder; saniyenin onda biri içinde kabul edilmeyen bir değişiklik geri döner. Çakışan etkinlikler yan yana durur, gece yarısından sonra biten biri de ertesi günde sürer.

`onCreate` ile boş bir yer bir etkinlik yapar: bir saatlik için bas, istediğin uzunluk için üstüne çiz ya da parmağını üstünde tut. Yeni etkinliği döndürürsen eklenir ve açılır. Hiçbir şey döndürmezsen o aralık senindir: bir form aç, doldurulunca etkinliği ekle.

## Örnekler

### Bir ay

```tsx
'use client'

import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const season: GlassEventCalendarEvent[] = [
  { value: 'rehearse', label: 'Rehearsals', start: '2026-10-05', end: '2026-10-09', tone: 'blue' },
  { value: 'posters', label: 'Posters', description: 'Kofi, 200 of them', start: '2026-10-07T10:00', end: '2026-10-07T11:00', tone: 'orange' },
  { value: 'lights', label: 'Lights', start: '2026-10-08T14:00', end: '2026-10-08T17:00', tone: 'orange' },
  { value: 'sound', label: 'Sound', start: '2026-10-08T18:00', end: '2026-10-08T19:30', tone: 'orange' },
  { value: 'opening', label: 'Opening night', description: 'Doors at seven', start: '2026-10-10T19:30', end: '2026-10-10T22:00', tone: 'red' },
  { value: 'tour', label: 'On tour, Ghent', start: '2026-10-15', end: '2026-10-20', tone: 'green' },
  { value: 'truck', label: 'Truck', start: '2026-10-15T07:00', end: '2026-10-15T08:00', tone: 'orange' },
  { value: 'load', label: 'Load in', start: '2026-10-15T13:00', end: '2026-10-15T18:00', tone: 'orange' },
  { value: 'press', label: 'Press, Yuki', start: '2026-10-15T18:30', end: '2026-10-15T19:00' },
  { value: 'supper', label: 'Supper', start: '2026-10-15T20:00', end: '2026-10-15T22:00', tone: 'red' },
  { value: 'rest', label: 'Theatre closed', start: '2026-10-22', end: '2026-10-25', tone: 'neutral' },
  { value: 'reading', label: 'First reading', start: '2026-10-27T11:00', end: '2026-10-27T13:00' },
  { value: 'school', label: 'Schools', start: '2026-10-28T09:30', end: '2026-10-28T11:00', tone: 'red' },
]

// The same calendar at `defaultView="month"`. A long event lies over its days, and carries on in the next week.
// Take one to another day: it keeps its hour. Where a day has more than it has room for, "2 more" opens all of
// it. The number of a day opens that day.
export default function Demo() {
  const [events, setEvents] = useState(season)
  return <GlassEventCalendar defaultView="month" events={events} onEventsChange={setEvents} now="2026-10-15T09:24" weekStartsOn={1} hourCycle={24} />
}
```

Ayda bir etkinlik gün gün taşınır ve saatini korur. Günün yeri olduğu kadarı görünür; kalanlar `3 more` ardındadır. 640 px'den dar bir yerde ay, seçilen günün listesi üstünde noktalı Calendar'dır; hafta da yedi günlük bir sıranın altında onun bir günü.

### Kendi ayrıntıların ve biten saatler

```tsx
'use client'

import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'
import { GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const tones = [
  { value: 'blue', color: 'bg-[#0088ff]' },
  { value: 'green', color: 'bg-[#34c759]' },
  { value: 'orange', color: 'bg-[#ff8d28]' },
  { value: 'red', color: 'bg-[#ff383c]' },
] as const

const bookings: GlassEventCalendarEvent[] = [
  { value: 'yoga', label: 'Yoga, Ines', start: '2026-10-14T08:30', end: '2026-10-14T09:30', tone: 'green' },
  { value: 'choir', label: 'Choir', start: '2026-10-14T10:00', end: '2026-10-14T12:00', tone: 'orange' },
  { value: 'chess', label: 'Chess club', start: '2026-10-14T11:00', end: '2026-10-14T12:30' },
  { value: 'boiler', label: 'Boiler check', start: '2026-10-14T13:00', end: '2026-10-14T13:45', tone: 'red', locked: true },
]

// One day of a hall that is let by the hour, from eight to six. Draw over a free hour: the new booking opens
// at once with its name to be written. What opens is `renderEvent`, your own: a name, a colour, a button that
// takes the event away. The boiler check is `locked`: it opens, but it cannot be moved.
export default function Demo() {
  const [events, setEvents] = useState(bookings)
  const change = (value: string, now: Partial<GlassEventCalendarEvent>) => setEvents((all) => all.map((one) => (one.value === value ? { ...one, ...now } : one)))
  return (
    <GlassEventCalendar
      events={events}
      onEventsChange={setEvents}
      onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New booking', ...slot })}
      renderEvent={(event) => (
        <div className="flex flex-col gap-3">
          <input
            aria-label="Name"
            value={event.label}
            onChange={(e) => change(event.value, { label: e.target.value })}
            onFocus={(e) => e.target.select()}
            className="h-10 rounded-full bg-current/5 px-4 text-base font-medium outline-none"
          />
          <div role="group" aria-label="Colour" className="flex gap-1">
            {tones.map(({ value, color }) => (
              <GlassSoftButton
                key={value}
                size="lg"
                iconOnly
                className="opacity-100!"
                variant={(event.tone ?? 'blue') === value ? 'quiet' : 'bare'}
                aria-label={value}
                aria-pressed={(event.tone ?? 'blue') === value}
                onClick={() => change(event.value, { tone: value })}
              >
                <span className={`size-5 rounded-full ${color}`} />
              </GlassSoftButton>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <GlassPopoverClose onClick={() => setEvents((all) => all.filter((one) => one.value !== event.value))}>Remove</GlassPopoverClose>
            <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
          </div>
        </div>
      )}
      view="day"
      views={['day']}
      from="08:00"
      to="18:00"
      now="2026-10-14T09:40"
      weekStartsOn={1}
      className="h-[34rem] max-w-xl"
    />
  )
}
```

Bu örnek ayrıca şunları kullanır: Popover.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popover.json
```

`renderEvent` bir etkinliğin açtığı şeydir: Popover'ın camı üstünde herhangi bir şey; bu yüzden içinde yumuşak dolgular olur, cam buton olmaz. Bir `GlassPopoverClose` onu kapatır. `from` ve `to` görünen saatlerdir; onların dışındaki bir etkinlik günü uzatır, böylece hiçbiri gözden kaçmaz. `views={['day']}` görünüm seçimini kaldırır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `events` | `GlassEventCalendarEvent[]` | — | Etkinlikler, herhangi bir sırada, onları sen tutuyorsan. Değişiklikleri duyan bir fonksiyon yoksa yalnızca okunurlar. |
| `defaultEvents` | `GlassEventCalendarEvent[]` | — | Takvim kendi tuttuğunda baştaki etkinlikler. |
| `onEventsChange` | `(events) => void` | — | Biri taşınınca, uzatılınca ya da yapılınca bütün etkinliklerle çağrılır. |
| `onEventChange` | `(event, was) => void` | — | Taşınan ya da uzatılan etkinlikle, şimdiki ve önceki hâliyle çağrılır: sunucun için. |
| `onCreate` | `({ start, end }) => event \| void` | — | Boş bir yerin etkinlik yapmasını sağlar. Eklenip açılması için etkinliği döndür. |
| `renderEvent` | `(event) => ReactNode` | — | Bir etkinliğin açtığı şey. Varsayılan olarak adı, zamanı ve `description`'ı. |
| `event value` | `string` | — | Bütün etkinlikler arasında kendine ait değeri. |
| `event label` | `string` | — | Adı. |
| `event start` | `string` | — | `"2026-10-14T09:00"` ya da tam günler için `"2026-10-14"`. |
| `event end` | `string` | — | Bir saat ya da tam günlerinin sonuncusu. Varsayılan olarak bir saat sonrası ya da aynı gün. `24:00` gece yarısıdır. |
| `event tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'blue'` | Rengi. |
| `event description` | `ReactNode` | — | Ayrıntılarında ikinci bir satır: bir yer, kimin geleceği. |
| `event locked` | `boolean` | `false` | Açılır ama taşınamaz, uzatılamaz. |
| `view / defaultView / onViewChange` | `'day' \| 'week' \| 'month' \| 'agenda'` | `'week'` | Ne kadarının göründüğü. |
| `views` | `GlassEventCalendarView[]` | `all` | Aralarından seçilecek görünümler, sırasıyla. Tek görünümde seçim olmaz. |
| `date / defaultDate / onDateChange` | `string` | — | Görünen gün ya da görünen haftanın veya ayın bir günü, `"2026-10-14"`. Varsayılan olarak bugün. |
| `from / to` | `string` | `'00:00' / '24:00'` | Günün ilk ve son saati. Onların dışındaki bir etkinlik günü uzatır. |
| `step` | `number` | `15` | Taşınan, uzatılan ve çizilen için bir adımdan ötekine dakika. |
| `weekStartsOn` | `number` | — | Haftanın ilk günü, pazar için 0. Varsayılan olarak dilinki. |
| `hourCycle` | `12 \| 24` | — | 12 ya da 24 saatlik düzen. Varsayılan olarak dilinki. |
| `locale` | `string` | — | Günlerin ve saatin dili. Varsayılan olarak sayfanınki. |
| `now` | `string` | — | Saatin kaç olduğu, `"2026-10-14T10:24"`: kırmızı çizginin yeri ve bugünün hangisi olduğu. Varsayılan olarak ziyaretçinin kendi saati, dakika dakika. |
| `readOnly` | `boolean` | `false` | Hiçbir şey taşınamaz ya da yapılamaz. Etkinlikler yine açılır. |
| `labels` | `Partial<GlassEventCalendarLabels>` | — | Takvimin kendi sözcükleri, senin dilinde: `today`, `previous`, `next`, `view`, `day`, `week`, `month`, `agenda`, `allDay`, `newEvent`, `more`, `empty` ve bir taşımadan ekran okuyucunun duydukları (`help`, `lifted`, `moved`, `dropped`, `cancelled`). |
| `className` | `string` | — | Bütünün üstünde: yüksekliği (varsayılan `h-[38rem]`; bir sütunda `flex-1` ile kalan yer), genişliği ve bir saatin boyu (`[--hour:4rem]`; 3.25rem). |
| `…` | `HTMLAttributes` | — | Bir `div`'in prop'ları. |

## Erişilebilirlik

- Günler, Tab tuşunun tek durağı olan bir ızgaradır. Yukarı ve aşağı oklar bir günün içinde, etkinliklerinden boş yarım saatlerine gider; sol ve sağ oklar başka bir günde aynı saate, oradan da öteki haftaya geçer. Home ve End haftanın uçlarına, bir günde ya da listede ilkine ve sonuncusuna gider; Page Up ve Page Down, sayfada hiçbir şey olmasa da, bir sayfa geri ve ileri gider.
- Enter bir etkinliği açar ya da boş bir yerde yenisini yapar. Boşluk bir etkinliği kaldırır: sonra ok tuşları onu, Shift ile sonunu taşır; Boşluk bırakır, Escape geri koyar. Elin yapabildiği her şeyin bir tuşu vardır.
- Bir etkinlik adı, günü ve saatiyle okunur; taşımanın her adımı da söylenir. Rengi hiçbir zaman tek işaret değildir.
- Parmak, bir etkinliğin üstünde saniyenin beşte biri kadar durunca onu kaldırır; daha önce hareket ederse kaydırır.
- Hareketi azalt açıksa hiçbir şey yolculuk etmez: bırakılan yerindedir, haftalar yalnızca solar. WebGL2 yoksa günlerin altındaki panel ve tutulan etkinlik düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/event-calendar
