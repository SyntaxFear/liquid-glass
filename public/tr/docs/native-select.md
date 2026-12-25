# GlassNativeSelect

> Tarayıcının kendi seçim kutusu, kitin camıyla. Kapalıyken Select gibi görünür; basınca telefon kendi tekerleğini, masaüstü kendi listesini açar.

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

const cities = [
  { value: 'Europe/Lisbon', label: 'Lisbon', group: 'Europe' },
  { value: 'Europe/Oslo', label: 'Oslo', group: 'Europe' },
  { value: 'Europe/Istanbul', label: 'Istanbul', group: 'Europe' },
  { value: 'Africa/Accra', label: 'Accra', group: 'Africa' },
  { value: 'Africa/Nairobi', label: 'Nairobi', group: 'Africa' },
  { value: 'Asia/Tbilisi', label: 'Tbilisi', group: 'Asia' },
  { value: 'Asia/Dubai', label: 'Dubai', group: 'Asia' },
  { value: 'Asia/Kolkata', label: 'Mumbai', group: 'Asia' },
  { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia' },
  { value: 'America/Mexico_City', label: 'Mexico City', group: 'Americas' },
  { value: 'America/New_York', label: 'New York', group: 'Americas' },
  { value: 'America/Sao_Paulo', label: 'São Paulo', group: 'Americas' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it on a phone and the wheel comes up; on a desktop it is the system's own list, with the cities
// under their continents. Reach it with Tab and type "to": it goes to Tokyo without opening.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [city, setCity] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="city" className="w-64">
        <GlassFieldLabel>Where you work</GlassFieldLabel>
        <GlassNativeSelect size="lg" placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Çoğunlukla telefonda açılan uzun bir liste: ülkeler, saat dilimleri, yıllar.
- Script olmadan ya da sayfa onu yüklemeden çalışması gereken bir form.
- Tek sayfada çok sayıda seçim kutusu: bir tablonun her satırında bir tane (`variant="soft"`).

**Şunun için değil**

- Bakmaya değer, ikonlu, ikinci satırlı ya da aramalı bir liste: Select ya da Combobox kullan.
- İki ila beş kısa seçenek: hepsini gösteren Tabs ya da Radio Group kullan.
- Aynı anda birkaç tane: Multi Select kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/native-select.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Burada bütün işi tarayıcı yapar. UI SDK'nın Field'ı seçim kutusunu yalnızca çevresindeki etikete, ipucuna ve mesaja bağlar; bu yüzden Native Select `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassNativeSelect placeholder="Choose a country" required>
    <option value="ge">Georgia</option>
    <option value="tr">Türkiye</option>
  </GlassNativeSelect>
</GlassField>
```

Seçenekleri `<option>` ve `<optgroup>` elemanları olarak yaz ya da Select'teki gibi `options` ver. Listeyi sistem çizer, bu yüzden bir seçenek yalnızca sözcüklerden oluşur. Kontrol, Input'un boyutlarında Input'un camıdır; böylece ikisi aynı formda tek bir malzeme gibi durur ve bir alan gibi işaretçinin altında kıpırdamaz.

## Örnekler

### Bir formda

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

// Options written as elements, and a form that is sent the same way with no script at all. Press Continue
// at once: the seat is `required`, so its field shakes and says what is missing. Once a seat is chosen
// there is no way back to "Choose a seat"; the meal, which may stay empty, keeps its first line.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-full max-w-lg flex-col gap-5"
      onChange={() => setSent('')}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Seat ${data.get('seat')}, meal ${data.get('meal') || 'none'}`)
      }}
    >
      <GlassFieldRow>
        <GlassField name="seat">
          <GlassFieldLabel>Seat</GlassFieldLabel>
          <GlassNativeSelect required placeholder="Choose a seat" className="w-full">
            <optgroup label="Window">
              <option value="12A">12A</option>
              <option value="14A">14A</option>
              <option value="14F">14F, extra room</option>
            </optgroup>
            <optgroup label="Aisle">
              <option value="12C">12C</option>
              <option value="15D" disabled>
                15D, taken
              </option>
            </optgroup>
          </GlassNativeSelect>
          <GlassFieldError match="valueMissing">Choose a seat.</GlassFieldError>
        </GlassField>
        <GlassField name="meal">
          <GlassFieldLabel>Meal</GlassFieldLabel>
          <GlassNativeSelect placeholder="No meal" className="w-full">
            <option value="vegetarian">Vegetarian</option>
            <option value="halal">Halal</option>
            <option value="gluten-free">Gluten-free</option>
          </GlassNativeSelect>
          <GlassFieldHint>Ordered a day before.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
      <div className="flex min-h-10 items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Continue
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

`placeholder`, boş değerli ayrı bir seçenektir. `required` bir seçim kutusunda listede görünmez ve öylece bırakmak denetimden geçmez (`valueMissing`); değilse seçimi geri almanın yoludur. Sayfa hydrate olmadan yapılan bir seçim korunur ve `onValueChange` onu ilk fırsatta duyar.

### Her satırda bir tane

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const roles = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Can edit' },
  { value: 'viewer', label: 'Can view' },
  { value: 'guest', label: 'Guest' },
]

const team = [
  { name: 'Nino Kapanadze', role: 'owner' },
  { name: 'Kwame Mensah', role: 'editor' },
  { name: 'Yuki Tanaka', role: 'editor' },
  { name: 'Lucía Ortega', role: 'viewer' },
  { name: 'Tomasz Nowak', role: 'guest' },
]

// `variant="soft"` in every row: no glass of its own, so a long table costs nothing. Change a role with
// the keyboard: Tab goes from row to row, and ↑ and ↓ (or a letter) choose. The owner's cannot be changed.
export default function Demo() {
  const [chosen, setChosen] = useState<Record<string, string | null>>({})
  return (
    <GlassTable className="max-w-lg" aria-label="People on this board">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Name</GlassTableHead>
          <GlassTableHead numeric>Role</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {team.map(({ name, role }) => (
          <GlassTableRow key={name}>
            <GlassTableCell>
              <span className="flex items-center gap-2.5 font-medium">
                <GlassAvatar name={name} size="sm" aria-hidden />
                {name}
              </span>
            </GlassTableCell>
            <GlassTableCell numeric>
              <GlassNativeSelect
                variant="soft"
                size="sm"
                aria-label={`Role of ${name}`}
                options={role === 'owner' ? roles : roles.slice(1)}
                value={chosen[name] ?? role}
                onValueChange={(next) => setChosen({ ...chosen, [name]: next })}
                disabled={role === 'owner'}
              />
            </GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/table.json
```

`variant="soft"`, bir tablonun, kartın ya da dialogun içi için sakin bir dolgudur. Camı yoktur; bu yüzden yüz tanesi yüz düz seçim kutusu kadar yük getirir ve en uzun seçeneği kadar geniştir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value, label?, disabled?, group? }[]` | — | Seçenekler, sırasıyla. Aynı `group` değerini taşıyan, yan yana duranlar onun adının altında toplanır. `label` metindir; verilmezse değer görünür. |
| `children` | `ReactNode` | — | `options` yerine `<option>` ve `<optgroup>` elemanları. |
| `value` | `string \| null` | — | Seçili olan (kontrollü). `null`: henüz yok, yani yer tutucu. |
| `defaultValue` | `string \| null` | — | Başta ve form sıfırlanınca seçili olan. Varsayılan olarak yer tutucu, o da yoksa ilk seçenek. |
| `onValueChange` | `(value: string \| null) => void` | — | Yeni değerle, yer tutucu için `null` ile çağrılır; formu sıfırlanınca da. |
| `placeholder` | `string` | — | Hiçbir şey seçili değilken görünür. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input'un boyutları: 32, 40 ya da 48 px yükseklik. Telefonda metin 16 px'tir, yoksa iOS yakınlaştırır. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | Sayfada bir alan ya da başka bir yüzeyin içinde sakin bir dolgu. |
| `shake` | `boolean` | `true` | Denetimden geçemeyince Input gibi sallanır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Bütünün üzerinde: genişliği (varsayılan 18rem) ve köşeleri. |
| `…` | `select props` | — | Diğer her yerel prop seçim kutusuna gider: `name`, `required`, `disabled`, `autoComplete`, `form`… |

## Erişilebilirlik

- Yerel bir `<select>`tir: tuşlar, yazarak seçeneğe gitme, tekerlek ve ekran okuyucunun söyledikleri, ziyaretçinin sistemin geri kalanından bildikleridir.
- Ona bir GlassField etiketiyle ya da `aria-label` ile ad ver: yer tutucu bir ad değildir.
- WebGL2 yoksa ve cam çizilene kadar düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/native-select
