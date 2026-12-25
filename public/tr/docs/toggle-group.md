# GlassToggleGroup

> Birbirine ait toggle'lar, tek bir cam gövdede. İstediğin kadarı, yalnızca biri ya da hiçbiri basılı kalır; yan yana basılı duran ikisi tek bir şekil olur.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

// A note and its two bars. In the first any number stay down: press Bold, then Italic beside it, and
// their fills join into one shape. In the second there is one, or none: press it again to let it go.
export default function Demo() {
  const [style, setStyle] = useState(['bold'])
  const [align, setAlign] = useState<keyof typeof ALIGN | null>('left')
  const has = (name: string) => style.includes(name)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <p
        className={`w-full text-lg leading-7 text-pretty text-neutral-900 dark:text-white ${has('bold') ? 'font-semibold' : ''} ${has('italic') ? 'italic' : ''} ${has('underline') ? 'underline underline-offset-4' : ''} ${align ? ALIGN[align] : 'text-justify'}`}
      >
        Meet at the east gate at half past seven. Amara has the tickets, Joaquín brings the rope, and the bus back leaves at five.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggleGroup multiple size="lg" aria-label="Style" value={style} onValueChange={setStyle}>
          <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} />
          <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} />
          <GlassToggleGroupItem value="underline" aria-label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} />
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Align" value={align} onValueChange={setAlign}>
          <GlassToggleGroupItem value="left" aria-label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToggleGroupItem value="center" aria-label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToggleGroupItem value="right" aria-label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

**Şunun için**

- Birkaçının birlikte olabildiği bir biçim: kalın ve italik, bir haritanın katmanları, haftanın günleri.
- Birkaç seçenekten biri ya da hiçbiri: bir paragrafın hizası.

**Şunun için değil**

- Biri hep görünen görünümler: Tabs kullan.
- Basılı kalmayan eylemler: Button Group kullan.
- Bir formdaki cevap: onunla gönderilen Radio Group ya da Checkbox kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (değer, ok tuşları, tek sekme durağı, ARIA) UI SDK'nın Toggle Group'undan gelir; bu yüzden Toggle Group `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const [style, setStyle] = useState(['bold'])
const [align, setAlign] = useState<string | null>('left')

<GlassToggleGroup multiple aria-label="Style" value={style} onValueChange={setStyle}>
  <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<BoldIcon />} />
  <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<ItalicIcon />} />
</GlassToggleGroup>

<GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>
  <GlassToggleGroupItem value="left" aria-label="Left" icon={<AlignLeftIcon />} />
  <GlassToggleGroupItem value="center" aria-label="Centre" icon={<AlignCenterIcon />} />
</GlassToggleGroup>
```

`multiple` ile değer, öğelerin durduğu sırayla bir dizidir; onsuz tek bir öğenin değeridir ya da ona yeniden basılınca `null` (`deselectable={false}` birini basılı tutar). Gövde Button Group'unkidir: bir öğenin üstüne gel, hepsi birden şişer. Basılı öğenin camda bir dolgusu vardır ve Toggle'daki gibi basış noktasından yayılır. Yan yana ikisi, birbirine bakan köşelerini kaybeder; sırada da, dikey dizilişte de.

## Örnekler

### Dikey diziliş, sözcükler, boyutlar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { BicycleIcon, Building03Icon, Layers01Icon, TrafficLightIcon, Train01Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

// Left: the layers of a map in a stack, and the map between them flat colour in plain DOM. Two that are
// next to each other and on are one shape, down the stack too. Right: words, in the three sizes; the
// last keeps one pressed (`deselectable={false}`).
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-10">
      <div className="relative isolate h-64 w-72 overflow-hidden rounded-[28px] bg-[#dfe8d5] dark:bg-[#26301f]">
        <span aria-hidden className="absolute inset-y-0 left-[38%] -z-10 w-9 bg-[#f7d774] dark:bg-[#8a6d1d]" />
        <span aria-hidden className="absolute inset-x-0 top-[58%] -z-10 h-6 bg-[#f6f3ea] dark:bg-[#454a4d]" />
        <span aria-hidden className="absolute top-0 right-0 -z-10 h-[48%] w-[44%] rounded-bl-[64px] bg-[#8fc7e8] dark:bg-[#1d4a66]" />
        <span aria-hidden className="absolute bottom-6 left-6 -z-10 size-14 rounded-full bg-[#c9d8b8] dark:bg-[#35452b]" />
        <GlassToggleGroup multiple orientation="vertical" size="lg" aria-label="Layers" defaultValue={['transit', 'traffic']} className="absolute top-4 right-4">
          <GlassToggleGroupItem value="terrain" aria-label="Terrain" icon={<HugeiconsIcon icon={Layers01Icon} />} />
          <GlassToggleGroupItem value="transit" aria-label="Transit" icon={<HugeiconsIcon icon={Train01Icon} />} />
          <GlassToggleGroupItem value="traffic" aria-label="Traffic" icon={<HugeiconsIcon icon={TrafficLightIcon} />} />
          <GlassToggleGroupItem value="buildings" aria-label="Buildings" icon={<HugeiconsIcon icon={Building03Icon} />} />
        </GlassToggleGroup>
      </div>
      <div className="flex flex-col items-start gap-4">
        <GlassToggleGroup multiple size="sm" aria-label="Days" defaultValue={['tue', 'wed']} tone="green">
          <GlassToggleGroupItem value="mon">Mon</GlassToggleGroupItem>
          <GlassToggleGroupItem value="tue">Tue</GlassToggleGroupItem>
          <GlassToggleGroupItem value="wed">Wed</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup aria-label="Seat" defaultValue="window">
          <GlassToggleGroupItem value="window">Window</GlassToggleGroupItem>
          <GlassToggleGroupItem value="aisle">Aisle</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Travel by" defaultValue="walk" deselectable={false} tone="neutral">
          <GlassToggleGroupItem value="walk" icon={<HugeiconsIcon icon={WalkingIcon} />}>
            Walk
          </GlassToggleGroupItem>
          <GlassToggleGroupItem value="cycle" icon={<HugeiconsIcon icon={BicycleIcon} />}>
            Cycle
          </GlassToggleGroupItem>
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

`orientation="vertical"` onları üst üste dizer; o zaman ↑ ve ↓ gezdirir. Bir öğe bir `icon`, bir sözcük ya da ikisini birden alır; yalnızca ikon olanın çevresine bir Tooltip konabilir. Gruplardan oluşan bir Button Group içinde bir gövde daha olarak durur ve ok tuşları içine doğru devam eder.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Aynı anda birkaçı basılı olabilir: değer o zaman bir dizidir. |
| `value` | `V \| null, V[]` | — | Sen tutuyorsan neyin basılı olduğu. `null`: hiçbiri. |
| `defaultValue` | `V \| null, V[]` | — | Grup kendisi tutarken başta basılı olan. |
| `onValueChange` | `(value) => void` | — | Yeni değerle çalışır. |
| `deselectable` | `boolean` | `true` | `multiple` yokken: basılı olana basmanın onu bırakıp bırakmadığı. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | Toggle'daki gibi, basılı olanın rengi. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button Group'un boyutları: 32, 40 ya da 48 px yükseklik, öğeleri 28, 32 ya da 40. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yan yana ya da üst üste. |
| `disabled` | `boolean` | `false` | Hiçbir öğeye basılamaz. Ok tuşları yine ulaşır. |
| `loop` | `boolean` | `true` | Ok tuşlarının son öğeden ilkine geçip geçmediği. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Gövdenin hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | — | Arkasındakini ne kadar ton örter (0–1). |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: bir ikon 250 ms'de değişir. Verilmezse sayfanın hızı. |
| `controller` | `ToggleGroupController` | — | Öğeleri her yerden basar; `createToggleGroupController()` ile yapılır. |
| `className` | `string` | — | Gövdenin üzerinde: yeri ya da kendi köşelerin. |
| `GlassToggleGroupItem value` | `string` | — | Grubun değerine eklediği. |
| `GlassToggleGroupItem icon` | `ReactNode` | — | Sözcükten önce bir ikon. Tek başınaysa öğe karedir ve bir `aria-label` ister. |
| `GlassToggleGroupItem pressedIcon` | `ReactNode` | `icon` | Basılıyken görünen ikon. |
| `GlassToggleGroupItem disabled` | `boolean` | `false` | Ona basılamaz. |
| `GlassToggleGroup bare` | `boolean` | `false` | Kendi camı olmaz; başka bir cam gövdede (bir Toolbar) duran grup için. |
| `GlassToggleGroupItem pressed` | `boolean` | — | Açık olup olmadığı; her öğenin durumunu grubun `value`'su yerine kendi kodun tutuyorsa. |

## Erişilebilirlik

- Her biri `aria-pressed` taşıyan yerel butonlardan bir `group`. Gruba bir `aria-label` ver.
- Tek bir sekme durağı: ok tuşları (sağdan sola yazıda ters döner), Home ve End gezdirir, Space ve Enter basar.
- Dolgunun üstünde odak halkası içeride, yazının rengindedir; böylece mavide de görünür.
- Hareketi azalt açıksa dolgu durduğu yerde belirir; WebGL2 yoksa gövde sade, buzlu bir haptır.

Source: https://liquidglasskit.vercel.app/tr/docs/toggle-group
