# GlassTimePicker

> Bir formdaki saat. Parça parça yaz ya da alanın ucundaki saate bas; alanın içinden, elindeki saatte ya da sıradakinde açık bir liste şişerek çıkar.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a time: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the clock: the
// list swells out of the field, open at the next half hour that is still to come.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[29rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-52 max-w-full">
        <GlassField name="pickup">
          <GlassFieldLabel>Pick-up</GlassFieldLabel>
          <GlassTimePicker size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Şunun için**

- Sunduğun saatlerden biri: teslim alma, ziyaret, yarım saatte bir toplantı.
- Dakikasına ya da saniyesine kadar herhangi bir saat (`variant="columns"`, `withSeconds`).

**Şunun için değil**

- Bir güne ait bir saat: Date Picker'ı `withTime` ile kullan.
- Telefonda yakın, aşağı yukarı bilinen bir saat: Date Reel'i `mode="time"` ile kullan.
- Bir şeyin ne kadar sürdüğü: Number Input kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-picker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (yazılan ve adımlanan parçalar, yapıştırma, denetimler, formun aldığı değer, liste ve odağı, ARIA) UI SDK'nın Time Input, Popover ve Listbox'ından gelir; bu yüzden Time Picker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

<GlassField name="pickup">
  <GlassFieldLabel>Pick-up</GlassFieldLabel>
  <GlassTimePicker required min="09:00" max="18:00" step={15} />
  <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
</GlassField>
```

Değer, alan hangi düzeni gösterirse göstersin, 24 saatlik düzende düz bir metindir: `"14:30"` ya da `withSeconds` ile `"14:30:15"`. Alanın gösterdiği düzen dilinkidir: 12 ya da 24 saat, öğleden önce ve sonra için kendi sözcükleriyle. Listede her `step` dakikada bir saat vardır, ama her saat yazılabilir, 12 saatlik düzende 24 saatlik gibi de: 1430, 02:30 PM olur. Saat yarım yazılmışken değer `null`'dır.

## Örnekler

### Sütunlar

```tsx
'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'Now', value: (now: string) => now },
  { label: 'Noon', value: '12:00' },
]

// `variant="columns"` is for any time, part by part. Press a clock and use the keys: ↑ and ↓ choose as they
// go, ← and → change column, Enter is done. The second field keeps a 24 hour clock, with its seconds.
export default function Demo() {
  return (
    <div className="h-[27rem] w-full max-w-lg">
      <GlassFieldRow>
        <GlassField name="wake">
          <GlassFieldLabel>Wake me at</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={12} defaultValue="06:45" presets={presets} className="w-full" />
        </GlassField>
        <GlassField name="split">
          <GlassFieldLabel>First runner passes</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={24} withSeconds defaultValue="14:07:30" className="w-full" />
          <GlassFieldHint>To five seconds; type any other.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
    </div>
  )
}
```

`variant="columns"` ile saatler, dakikalar ve günün iki yarısı yan yana durur; her basış ya da ok tuşu hemen alana geçer. Sütunlar tam satırlarda durur, seçili olan görünecek biçimde açılır ve dışarı basana, Enter ya da Escape'e kadar açık kalır. `presets` onların ya da listenin üstünde durur; tek basışta hem seçer hem kapatır.

### Çalışma saatleri

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'First', value: '10:00' },
  { label: 'Lunch', value: '12:30' },
  { label: 'Last', value: '17:45' },
]

// Opening hours: the list has every quarter of an hour from `min` to `max`, and a time that is typed outside
// them is refused. Press Book with nothing in it, or after typing 8:00 in the morning.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[30rem] w-72 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Haircut with Amara</GlassFieldLabel>
        <GlassTimePicker required min="10:00" max="17:45" step={15} presets={presets} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>From ten to a quarter to six.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open at ten.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">The last visit is at a quarter to six.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? `Booked for ${booked}` : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

Liste `min`'den `max`'a gider; sütunlarda dışarıda kalanlar kapalıdır. Yazılıp denetimden geçemeyen bir saat, Input'taki gibi alanı sallar; nedenini bir `GlassFieldError` söyler: `valueMissing`, `badInput` (yarım yazılmış), `rangeUnderflow` ve `rangeOverflow`.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Saat, `"14:30"` ya da `withSeconds` ile `"14:30:15"`. `null` yok demektir. |
| `defaultValue` | `string \| null` | `null` | Değeri kendi tuttuğunda başladığı ve formu sıfırlanınca döndüğü saat. |
| `onValueChange` | `(value: string \| null) => void` | — | Tam bir saatle ya da saat yokken `null` ile çağrılır. |
| `variant` | `'list' \| 'columns'` | `'list'` | Ne açıldığı: saatlerin listesi ya da saat ve dakika sütunları. |
| `step` | `number` | `30, 5 in columns` | Bir satırdan ötekine dakika; listede `min`'den sayılır. |
| `min / max` | `string` | — | Aynı gün içinde en erken ve en geç saat. |
| `withSeconds` | `boolean` | `false` | Saniye de: yazılır ve kendi sütununda beşer beşer durur. |
| `hourCycle` | `12 \| 24` | — | 12 ya da 24 saatlik düzen. Varsayılan olarak dilinki. |
| `presets` | `{ label, value }[]` | — | Listenin üstünde, basınca seçen butonlar. `value` bir saattir ya da şu anki saati alıp bir saat döndüren bir fonksiyon. |
| `name` | `string` | — | Form değeri bu adla alır. Varsayılan olarak çevresindeki Field'ın adı. |
| `required / disabled / readOnly / form` | `boolean / string` | — | Yerel bir input'taki gibi. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input'un boyutları: 32, 40 ya da 48 px yükseklik. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Listenin açık olup olmadığı. |
| `locale` | `string` | — | Saat düzeni gösterilen dil. Varsayılan olarak sayfanınki. |
| `chooseLabel` | `string` | `'Choose a time'` | Açılanın ve ardından seçilen saatle birlikte butonunun ekran okuyucudaki adı. |
| `clearLabel` | `ReactNode` | `'Clear'` | Listenin altında, saati kaldıran buton. Saat `required` ise bu buton yoktur. |
| `hourLabel / minuteLabel / secondLabel / periodLabel` | `string` | `'Hour' / 'Minute' / 'Second' / 'AM/PM'` | Sütunların ekran okuyucudaki adları. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi cam olduğu, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tempo` | `'default' \| 'quick'` | — | `quick` 250 ms'de açılır, 200 ms'de kapanır. Varsayılan olarak sayfanınki (`setGlassTempo`). |
| `className` | `string` | — | Genişliği (`w-full`; varsayılan 11rem, `lg` boyutunda ya da saniyeyle 13rem) ve yeri. |
| `…` | `div props` | — | Diğer her yerel prop alanı saran elemana gider: `id`, `title`, `onBlur`, `data-*`… |

## Erişilebilirlik

- Alan, etiketinden ad alan bir gruptur; her parça da biriminden ad alan bir spinbutton: rakamlar onu doldurup sonrakine geçer, yukarı ve aşağı ok adımlar, sol ve sağ ok yanındakine gider. Backspace boşaltır.
- Alt ile aşağı ok listeyi, odak seçilen ya da sıradaki saatte olacak biçimde açar. Orada oklar, Home, End ve yazmak gezdirir, Enter seçer, Escape hiçbir şeyi değiştirmeden kapatır; odak butona döner.
- Her sütun ayrı bir listbox'tır: yukarı ve aşağı ok ilerledikçe seçer, yazılan sayı da seçer (9, 09'dur), sol ve sağ ok sütun değiştirir, Enter bitirir.
- Hareketi azalt açıksa liste hemen oradadır. WebGL2 yoksa alan ve liste düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/time-picker
