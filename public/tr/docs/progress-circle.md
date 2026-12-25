# GlassProgressCircle

> Yuvarlağa bükülmüş Progress: berrak bir cam tüpün içinde dolan bir halka, ortasında dönerek değişen değer. Bir yazı satırında durandan tek başına durana dört boyut; birkaç halka iç içe de durabilir.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Press Upload: how long it takes is not known at first, so a stretch of colour runs round in the tube.
// Then the parts arrive, each as late as it likes: the fill runs on to the top and springs after them,
// and the number rolls. At the end the ring closes, and a check draws itself in the middle.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 620)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassProgressCircle size="lg" celebrate indeterminate={sent === null} value={sent ?? 0} label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
```

**Şunun için**

- Çubuk için yer olmayan yerde ne kadar ilerlediğini söyleyen bir iş: bir liste satırı, bir karo, bir sözcüğün yanı.
- Bir hedef ve ne kadarının tamamlandığı: adımlar, bir bütçe, bir kota.
- Birbirine ait iki ila dört hedef (`rings`).

**Şunun için değil**

- Bir form ya da sayfa boyunca bekleme: Progress kullan. Çubuğu okumak daha kolaydır.
- Ne kadar ilerlediğini söyleyemeyen, kısa süren bir iş: Spinner kullan.
- Birinin ayarladığı bir değer: Knob kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/progress-circle.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> Ekran okuyucunun söyledikleri UI SDK'nın Progress'inden gelir; bu yüzden Progress Circle `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

<GlassProgressCircle size="lg" value={sent} max={total} celebrate label="Uploading" />
<GlassProgressCircle indeterminate aria-label="Preparing" />

// In a line of text or a row of a list:
<GlassProgressCircle size="xs" value={3} max={8} label="3 of 8 photos" />
```

Ray, renkler, tüp ve yay Progress'inkilerdir. Dolgu yuvarlak bir uçla biter; dolmaya yakınken küçük bir boşluk bırakır, böylece %97, %100 gibi görünmez. İşin ne kadar ilerlediği bilinmezken (`indeterminate`) bir renk parçası halkayı döner; bir değer gelince tepeye kadar koşar ve dolgu oradan başlar.

## Örnekler

### Halka içinde halka

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Three goals of one day on the trail, one ring in another under a single pane of glass, with an icon in
// the middle. Drink a glass of water and the innermost ring goes on. The list beside them says which is
// which: colour alone would not.
export default function Demo() {
  const [glasses, setGlasses] = useState(5)
  const goals = [
    { label: 'Steps', value: 14200, max: 18000, color: '#3291FF', text: '14,200 of 18,000' },
    { label: 'Climb', value: 640, max: 900, color: '#34c759', text: '640 of 900 m' },
    { label: 'Water', value: glasses, max: 8, color: '#ff8d28', text: `${glasses} of 8 glasses` },
  ]
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex items-center gap-7">
        <GlassProgressCircle size="lg" aria-label="Today on the trail" rings={goals}>
          <HugeiconsIcon icon={MountainIcon} className="size-5" />
        </GlassProgressCircle>
        <ul className="flex flex-col gap-2.5 text-[13px] leading-5">
          {goals.map(({ label, color, text }) => (
            <li key={label} className="flex items-center gap-2.5">
              {/* They must match the rings' colours */}
              <span className="size-2 rounded-full" style={{ background: color }} />
              <span className="font-medium text-neutral-900 dark:text-white">{label}</span>
              <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <GlassButton icon={<HugeiconsIcon icon={DropletIcon} />} iconPosition="start" onClick={() => setGlasses(glasses === 8 ? 0 : glasses + 1)}>
        {glasses === 8 ? 'Start again' : 'Drink a glass'}
      </GlassButton>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`rings` dıştan içe sıralanır ve tek bir camın, ortası delik bir diskin altında durur. Her birinin ekran okuyucu için bir adı vardır; göz için hangisinin ne olduğunu yanlarına yaz. `children` ortada durur.

### Bir listede ve adım adım

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

const maps = [
  { name: 'Svaneti', size: '148 MB', got: 100 },
  { name: 'Kazbegi', size: '92 MB', got: 71 },
  { name: 'Lagodekhi', size: '64 MB', got: 18 },
  { name: 'Tusheti', size: '120 MB', got: null },
]
const steps = ['Bag', 'Tent', 'Stove', 'Food', 'Map']

// The two small sizes are plain rings, for rows and lines of text; the last map has not begun, so its
// ring runs. Beneath them a ring in five pieces, for work that goes in steps: press Next and one more
// fills, and the last one brings a check.
export default function Demo() {
  const [packed, setPacked] = useState(2)
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <ul className="text-sm text-neutral-900 dark:text-white">
        {maps.map(({ name, size, got }) => (
          <li key={name} className="flex h-12 items-center gap-3 border-b border-current/15 last:border-0">
            <span className="flex-1 font-medium">{name}</span>
            <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{size}</span>
            <GlassProgressCircle size="xs" celebrate value={got ?? 0} indeterminate={got === null} aria-label={`Map of ${name}`} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4">
        <GlassProgressCircle value={packed} max={steps.length} segments={steps.length} celebrate format={(value) => `${value}/${steps.length}`} aria-label="Packed" />
        <p className="flex-1 text-sm">
          <span className="block font-medium text-neutral-900 dark:text-white">{packed === steps.length ? 'All packed' : steps[packed]}</span>
          <span className="text-neutral-600 dark:text-neutral-400">{packed === steps.length ? 'See you at the trailhead' : `${packed} of ${steps.length} packed`}</span>
        </p>
        <GlassButton size="sm" onClick={() => setPacked(packed === steps.length ? 0 : packed + 1)}>
          {packed === steps.length ? 'Unpack' : 'Next'}
        </GlassButton>
      </div>
    </div>
  )
}
```

`xs` ve `sm` camsız, düz SVG'dir; bu yüzden bir listede yüzlercesi olabilir. `segments`, adım adım ilerleyen iş için halkayı parçalara böler. `celebrate` ile dolan halkaya bir onay işareti gelir; baştan dolu olanda işaret hareketsiz, hemen oradadır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number` | `0` | İşin ne kadar ilerlediği, 0 ile `max` arasında. |
| `max` | `number` | `100` | İş bittiğindeki değer. |
| `indeterminate` | `boolean` | `false` | İş sürüyor ama ne kadar ilerlediği bilinmiyor: bir renk parçası halkayı döner. |
| `rings` | `{ label, value, max?, color? }[]` | — | `value` yerine, dıştan içe iç içe en fazla dört halka. Kendiliğinden mavi, yeşil, turuncu ve kırmızıdırlar. |
| `segments` | `number` | `1` | Adım adım ilerleyen iş için halkanın kaç parça olduğu: `xs`'de en fazla on, `md` ve `lg`'de yirmi. Daha fazlasında halka bütündür. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Tüpüyle birlikte 20, 32, 48 ya da 96 px. `md`'den itibaren tüp camdır ve ortada değere yer vardır. |
| `label` | `ReactNode` | — | Adı: `xs` ve `sm`'nin yanında, `md` ve `lg`'nin altında. Yoksa bir `aria-label` ver. |
| `children` | `ReactNode` | — | Ortada değerin yerinde duran şey: bir ikon, bir sözcük. |
| `showValue` | `boolean` | `true` | Ortadaki değer; basamakları tambur üzerinde dönerek gelir (GlassCounter). |
| `format` | `NumberFormatOptions \| (value) => string` | — | Değerin hem ortada hem ekran okuyucu için nasıl yazıldığı. Varsayılan olarak yüzde. |
| `locale` | `string` | — | Rakamın dili. Varsayılan olarak sayfanınki. |
| `celebrate` | `boolean` | `false` | Dolunca ortada bir onay işareti çizilir. |
| `color` | `string` | `'#3291FF'` | Dolu kısım: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `tube` | `boolean` | `true` | `md` ve `lg`'deki cam tüp; `false` düz halkayı bırakır. |
| `className` | `string` | — | Bütünün üzerinde: yeri. |

## Erişilebilirlik

- Adını etiketinden alan ve değerini `format`'ın yazdığı gibi söyleyen bir `progressbar`; belirsizken değeri olmadığını söyler. `rings`, her halka için bir tane içeren bir gruptur.
- Halkaları yalnızca renk ayırmaz: yanlarına her birinin ne olduğunu yaz.
- Hareketi azalt açıksa değerini hemen alır, dönen renk parçası altta durur (küçükler yalnızca opaklıkla nefes alır). WebGL2 yoksa her boyutta düz halkadır.

Source: https://liquidglasskit.vercel.app/tr/docs/progress-circle
