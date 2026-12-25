# GlassDateRangePicker

> Bir günden ötekine, tek bir alanda. İki tarihi de yaz ya da yan yana iki ayı aç: ilk güne bas; sonuncuya basılana kadar oradan işaretçiye bir bant esner.

```tsx
'use client'

import { useState } from 'react'

import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the calendar, then the first day, and move: a band stretches from it to the pointer, and the field
// and the count of nights say how far. Press the last day and it is chosen. Or type both dates.
// On a phone there is one month, and it comes up in a sheet.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [stay, setStay] = useState<GlassDateRange | null>(null)
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-[38rem] justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-[22rem] max-w-full">
        <GlassField name="stay">
          <GlassFieldLabel>Your stay</GlassFieldLabel>
          <GlassDateRangePicker value={stay} onValueChange={setStay} nights size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Şunun için**

- Bir konaklama, bir yolculuk, bir izin: ilk ve son gün birbirine aittir, aradaki günler önemlidir.
- Bir raporun dönemi; en çok istenen aralıklar `presets` olarak (son 7 gün, bu ay).

**Şunun için değil**

- Tek bir tarih: Date Picker kullan.
- Birbiriyle ilgisi olmayan iki tarih: iki Date Picker kullan.
- Hep göz önünde duran bir aralık: `mode="range"` ile Calendar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-range-picker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (yazılan parçalar, aralık ve kuralları, formun aldığı değer, açılan yüzey ve odağı, ARIA) UI SDK'nın Date Input ve Date Picker'ından gelir; bu yüzden Date Range Picker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [stay, setStay] = useState<GlassDateRange | null>(null)

<GlassField name="stay">
  <GlassFieldLabel>Your stay</GlassFieldLabel>
  <GlassDateRangePicker value={stay} onValueChange={setStay} minDays={2} nights />
</GlassField>
```

Cache Components açık bir Next.js projesinde onu bir `<Suspense>` içine koy: bugünün hangi gün olduğu ancak sayfa istendiğinde bellidir.

Değer `["2026-10-16", "2026-10-20"]`'dir, iki gün de içindedir, ya da `null`: bir aralık ya tamdır ya değildir; tek tarih yazılıyken henüz yoktur. Seçilirken alan ve gece sayısı nereye vardığını söyler. Yarıda kapatılırsa eski aralık kalır.

## Örnekler

### Bir rapor için

```tsx
'use client'

import { addDays, addMonths, startOfMonth } from '@ui-sdk/react/date'

import { GlassDateRangePicker, type GlassDateRangePreset } from '@/components/liquid-glass/glass-date-range-picker'

const presets: GlassDateRangePreset[] = [
  { label: 'Last 7 days', value: (today) => [addDays(today, -6), today] },
  { label: 'Last 30 days', value: (today) => [addDays(today, -29), today] },
  { label: 'This month', value: (today) => [startOfMonth(today), today] },
  { label: 'Last month', value: (today) => [addMonths(startOfMonth(today), -1), addDays(startOfMonth(today), -1)] },
]

// For a report: the ranges people ask for stand over the months, and nothing after today can be chosen.
// `today` is given here; left out, it is the visitor's own.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-[38rem] items-start justify-center">
      <GlassDateRangePicker aria-label="Period of the report" defaultValue={['2026-10-06', '2026-10-12']} today="2026-10-12" max="2026-10-12" presets={presets} />
    </div>
  )
}
```

Bir hazır seçenek aralığını bugünden hesaplar, yani yarın da doğrudur; bir kuralı (`min`, `max`, `minDays`, `maxDays`, dolu bir gün) bozan kapanır. `max` bugünse, onun ayı gösterilenlerin sonuncusudur.

Form iki günü de alır: `startName` ve `endName` altında ya da `name` altında art arda. 640 px'in altında tek ay vardır; telefonda bir Sheet içinde gelir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `[string, string] \| null` | — | İlk ve son gün, ikisi de aralığın içinde. `null` yok demektir. |
| `defaultValue` | `[string, string] \| null` | `null` | Değeri kendi tuttuğunda başladığı ve formu sıfırlanınca döndüğü aralık. |
| `onValueChange` | `(value: [string, string] \| null) => void` | — | Aralık tamamlanınca, tam olmaktan çıkınca da `null` ile çağrılır. |
| `presets` | `{ label, value }[]` | — | Takvimin üstünde, basınca seçen butonlar. `value` bir aralıktır ya da bugünü alıp bir aralık döndüren bir fonksiyon. |
| `minDays / maxDays` | `number` | — | En az ve en çok gün, iki uç da sayılır: iki gece 3 eder. |
| `min / max` | `string` | — | En erken ve en geç gün. |
| `unavailable` | `DateMatchers` | — | Dolu günler, Calendar'daki gibi. Hiçbir aralık üstlerinden geçmez. |
| `allowUnavailable` | `boolean` | `false` | Bir aralığın böyle günlerin üstünden geçmesine izin verir; uçları yine onlara gelemez. |
| `nights` | `boolean \| (nights: number) => string` | `false` | Takvimin altında geceleri sayar: `4 nights` ya da fonksiyonunun dediği. |
| `months` | `number` | `2` | 640 px'den başlayarak kaç ayın yan yana durduğu. |
| `name` | `string` | — | Form iki günü de bu adla alır. Varsayılan olarak çevresindeki Field'ın adı. |
| `startName / endName` | `string` | — | Bunun yerine ikisine birer ad. |
| `required / disabled / readOnly / form` | `boolean / string` | — | Yerel bir input'taki gibi. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input'un boyutları: 32, 40 ya da 48 px yükseklik. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Takvimin açık olup olmadığı. |
| `startLabel / endLabel` | `string` | `'First day' / 'Last day'` | İki tarihin ekran okuyucudaki adları. |
| `chooseLabel` | `string` | `'Choose the dates'` | Takvimin adı, telefonda sheet'in başlığı ve ardından aralıkla birlikte butonun adı. |
| `clearLabel` | `string` | `'Clear'` | Aralığı kaldıran buton. Takvim sonraki için açık kalır. |
| `className` | `string` | — | Genişliği (`w-full`; varsayılan 20rem) ve yeri. |
| `…` | `as Date Picker` | — | `marks`, `weekNumbers`, `weekStartsOn`, `showOutsideDays`, `locale`, `today`, `timeZone`, `surface`, `tempo`, `previousLabel`, `nextLabel`, `weekLabel` ve bir `div`'in prop'ları. |

## Erişilebilirlik

- Alan, etiketin adını taşıyan bir gruptur ve içinde iki grup daha vardır, First day ve Last day; parçaları Date Picker'daki gibi yazılır ve adımlanır. İlk tarih dolunca yazma kendiliğinden sonuncuda sürer.
- Takvimde Enter aralığı başlatır, ok tuşları onu aylar boyunca esnetir, Enter bitirir. Escape yeni başlamış aralığı bırakır, bir daha basılınca takvimi kapatır.
- Takvimin altındaki aralık değiştikçe okunur. Bir kuralı bozan son gün geçersiz işaretlenir: ilk günden önceyse `rangeUnderflow`, ötekiler için `customError`.
- Hareketi azalt açıksa bant ve uçları hemen yerindedir. WebGL2 yoksa alan ve yüzey düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/date-range-picker
