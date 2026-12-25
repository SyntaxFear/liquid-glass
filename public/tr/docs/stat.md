# GlassStat

> Önemli tek bir sayı: ne olduğu, ne kadar olduğu ve ne yöne gittiği. Basamakları yeni değere dönerek gelir, bir ok yukarı mı aşağı mı gittiğini, renk de bunun iyi olup olmadığını söyler.

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
const spans = {
  week: { nights: 214, nightsBy: 0.06, income: 18420, incomeBy: 0.112, off: 9, offBy: 0.5, line: [22, 31, 28, 35, 30, 41, 27] },
  month: { nights: 962, nightsBy: 0.124, income: 80310, incomeBy: 0.087, off: 31, offBy: -0.08, line: [180, 205, 198, 240, 232, 268] },
  year: { nights: 9870, nightsBy: 0.21, income: 812600, incomeBy: 0.264, off: 402, offBy: -0.115, line: [410, 520, 760, 1080, 1240, 980, 1310, 1420] },
}

// Choose another span: every digit rolls to its new value, up for more and down for less. The arrow says
// which way a figure went and the colour whether that is good: fewer cancelled is green.
export default function Demo() {
  const [span, setSpan] = useState<keyof typeof spans>('month')
  const now = spans[span]
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <GlassStatGroup aria-label={`This ${span}`}>
        <GlassStat label="Nights booked" value={now.nights} change={now.nightsBy} note={`from last ${span}`} chart={<GlassSparkline data={now.line} className="h-7 w-14" />} />
        <GlassStat label="Income" value={now.income} format={euros} change={now.incomeBy} note={`from last ${span}`} />
        <GlassStat label="Cancelled" value={now.off} change={now.offBy} goodWhen="down" note={`from last ${span}`} />
      </GlassStatGroup>
      <GlassTabs
        aria-label="Span"
        value={span}
        onValueChange={setSpan}
        options={[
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

- Birinin sayfayı açma nedeni olan birkaç sayı: gelir, rezervasyonlar, hâlâ açık olanlar.
- Önceki hâlinin yanında bir sayı.

**Şunun için değil**

- Bir sayının zaman içinde nasıl gittiğini okumak: Chart kullan. Stat'ın yanındaki Sparkline yalnızca biçimini gösterir.
- Bir tanıtım sayfasında kendini gösteren bir sayı: Number Ticker kullan.
- Karşılaştırılacak çok sayıda sayı: Table kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stat.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Chart ve Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json https://liquidglasskit.vercel.app/r/tabs.json
```

## Kullanım

```tsx
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

<GlassStatGroup aria-label="This month">
  <GlassStat label="Nights booked" value={962} change={0.124} note="from last month" />
  <GlassStat label="Income" value={80310} format={{ style: 'currency', currency: 'EUR' }} />
  <GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" />
  <GlassStat label="Guests" value={612} chart={<GlassSparkline data={weeks} area />} />
</GlassStatGroup>
```

Bir grup onları, pencereye göre değil kendi yerine göre bir ila dört yan yana dizer; ince çizgiler yalnızca aralarındadır: her birine yaklaşık 150 px, uzun bir sayıya daha fazlası. Bir satıra sığmayan sayılar ikişer ya da alt alta durur. `change` bir paydır, %12 için 0.12; başka türlü yazmak için `changeFormat` kullan. UI SDK'nın paketlerini gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`): sayfanın dili onlarla okunur; kurulum komutu ekler.

## Örnekler

### Camın üstünde

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'

import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

// Over a picture the group lies on one pane of glass, and good or bad is a disc behind the arrow. Four
// figures: side by side where there is room, two and two on a phone, and the hairlines go where they are.
export default function Demo() {
  return (
    <div className="relative flex h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3">
      <div aria-hidden className="absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]" />
      <div aria-hidden className="absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]" />
      <div aria-hidden className="absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]" />
      <GlassStatGroup variant="glass" size="sm" aria-label="Yesterday on the trail" className="relative">
        <GlassStat label="Walked" value={18.4} format={{ style: 'unit', unit: 'kilometer' }} change={0.09} />
        <GlassStat icon={<HugeiconsIcon icon={MountainIcon} />} label="Climbed" value={940} format={{ style: 'unit', unit: 'meter' }} change={0.22} />
        <GlassStat icon={<HugeiconsIcon icon={DropletIcon} />} label="Water" value={1.8} format={{ style: 'unit', unit: 'liter' }} change={-0.14} />
        <GlassStat label="Resting pulse" value={58} change={-0.03} goodWhen="down" />
      </GlassStatGroup>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`variant="glass"` bütün grubu, bir resmin üstünde durması için tek bir GlassCard'a koyar. Renkli sözcükler her resmin üstünde okunmaz; bu yüzden orada iyi ve kötü, okun arkasındaki bir disktir.

### Boyutlar ve henüz olmayan

```tsx
'use client'

import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat } from '@/components/liquid-glass/glass-stat'

const minutes = (value: number) => `${Math.floor(value / 60)} min ${value % 60} s`

// One alone, large, with a line of the year beside it. Under it the smaller ones: a figure written by a
// function, one that has not moved, and one there is none of yet.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-9">
      <GlassStat size="lg" label="Guests this year" value={6120} change={0.18} note="from 2025" chart={<GlassSparkline data={[210, 260, 420, 610, 780, 640, 820, 910]} area className="h-14 w-40" />} />
      <div className="flex flex-wrap justify-between gap-6">
        <GlassStat size="sm" label="To first answer" value={258} format={minutes} change={-0.31} goodWhen="down" />
        <GlassStat size="sm" label="Guides" value={24} change={0} note="from May" />
        <GlassStat size="sm" label="Rating" value={null} note="After ten reviews" />
      </div>
    </div>
  )
}
```

Tek başına duran, kendi listesidir. `format` bir fonksiyon olabilir; `null` olan bir `value`, ekran okuyucunun "No data" diye okuduğu bir çizgidir; yuvarlanınca sıfır olan değişim, değişim değildir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Sayının neyin sayısı olduğu. |
| `value` | `number \| null` | — | Sayı; basamakları tambur üzerinde dönerek gelir (GlassCounter). `null`: henüz yok. |
| `format` | `NumberFormatOptions \| (value) => string` | — | Nasıl yazıldığı. |
| `change` | `number \| null` | — | Ne kadar değiştiği: %12 artış için 0.12, %5 düşüş için -0.05. |
| `changeFormat` | `NumberFormatOptions \| (value) => string` | — | Değişimin, okun söylediği işareti olmadan nasıl yazıldığı. Varsayılan olarak en fazla bir ondalıklı yüzde. |
| `goodWhen` | `'up' \| 'down'` | `'up'` | Hangi yönün iyi haber, yani yeşil olduğu. |
| `note` | `ReactNode` | — | Değişimden sonra, neye göre olduğu: "geçen aydan". |
| `icon` | `ReactNode` | — | Etiketin önünde. |
| `chart` | `ReactNode` | — | Sayının yanında, yer yoksa altında: bir GlassSparkline. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sayı 20, 28 ya da 40 px. Bir grupta, grubunki. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `glass`: bir GlassCard üstünde. Bir grupta, grubunki. |
| `locale` | `string` | — | Sayıların dili. Varsayılan olarak sayfanınki. |
| `upLabel / downLabel / sameLabel` | `string` | `'Up' / 'Down' / 'No change'` | Ekran okuyucunun ok için söylediği. |
| `emptyLabel` | `string` | `'No data'` | Sayı yokken söylediği. |
| `GlassStatGroup columns` | `1 \| 2 \| 3 \| 4` | — | Yer varken en fazla kaçının yan yana durduğu. Varsayılan olarak sayılarına göre; mümkünse hiçbiri bir satırda yalnız kalmaz. |
| `GlassStatGroup size / variant` | `'sm' \| 'md' \| 'lg' / 'plain' \| 'glass'` | — | Hepsi için; `glass` tek bir karttır. |
| `className` | `string` | — | Bütünün üzerinde: genişliği, yeri. |

## Erişilebilirlik

- Bir `<dl>`: her etiket, sayısı ve değişimiyle. Gruba, sayıların neyin olduğunu söyleyen bir `aria-label` ver.
- Değişim sözcüklerle okunur, "Up 12.4% from last month", ve asla yalnızca renkle söylenmez.
- Hareketi azalt açıksa yeni sayı hemen oradadır. WebGL2 yoksa kart düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/stat
