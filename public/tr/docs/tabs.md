# GlassTabs

> Seçimi bir cam mercek olarak yolculuk eden bölümlü seçici.

```tsx
'use client'

import { useState, useSyncExternalStore } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'

const distance = { day: 8.4, week: 52.1, month: 214, year: 2480 }

// On a phone under 360px the four large segments are wider than the screen: the small ones fit.
const NARROW = '(max-width: 359px)'
const watchNarrow = (change: () => void) => {
  const query = matchMedia(NARROW)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}

// Click or drag: the selection slides as a lens that bends the labels it passes.
// The figure rolls to its new value: GlassCounter turns each digit on a drum (it ships with the kit).
export default function Demo() {
  const [range, setRange] = useState<keyof typeof distance>('week')
  const narrow = useSyncExternalStore(watchNarrow, () => matchMedia(NARROW).matches, () => false)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          <GlassCounter value={distance[range]} locales="en-US" />
          <span className="ml-1.5 text-2xl font-medium text-neutral-500">km</span>
        </p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">Distance this {range}</p>
      </div>
      <GlassTabs
        aria-label="Range"
        size={narrow ? 'sm' : 'lg'}
        value={range}
        onValueChange={setRange}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
          { value: 'year', label: 'Year' },
        ]}
      />
    </div>
  )
}
```

**Şunun için**

- Yerinde görünüm ya da aralık değiştirmek: Gün / Hafta / Ay, Liste / Izgara.
- İki ile beş arası kısa seçenek.

**Şunun için değil**

- Sayfalar arası gezinme: bağlantı kullan.
- Uzun seçenek listeleri: select kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

> Davranış (tek sekme durağı, ok tuşları, formlar için her seçeneğe gizli bir radio) UI SDK'nın segmented control'ünden gelir; bu yüzden Tabs `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const [view, setView] = useState('week')

<GlassTabs
  aria-label="Range"
  value={view}
  onValueChange={setView}
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]}
/>
```

## Örnekler

### İkonlarla

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { LayoutGridIcon, ListIcon, Rows3Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

// What each layout looks like: how many blocks, in how many columns, how tall.
const layouts = {
  list: { blocks: 4, columns: 'grid-cols-1', block: 'h-6' },
  grid: { blocks: 6, columns: 'grid-cols-3', block: 'h-14' },
  rows: { blocks: 2, columns: 'grid-cols-1', block: 'h-14' },
}

// Icons next to the labels, at a larger size.
export default function Demo() {
  const [layout, setLayout] = useState<keyof typeof layouts>('grid')
  const { blocks, columns, block } = layouts[layout]
  return (
    <div className="flex flex-col items-center gap-8">
      <div aria-hidden className={`grid h-[120px] w-72 content-start gap-2 ${columns}`}>
        {Array.from({ length: blocks }, (_, i) => (
          <span key={i} className={`rounded-lg bg-black/10 dark:bg-white/10 ${block}`} />
        ))}
      </div>
      <GlassTabs
        aria-label="Layout"
        size="lg"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: 'list', label: 'List', icon: <HugeiconsIcon icon={ListIcon} /> },
          { value: 'grid', label: 'Grid', icon: <HugeiconsIcon icon={LayoutGridIcon} /> },
          { value: 'rows', label: 'Rows', icon: <HugeiconsIcon icon={Rows3Icon} /> },
        ]}
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

### Dikey

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CropIcon, Cursor01Icon, Layers01Icon, TextIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

const tools = {
  select: { title: <Say en="Select" tr="Seç" />, hint: <Say en="Move, align and resize layers" tr="Katmanları taşı, hizala, boyutlandır" /> },
  crop: { title: <Say en="Crop" tr="Kırp" />, hint: <Say en="Trim frame to 16:9 or 4:5" tr="Kareyi 16:9 ya da 4:5 olarak kırp" /> },
  text: { title: <Say en="Type" tr="Yazı" />, hint: <Say en="Add heading or caption text" tr="Başlık ya da alt yazı ekle" /> },
  layers: { title: <Say en="Layers" tr="Katmanlar" />, hint: <Say en="Group, mask and reorder" tr="Grupla, maskele, yeniden sırala" /> },
}

// `orientation="vertical"` stacks the options and drags the lens up and down. The labels and the
// card beside them speak the page's language.
export default function Demo() {
  const [tool, setTool] = useState<keyof typeof tools>('select')
  const { title, hint } = tools[tool]
  return (
    <div className="flex max-w-full items-center gap-6 sm:gap-8">
      <GlassTabs
        aria-label="Tools"
        orientation="vertical"
        size="lg"
        value={tool}
        onValueChange={setTool}
        options={[
          { value: 'select', label: tools.select.title, icon: <HugeiconsIcon icon={Cursor01Icon} /> },
          { value: 'crop', label: tools.crop.title, icon: <HugeiconsIcon icon={CropIcon} /> },
          { value: 'text', label: tools.text.title, icon: <HugeiconsIcon icon={TextIcon} /> },
          { value: 'layers', label: tools.layers.title, icon: <HugeiconsIcon icon={Layers01Icon} /> },
        ]}
      />
      <div className="w-44 rounded-2xl bg-black/[0.04] p-4 dark:bg-white/[0.06]">
        <p className="text-sm font-semibold text-neutral-900 dark:text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{hint}</p>
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`orientation="vertical"` bölümleri üst üste dizer ve merceği yukarı aşağı sürüklenecek biçimde döndürür (`ArrowUp` / `ArrowDown` aralarında gezer). `GlassLens` kendi başına `aria-orientation="vertical"` ya da dikey dizilmiş seçenekleri de izler.

Seçim değişince vurgu seçeneğinden ayrılır, geçtiği etiketleri büken berrak bir cama dönüşür ve yine düz bir hap olarak oturur. Basılı tutunca cam bastığın yerde açılır: seçili seçenekte mercek yerinde açılır; başka bir seçenekte cam bastığın noktadan büyürken vurgu solar, bırakınca cam oraya oturur. Sürükleyip bırakarak da seçersin.

## Kendi işaretlemen

Zaten sekmelerin mi var (Radix Tabs, kendi radyo grubun)? Merceği GlassTabs ile birlikte gelen `GlassLens` ile onlara koy:

- Kap `relative isolate` olur ve `<GlassLens value={value} />` ilk çocuğudur.
- Seçenekler `role="radio"` ya da `role="tab"` taşır (Radix Tabs olduğu gibi çalışır)
- Seçili seçenek, `data-glass-highlight` ile işaretli duran vurguyu içerir. Arka plan rengi merceğin rengi, köşeleri merceğin köşeleridir: `rounded-full` hap olarak, `rounded-lg` köşeleri yuvarlatılmış dikdörtgen olarak kayar.
- Mercek hareket ederken vurguyu gizle: `[[data-glass-moving]_&]:opacity-0`.
- Merceğin altındaki etiket, camın biçimine kesilmiş olarak seçili renkte okunur; mercek ondan uzaktayken seçili etikete `[[data-glass-traveling]_&]:…` ile seçili olmayan rengini ver, etiketlere renk geçişi koyma.

Rayın arkasında sayfanın yazısı varsa ray onu örter, etiketler bir ton koyulaşır; böylece seçenekler okunur. Raya kendi `bg-*` sınıfını verirsen bu kapanır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value, label, icon?, aria-label? }[]` | — | Bölümler. |
| `value` | `string \| null` | — | Seçili değer (kontrollü). |
| `onValueChange` | `(value) => void` | — | Yeni değerle çağrılır. |
| `aria-label` | `string` | — | Zorunlu: grubu ekran okuyuculara adlandırır. |
| `name` | `string` | — | Seçili değeri, çevresindeki formla bu adla gönderir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Bölüm yüksekliği 28, 32 ya da 40 px. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; `hybrid` ve `frosted` rayı da cam yapar. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; kendi sınıflarınla renklendirirsen `liquid`. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yan yana ya da üst üste. |
| `highlightClassName` | `string` | `'bg-white dark:bg-neutral-700'` | Duran hapın sınıfları; arka planı merceğin rengidir. |
| `GlassLens value` | `string \| number \| null` | — | Kendi işaretlemen: seçili değer; her değişiklik merceği taşır. |
| `GlassLens orientation` | `'horizontal' \| 'vertical'` | — | Sürükleme ekseni. Verilmezse `aria-orientation` ya da seçeneklerin düzenini izler. |
| `GlassLens options` | `string` | `'[role="radio"], [role="tab"]'` | Seçenekler radyo ya da sekme değilse onların CSS seçicisi. |
| `GlassLens disabled` | `boolean` | `false` | Mercek yok; vurgu doğrudan yer değiştirir. |

## Erişilebilirlik

- Radiogroup kalıbı: tek sekme durağı, ok tuşları seçimi taşır.
- Yalnız ikonlu seçenekler kendi `aria-label`'ını alır.
- Hareketi azalt açıksa hap doğrudan yer değiştirir.

Source: https://liquidglasskit.vercel.app/tr/docs/tabs
