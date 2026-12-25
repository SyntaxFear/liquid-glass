# GlassChoiceCard

> Açıklama isteyen bir seçenek; adı, birkaç sözcüğü, fiyatı ya da resmi olan bir kart. Her yerine basılabilir; seçilenin mavi kenarı bir önceki karttan ona geçer.

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

// Press anywhere on a card: its well swells, and the blue edge goes over to it from the card that was
// chosen before. The arrow keys do the same, one after the other.
export default function Demo() {
  return (
    <GlassChoiceCardGroup aria-label="Delivery" defaultValue="standard" className="max-w-2xl">
      <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="With you on Thursday or Friday." />
      <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon, with a text on the way." />
      <GlassChoiceCard value="pickup" title="Pick up" trailing="Free" description="Today from five, at the shop on Kiacheli Street." />
    </GlassChoiceCardGroup>
  )
}
```

**Şunun için**

- İnsanların birbiriyle tarttığı iki ila altı seçenek: bir plan, bir teslimat, bir oda.
- En iyi resmine bakılarak yapılan bir seçim (`media`).
- İstenen sayıda alınabilen ekler (`multiple`).

**Şunun için değil**

- Bir iki sözcüğün anlattığı seçenekler: Radio Group ya da Checkbox kullan.
- Bir ekrana sığmayacak kadar çok: Select ya da Listbox kullan.
- Bir şey açan bir kart: içinde bağlantı olan bir Card kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/choice-card.json
```

> Davranış (tek sekme durağı ve ok tuşları ya da her kart için bir checkbox, form, ARIA) UI SDK'nın Radio Group ve Checkbox Group'undan gelir; bu yüzden Choice Card `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

<GlassChoiceCardGroup aria-label="Delivery" name="delivery" defaultValue="standard">
  <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="5 to 7 days" />
  <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon" />
</GlassChoiceCardGroup>
```

Kartlar yan yana durur, 200 px'liklerden sığdığı kadar; aynı satırdakiler aynı yüksekliktedir. Köşedeki yuva Radio Group'unkidir ve kartın neresine basılırsa basılsın şişer. Her kart bir GlassPanel'dir: üzerindeki yazı rahat okunacak kadar buzlu.

## Örnekler

### Resimle

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const line = 'rounded-full bg-current/15'
const block = 'rounded-[8px] bg-[#8ec5ff] dark:bg-[#1d4f86]'

const layouts = [
  {
    value: 'cover',
    title: 'Cover',
    description: 'One large picture first',
    picture: (
      <>
        <span className={`h-14 ${block}`} />
        <span className={`h-1.5 w-3/5 ${line}`} />
        <span className={`h-1.5 w-2/5 ${line}`} />
      </>
    ),
  },
  {
    value: 'columns',
    title: 'Columns',
    description: 'Text beside pictures',
    picture: (
      <span className="grid flex-1 grid-cols-2 gap-2">
        <span className="flex flex-col gap-2 pt-1">
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-4/5 ${line}`} />
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-3/5 ${line}`} />
        </span>
        <span className={block} />
      </span>
    ),
  },
  {
    value: 'grid',
    title: 'Grid',
    description: 'Many pictures, few words',
    picture: (
      <span className="grid flex-1 grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={block} />
        ))}
      </span>
    ),
  },
]

// `media` is a picture over the words, from edge to edge: a photo, a drawing or, as here, a few plain
// shapes. The label of the field names the group.
export default function Demo() {
  return (
    <GlassField name="layout" className="max-w-2xl">
      <GlassFieldLabel>Start your journal with</GlassFieldLabel>
      <GlassChoiceCardGroup defaultValue="cover">
        {layouts.map(({ picture, ...layout }) => (
          <GlassChoiceCard key={layout.value} {...layout} media={<div className="flex h-28 flex-col gap-2 border-b border-current/15 bg-current/5 p-4">{picture}</div>} />
        ))}
      </GlassChoiceCardGroup>
    </GlassField>
  )
}
```

Bu örnek ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

`media` sözcüklerin üstünde, kart genişliğinde ve köşelerine göre kesilmiş durur: bir `<img>` ya da çizdiğin herhangi bir şey. Bir gruptaki resimlere aynı yüksekliği ver. Bir GlassField içinde gruba adını etiket verir.

### İstediğin kadar

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const extras = [
  { value: 'guide', title: 'A guide', price: 90, description: 'All day, in English or Georgian.', parts: ['Up to six people', 'Knows the snow'] },
  { value: 'horse', title: 'A horse', price: 60, description: 'For the bags, or for tired legs.', parts: ['Carries 60 kg', 'With its owner'] },
  { value: 'lunch', title: 'Lunch at the hut', price: 18, description: 'Khachapuri, soup and tea at noon.', parts: ['Without meat too'] },
  { value: 'drone', title: 'A drone', price: 40, description: 'Not flying until the wind drops.', parts: ['Back on Saturday'], disabled: true },
]

// With `multiple` the wells are Checkbox's and every chosen card keeps an edge of its own: Tab goes from
// card to card, Space adds and takes away. What is in each is a list under the words (`children`).
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['guide'])
  const total = extras.reduce((sum, { value, price }) => sum + (chosen.includes(value) ? price : 0), 0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <GlassChoiceCardGroup multiple aria-label="Extras for the walk" name="extras" value={chosen} onValueChange={setChosen}>
        {extras.map(({ value, title, price, description, parts, disabled }) => (
          <GlassChoiceCard key={value} value={value} title={title} trailing={`$${price}`} description={description} disabled={disabled}>
            <ul className="mt-3 list-disc space-y-1 ps-4 text-[13px] leading-5">
              {parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </GlassChoiceCard>
        ))}
      </GlassChoiceCardGroup>
      <div className="flex items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-sm font-medium text-neutral-900 tabular-nums dark:text-white">
          ${total} more
        </span>
        <GlassButton material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Add to the trip
        </GlassButton>
      </div>
    </div>
  )
}
```

`multiple` ile yuvalar Checkbox'ınki olur, seçilen her kartın kendi kenarı vardır ve değer bir dizidir. `children` sözcüklerin altında durur. Aralarında basılacak bir şey varsa ona `className="relative z-1"` ver; bu onu kartı kaplayan etiketin üstüne koyar.

### Bir resmin üstünde

```tsx
'use client'

import { useState } from 'react'

import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const walks = [
  { value: 'dawn', title: 'At dawn', trailing: '05:40', description: 'Cold, and nobody else on the path.' },
  { value: 'dusk', title: 'At dusk', trailing: '19:20', description: 'Warm stones, and a lamp for the way back.' },
]

// `variant="glass"` for cards that lie over a picture, here a valley in plain shapes: the sun stands
// where it will at the hour that is chosen.
export default function Demo() {
  const [walk, setWalk] = useState<string | null>('dawn')
  const at = (value: string) => `absolute size-24 rounded-full transition-opacity duration-150 ${walk === value ? '' : 'opacity-0'}`
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end overflow-hidden rounded-3xl bg-orange-200 p-5 dark:bg-indigo-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className={`top-16 left-12 bg-amber-50 dark:bg-orange-100 ${at('dawn')}`} />
        <span className={`top-20 right-14 bg-orange-500 dark:bg-orange-600 ${at('dusk')}`} />
        <span className="absolute -right-16 -bottom-40 size-[28rem] rounded-full bg-lime-600 dark:bg-lime-950" />
        <span className="absolute -bottom-56 -left-28 size-[30rem] rounded-full bg-emerald-700 dark:bg-emerald-950" />
        <span className="absolute right-24 bottom-52 h-12 w-3 rounded-full bg-emerald-900 dark:bg-emerald-800" />
        <span className="absolute right-16 bottom-48 h-16 w-4 rounded-full bg-emerald-900 dark:bg-emerald-800" />
      </div>
      <GlassChoiceCardGroup aria-label="When to walk" variant="glass" value={walk} onValueChange={setWalk}>
        {walks.map((one) => (
          <GlassChoiceCard key={one.value} {...one} />
        ))}
      </GlassChoiceCardGroup>
    </div>
  )
}
```

`variant="glass"` her kartı, sayfanın üstüne açılan yüzeylerin camından bir levha yapar. Onu bir şeyin üstünde duran birkaç kart için sakla.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassChoiceCardGroup value` | `string \| null, string[] with multiple` | — | Seçili olan (kontrollü). `null`: hiçbiri. |
| `GlassChoiceCardGroup defaultValue` | `as value` | — | Başta ve form sıfırlanınca seçili olan. Varsayılan olarak hiçbiri. |
| `GlassChoiceCardGroup onValueChange` | `(value) => void` | — | Yeni değerle çağrılır. |
| `GlassChoiceCardGroup multiple` | `boolean` | `false` | İstenen sayıda seçilebilir: değer bir dizidir. |
| `GlassChoiceCardGroup variant` | `'plain' \| 'glass'` | `'plain'` | Sayfaya yaslanan camdan paneller ya da arkalarındakinin üzerinde yüzen levhalar. |
| `GlassChoiceCardGroup name / form` | `string` | — | Değeri formla bu adla gönderir, seçilen her kart için bir kayıt; bir GlassField'ın `name`'i de bunu yapar. |
| `GlassChoiceCardGroup disabled / readOnly / required` | `boolean` | `false` | Bütün grup için, yerel bir kontroldeki gibi. |
| `GlassChoiceCardGroup className` | `string` | — | Izgaranın üzerinde: sütunları (`grid-cols-1`), `gap-*` değeri, genişliği. |
| `GlassChoiceCard value` | `string` | — | Değerin ne olacağı. |
| `GlassChoiceCard title` | `ReactNode` | — | Adı; ekran okuyucunun da söylediği ad. Sözcüklerden önce bir ikon durabilir. |
| `GlassChoiceCard description` | `ReactNode` | — | Adın söyleyemediği. |
| `GlassChoiceCard trailing` | `ReactNode` | — | Başlık satırının sonunda: bir fiyat, bir saat. |
| `GlassChoiceCard media` | `ReactNode` | — | Sözcüklerin üstünde, kart genişliğinde bir resim. |
| `GlassChoiceCard children` | `ReactNode` | — | Sözcüklerin altında, daha fazlası. |
| `GlassChoiceCard disabled` | `boolean` | `false` | Bu kart seçilemez. Nedenini `description` içinde söyle. |
| `GlassChoiceCard className` | `string` | — | Kartın üzerinde: köşeleri (`rounded-*`; kenar da onları alır), ızgaradaki yeri. |

## Erişilebilirlik

- Tek seçim bir radio grubudur: tek sekme durağı vardır, ok tuşları uçlardan dolanarak sonraki ya da önceki kartı seçer. `multiple` ile her kart bir checkbox'tır: Tab birinden ötekine geçer, Space işaretler.
- Kart adını başlığından, açıklamasını `trailing` ve `description`'dan alır. `children` içindekiler sayfanın geri kalanı gibi okunur.
- Gruba bir `aria-label` ya da GlassField etiketiyle ad ver.
- Hareketi azalt açıksa kenar hemen öteki karttadır. Script yoksa seçilen kart kendi kenarını çizer; WebGL2 yoksa yuvalar düzdür, kartları CSS buzlar.

Source: https://liquidglasskit.vercel.app/tr/docs/choice-card
