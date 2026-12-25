# GlassDatePicker

> Bir formdaki tarih. Sayfanın dilinin sırasıyla parça parça yaz ya da alanın ucundaki butona bas, takvim alanın içinden şişerek çıksın.

```tsx
'use client'

import { addDays, startOfWeek } from '@ui-sdk/react/date'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const presets = [
  { label: 'Tomorrow', value: (today: string) => addDays(today, 1) },
  { label: 'Next Monday', value: (today: string) => addDays(startOfWeek(today, 1), 7) },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a date: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the calendar: it
// swells out of the field, on a neck that stretches and snaps; choose a day and it goes back in.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[36rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-72 max-w-full">
        <GlassField name="due">
          <GlassFieldLabel>Due</GlassFieldLabel>
          <GlassDatePicker presets={presets} size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Şunun için**

- Bir formdaki her tarih: son gün, randevu, aramaktansa yazması daha hızlı bir doğum günü.
- Bir tarih ve bir saat birlikte (`withTime`).
- Çoğu kişinin aynı birkaç günden seçtiği bir tarih (`presets`: yarın, gelecek pazartesi).

**Şunun için değil**

- Telefonda yakın, aşağı yukarı bilinen bir gün ve saat: Date Reel kullan.
- Bir günden ötekine: Date Range Picker kullan.
- Hep göz önünde duran bir ay: Calendar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-picker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (yazılan ve adımlanan parçalar, yapıştırma, denetimler, formun aldığı değer, açılan yüzey ve odağı, ARIA) UI SDK'nın Date Input ve Date Picker'ından gelir; bu yüzden Date Picker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { addDays } from '@ui-sdk/react/date'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

<GlassField name="due">
  <GlassFieldLabel>Due</GlassFieldLabel>
  <GlassDatePicker required presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
  <GlassFieldError match="valueMissing">Choose a date.</GlassFieldError>
</GlassField>
```

Cache Components açık bir Next.js projesinde onu bir `<Suspense>` içine koy: bugünün hangi gün olduğu ancak sayfa istendiğinde bellidir.

Değer düz bir metindir, `"2026-10-16"` ya da `withTime` ile `"2026-10-16T09:00"`: ziyaretçinin okuduğu gün ve saat, saat dilimi olmadan. Form onu `name` altında alır. Tarih yarım yazılmışken değer `null`'dır.

## Örnekler

### Saatle ve yanlış olanla

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

// With `withTime` a time is typed after the date, and on a row under the calendar, which stays open for it.
// Press Book with nothing in it, or with a date in September: the field shakes and says what is wrong. A
// Sunday cannot be chosen, and one that is typed is refused.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[36rem] w-80 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Visit to the studio</GlassFieldLabel>
        <GlassDatePicker required withTime defaultTime="10:30" today="2026-10-12" min="2026-10-12T09:00" max="2026-12-18T18:00" unavailable={{ weekday: [0] }} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>Monday to Saturday, until December 18.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a day and a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the date and the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open on October 12.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">We close on December 18.</GlassFieldError>
        <GlassFieldError match="customError">We are shut on Sundays.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? 'Booked' : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

Denetimden geçemeyen bir tarih, Input'taki gibi alanı sallar; nedenini bir `GlassFieldError` söyler: `valueMissing`, `badInput` (yarım yazılmış), `rangeUnderflow` ve `rangeOverflow` (`min`'den önce, `max`'tan sonra), `unavailable` içindeki bir gün için de `customError`.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Tarih, `"2026-10-16"` ya da `withTime` ile `"2026-10-16T09:00"`. `null` yok demektir. |
| `defaultValue` | `string \| null` | `null` | Değeri kendi tuttuğunda başladığı ve formu sıfırlanınca döndüğü tarih. |
| `onValueChange` | `(value: string \| null) => void` | — | Tam bir tarihle ya da tarih yokken `null` ile çağrılır. |
| `withTime` | `boolean` | `false` | Tarihten sonra ve takvimin altındaki bir satırda saat de; takvim o zaman açık kalır. |
| `defaultTime` | `string` | `'09:00'` | Takvimden seçilen günün, başkası yazılana kadarki saati. |
| `hourCycle` | `12 \| 24` | — | 12 ya da 24 saatlik düzen. Varsayılan olarak dilinki. |
| `presets` | `{ label, value }[]` | — | Takvimin üstünde, basınca seçen butonlar. `value` bir gündür ya da bugünü alıp bir gün döndüren bir fonksiyon. |
| `min / max` | `string` | — | En erken ve en geç tarih, saatli ya da saatsiz. Takvimden seçilen günün saati bu sınırların içinde kalır. |
| `unavailable` | `DateMatchers` | — | Seçilemeyen günler, Calendar'daki gibi. Yazılırsa kabul edilmez. |
| `name` | `string` | — | Form değeri bu adla alır. Varsayılan olarak çevresindeki Field'ın adı. |
| `required / disabled / readOnly / form` | `boolean / string` | — | Yerel bir input'taki gibi. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input'un boyutları: 32, 40 ya da 48 px yükseklik. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Takvimin açık olup olmadığı. |
| `marks / weekNumbers / weekStartsOn / showOutsideDays` | `as Calendar` | — | İçindeki aylar için Calendar'ınkiler. |
| `locale` | `string` | — | Adların dili ve parçaların sırası. Varsayılan olarak sayfanınki. |
| `today / timeZone` | `string` | — | Bugün ya da onun hangi gün olduğunu söyleyen saat dilimi. Varsayılan olarak ziyaretçininki. |
| `chooseLabel` | `string` | `'Choose a date'` | Takvimin ve ardından seçilen tarihle birlikte butonunun ekran okuyucudaki adı. |
| `todayLabel / clearLabel / timeLabel` | `string` | `'Today' / 'Clear' / 'Time'` | Takvimin altındaki sözcükler. `previousLabel`, `nextLabel` ve `weekLabel` Calendar'ındır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi cam olduğu, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tempo` | `'default' \| 'quick'` | — | `quick` 250 ms'de açılır, 200 ms'de kapanır. Varsayılan olarak sayfanınki (`setGlassTempo`). |
| `className` | `string` | — | Genişliği (`w-full`; varsayılan 18rem) ve yeri. |
| `…` | `div props` | — | Diğer her yerel prop alanı saran elemana gider: `id`, `title`, `onBlur`, `data-*`… |

## Erişilebilirlik

- Alan, etiketinden ad alan bir gruptur; her parça da biriminden ad alan bir spinbutton: rakamlar onu doldurup sonrakine geçer, yukarı ve aşağı ok adımlar, sol ve sağ ok yanındakine gider. Backspace boşaltır. Yıl iki rakam olabilir: 27, 2027'dir.
- Alt ile aşağı ok takvimi, odak seçilen günde ya da bugünde olacak biçimde açar; Escape kapatır ve odak butonuna döner.
- Yazıyla bir tarih, sayfanın dilinde de, bütün hâlinde yapıştırılabilir ("16 Ekim 2026").
- Hareketi azalt açıksa ya da bir tuşla açıldıysa takvim hemen oradadır. WebGL2 yoksa alan ve yüzey düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/date-picker
