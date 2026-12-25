# GlassSeparator

> İki şeyin arasında, yatay ya da dikey ince bir çizgi; verirsen ortasında bir sözcük ya da ikonla. Bir resmin üstünde ince, berrak camdan bir çubuk olabilir.

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// The three ways it is used: upright between facts in a row, across between two parts, and with a
// word in its middle between two choices. The line takes the colour of the text around it, faint.
export default function Demo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-5 text-sm text-neutral-900 dark:text-white">
      <div>
        <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
        <div className="mt-1.5 flex gap-3 leading-5 text-neutral-600 dark:text-neutral-400">
          3 nights
          <GlassSeparator orientation="vertical" />
          2 guests
          <GlassSeparator orientation="vertical" />
          1 room
        </div>
      </div>
      <GlassSeparator />
      <div className="flex justify-between leading-5 font-medium tabular-nums">
        Total <span>€420</span>
      </div>
      <div className="flex flex-col gap-3">
        <GlassButton material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Reserve
        </GlassButton>
        <GlassSeparator>or</GlassSeparator>
        <GlassButton>Ask the host</GlassButton>
      </div>
    </div>
  )
}
```

**Şunun için**

- Aynı yüzeyin, yalnızca boşlukla ayrılmayan iki parçası.
- Bir satırda yan yana duran bilgiler, dikey olanıyla.
- Aynı işi yapmanın iki yolu, aralarında "ya da" ile.

**Şunun için değil**

- Her iki şeyin arasında: çoğunu daha fazla boşluk ya da bir başlık ayırır.
- Bir menünün ya da buton grubunun içinde: onların kendi ayraçları var.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/separator.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> Ekran okuyucuya ne olduğunu UI SDK'nın Separator'ı söyler; bu yüzden Separator `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

<GlassSeparator />
<GlassSeparator>or</GlassSeparator>

<div className="flex gap-3">
  3 nights
  <GlassSeparator orientation="vertical" />
  2 guests
</div>
```

Çizgi, yazının kendi renginin %15'idir; bu yüzden sayfada, bir panelde ve camın üstünde yerindedir. Uzunluğunu onu tutan şeyden alır: yatayken genişliği, bir flex satırında dikeyken yüksekliği. Çevresindeki boşluk senindir: bir kenar boşluğu ya da satırın aralığı.

## Örnekler

### Bir listede

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const people = [
  { name: 'Lena Fischer', note: 'Arrives at 14:20' },
  { name: 'Tariq Aziz', note: 'Arrives at 16:05' },
  { name: 'Mei Chen', note: 'Arrives at 23:40' },
]

// In a list the line starts where the text does: a margin of your own (`ms-11`) does that. Only for
// the eye here (`decorative`), since a screen reader already knows it is a list. An icon can stand
// in the middle as a word can.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-72 flex-col gap-3 text-sm text-neutral-900 dark:text-white">
      {people.map(({ name, note }, i) => (
        <li key={name} className="flex flex-col gap-3">
          {i === 1 && <GlassSeparator decorative className="ms-11" />}
          {i === 2 && (
            <GlassSeparator decorative>
              <HugeiconsIcon icon={Moon02Icon} />
            </GlassSeparator>
          )}
          <span className="flex items-center gap-3 leading-5">
            <GlassAvatar name={name} aria-hidden />
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

Kendi kenar boşluğun (`ms-11`) çizgiyi yazının başladığı yerden başlatır; `inset` iki ucundan kısaltır. Sayfa, bir liste gibi, ayrı olduklarını zaten söylüyorsa `decorative` çizgiyi ekran okuyucudan saklar.

### Bir resmin üstünde camdan bir çubuk

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// Over a picture a hairline is lost. The rod is clear glass, 3 px thick: it carries its own two
// edges of light, so it is seen on every colour, and bends what passes under it.
// The picture is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-md flex-col justify-end overflow-hidden rounded-3xl bg-[#1b4965] p-6 text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-8 right-14 size-24 rounded-full bg-[#ffb703]" />
        <span className="absolute -bottom-40 -left-16 size-96 rounded-full bg-[#2c7a7b]" />
        <span className="absolute -right-24 -bottom-52 size-96 rounded-full bg-[#14532d]" />
      </div>
      <p className="text-[22px] leading-7 font-semibold">Along the north coast</p>
      <GlassSeparator variant="glass" className="my-4" />
      <div className="flex h-10 items-center gap-5 text-sm leading-5 font-medium">
        <span>
          Friday
          <br />
          08:30
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Ferry
          <br />
          Pier 4
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Seat
          <br />
          12A
        </span>
      </div>
    </div>
  )
}
```

Bir resmin üstünde ince çizgi kaybolur. `variant="glass"` motorun berrak camından 3 px'tir: iki kenarı da ışıklıdır ve arkasındakini büker. Her biri ayrı bir camdır; bir listenin çizgileri için değil, resmin üstündeki bir iki çizgi içindir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Çizginin ortasında bir sözcük ya da ikon. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Alt alta duran şeylerin arasında yatay ya da bir satırdakilerin arasında dikey. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | İnce bir çizgi ya da bir resmin üstü için 3 px'lik berrak camdan bir çubuk. |
| `inset` | `boolean` | `false` | İki ucundan kısalır: yatayken 16 px, dikeyken 8 px. |
| `decorative` | `boolean` | `false` | Yalnızca göz için: ekran okuyucuya söylenmez. |
| `className` | `string` | — | Kenar boşlukları ya da kendi rengin (`text-*`). |

## Erişilebilirlik

- Yönüyle birlikte bir `separator` ya da `decorative` ile hiçbir şey. Odak almaz.
- Ortadaki sözcük ayracın içinde değil yanında durur; bu yüzden olduğu gibi, metin olarak okunur.
- WebGL2 yoksa cam çubuk düz, buzlu bir çubuktur.

Source: https://liquidglasskit.vercel.app/tr/docs/separator
