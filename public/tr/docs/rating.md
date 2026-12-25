# GlassRating

> Elle verilen ya da yalnızca gösterilen bir yıldız sırası. Yıldızlar işaretçiye kadar dolar; bastığın yıldız yay gibi şişer ve yerine oturur.

```tsx
'use client'

import { useState } from 'react'

import { GlassRating } from '@/components/liquid-glass/glass-rating'

const words = ['Tap a star', 'Would not go again', 'Not for me', 'It was fine', 'Very good', 'One of the best']

// Move along the stars and they fill up to the pointer. Press one: it swells and settles, and a light
// runs over the ones before it. Press the same one again to take the score away. With the keyboard, Tab
// goes to the row and the arrow keys give a star more or less.
export default function Demo() {
  const [stars, setStars] = useState<number | null>(4)
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[17px] font-semibold text-neutral-900 dark:text-white">How was the night train?</span>
      <GlassRating size="lg" aria-label="The night train" value={stars} onValueChange={setStars} />
      <span aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {words[stars ?? 0]}
      </span>
    </div>
  )
}
```

**Şunun için**

- Bir şeyin ne kadar iyi olduğunu sormak: bir yemek, bir yolculuk, bir yanıt.
- Çok kişinin verdiği puanı, adının yanında göstermek.

**Şunun için değil**

- Yargı olmayan, ses düzeyi gibi bir ölçek değeri: Slider kullan.
- Evet ya da hayır, beğendim ya da beğenmedim: Toggle ya da Switch kullan.
- Bir şeyin ne kadar ilerlediği: Progress kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rating.json
```

> Davranış (her yıldız ya da yarım yıldız için bir radio, ok tuşları, form, ARIA) UI SDK'nın Rating'inden gelir; bu yüzden Rating `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const [stars, setStars] = useState<number | null>(null)

<GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
<GlassRating readOnly value={4.3} count={128} />
```

Değer bir sayıdır, henüz yoksa `null`. Aynı yıldıza yeniden basmak puanı kaldırır; `clearable={false}` onu tutar. Cam değil düzdür, çünkü en çok okunur.

## Örnekler

### Bir listede gösterilen

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const hotels = [
  { name: 'Hotel Aurora', place: 'By the old harbour', stars: 4.3, count: 128 },
  { name: 'The Linden', place: 'Two streets from the station', stars: 3.8, count: 2041 },
  { name: 'Casa Mirto', place: 'Up on the hill', stars: 4.9, count: 36 },
]

// `readOnly` shows any score to its last fraction, and is one image to a screen reader. `count` writes
// the figure and how many have rated after the stars, in the language of the page.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <ul className="divide-y divide-current/15">
        {hotels.map(({ name, place, stars, count }) => (
          <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-4">
            <span className="flex flex-col">
              <span className="text-[15px] font-medium">{name}</span>
              <span className="text-[13px] opacity-70">{place}</span>
            </span>
            <GlassRating readOnly size="sm" value={stars} count={count} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`readOnly` ile her puanı son kesrine kadar gösterir. `count`, ardından puanı ve kaç kişinin verdiğini sayfanın dilindeki sayı yazımıyla yazar.

### Yarımlar, kalpler ve bir form

```tsx
'use client'

import { FavouriteIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

// In a GlassField each row is named by its label. `allowHalf` splits a star in two, `icon` and `tone` make
// it something else, and one that is `required` keeps the form until it has a score: press Send at once.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-72 max-w-full flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Food ${data.get('food')}, service ${data.get('service') ?? 'none'}, again ${data.get('again') ?? 'none'}`)
      }}
    >
      <GlassField name="food">
        <GlassFieldLabel>The food</GlassFieldLabel>
        <GlassRating required />
        <GlassFieldError match="valueMissing">Give it a star or more.</GlassFieldError>
      </GlassField>
      <GlassField name="service">
        <GlassFieldLabel>The service</GlassFieldLabel>
        <GlassRating allowHalf defaultValue={3.5} />
        <GlassFieldHint>Half a star counts too.</GlassFieldHint>
      </GlassField>
      <GlassField name="again">
        <GlassFieldLabel>Would you come again?</GlassFieldLabel>
        <GlassRating max={3} tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} valueLabel={(value, max) => `${value} of ${max} hearts`} />
      </GlassField>
      <div className="flex min-h-10 items-center justify-between gap-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Send
        </GlassButton>
      </div>
    </form>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button, Field ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/field.json
```

Bir GlassField içinde sırayı etiket adlandırır, eksik puan altında söylenir. `icon`, metnin rengiyle çizilen herhangi bir svg alır: sıra boşken bir çizgi, doluyken `tone` rengiyle dolu.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number \| null` | — | Puan (kontrollü). `null`: henüz yok. |
| `defaultValue` | `number \| null` | `null` | Sıra puanı kendi tutarken baştaki puan. |
| `onValueChange` | `(value: number \| null) => void` | — | Yeni puanla, kaldırıldığında `null` ile çağrılır. |
| `max` | `number` | `5` | Kaç yıldız olduğu. |
| `allowHalf` | `boolean` | `false` | Yıldızın ilk yarısına basmak yarım yıldız verir. |
| `clearable` | `boolean` | `true, false when required` | Aynı yıldıza yeniden basmak puanı kaldırır. |
| `readOnly` | `boolean` | `false` | Puanı yalnızca gösterir. |
| `count` | `number` | — | Kaç kişinin puan verdiği: yıldızlardan sonra `4.3 (128)` yazar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 16, 24 ya da 32 px yıldızlar. |
| `icon` | `ReactNode` | — | Yıldızın yerine bir svg. |
| `tone` | `'yellow' \| 'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'yellow'` | Dolu olanın rengi. Açık renkli sayfada çevresindeki daha koyu bir çizgi onu görünür tutar. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `required` | `boolean` | `false` | Puan olmadan form gönderilmez. |
| `name` | `string` | — | Puanı formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `valueLabel` | `(value, max) => string` | `'4 of 5 stars'` | Her yıldız ve yalnızca gösterilen bir sıra için puanın nasıl söylendiği. |
| `countLabel` | `(count) => string` | `'128 ratings'` | Ekran okuyucunun `count` için söylediği. |
| `className` | `string` | — | Bütünün üzerinde: yeri ve rakamların boyutu. |
| `…` | `div props` | — | Diğer her yerel prop sıraya gider: `aria-label`, `id`… |

## Erişilebilirlik

- Puan verirken bir radio grubudur: tek sekme durağı, ok tuşları bir (ya da yarım) yıldız ekler ya da çıkarır, verdiğin puanda Space onu kaldırır. Ona `aria-label` ile ya da bir GlassField etiketiyle ad ver.
- Gösterilirken, adı puan olan tek bir görseldir; verdiğin `aria-label` ondan önce okunur.
- İki yıldız arasında boşa basılacak bir aralık yoktur ve her biri 10 px yukarıya ve aşağıya uzanır. Telefonda `md` ya da `lg` kullan.
- Hareketi azalt açıksa yıldız şişmez.

Source: https://liquidglasskit.vercel.app/tr/docs/rating
