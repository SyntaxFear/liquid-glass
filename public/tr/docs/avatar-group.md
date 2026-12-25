# GlassAvatarGroup

> Aynı şeye ait insanlar bir sırada, her biri bir öncekinin biraz altında. Birini işaret et: sıra onun çevresinde açılır, üstünde adı belirir.

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const people = [
  { name: 'Ana Beridze', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva' },
  { name: 'Yuki Tanaka', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
  { name: 'Priya Nair', src: portrait('#a8c686', '#221511', '#b97a50', '#e4572e', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
]

// Point at a face: the row spreads apart around it, it rises a little and says its name. Move
// along, or reach the row with Tab and use the arrow keys. Each stands in a notch cut out of the
// next, so the page shows between them. On a touch screen, tap one.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <GlassAvatarGroup size="lg" total={12} aria-label="On this trip">
        {people.map((person) => (
          <GlassAvatar key={person.name} {...person} />
        ))}
      </GlassAvatarGroup>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">12 people on this trip</p>
    </div>
  )
}
```

**Şunun için**

- Bir yolculukta, projede ya da belgede kimlerin olduğu; sayının da adlar kadar önemli olduğu yerde.
- Bir tablo hücresi ya da bir kartın başı; bir listeye yer olmayan yer.

**Şunun için değil**

- Tek kişi: Avatar kullan.
- Aralarından seçilecek ya da listeden çıkarılacak kişiler: içinde avatar olan Chip kullan.
- Okunması gereken adlar: bir listeye yaz. Burada adlar teker teker gelir.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar-group.json
```

> Adları, UI SDK'nın Tooltip'i üzerine kurulu Tooltip gösterir; bu yüzden Avatar Group `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

<GlassAvatarGroup aria-label="On this trip" max={4}>
  {people.map((person) => (
    <GlassAvatar key={person.id} name={person.name} src={person.photo} />
  ))}
</GlassAvatarGroup>

// Only the first few at hand, and a number that can be pressed.
<GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…</GlassAvatarGroup>
```

İşaret ettiğin yüz yerinde kalır ve 2 px yükselir; ötekiler setin yayıyla yer açar, çentikler de onlarla birlikte, bir kare bile geri kalmadan gider. Sıra bunun için sayfada yer kaplamaz: açık kaldığı sürece yanındakinin üstüne taşar. Adlar, sıraya ilk ulaşıldığında yapılan tek bir ipucunu paylaşır; böylece gruplarla dolu bir tabloda hiç cam olmaz.

## Örnekler

### Basılan bir sayı, başka bir biçim, bir rengin üstünde

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

const team = ['João Costa', 'Ivan Petrov', 'Amara Okafor', 'Zofia Nowak', 'Mei Chen', 'Kofi Mensah', 'Omar Haddad', 'Lena Fischer']
const places = ['North Coast', 'Old Town', 'River Camp']

// The number is a button: press it and everybody is shown. Under it, three places in the shape for
// what is not a person, on a colour: the notch is a hole, so nothing has to match the ground. The
// last row stays together (`spread={false}`); the names still come.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassAvatarGroup max={all ? undefined : 3} onMoreClick={() => setAll(true)} aria-label="Editors">
        {team.map((name, i) => (
          <GlassAvatar key={name} name={name} status={i < 2 ? 'online' : undefined} />
        ))}
      </GlassAvatarGroup>
      <div className="flex items-center gap-10 rounded-3xl bg-[#ffd60a] px-8 py-6">
        <GlassAvatarGroup size="lg" shape="rounded" aria-label="Places">
          {places.map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
        <GlassAvatarGroup size="sm" spread={false} aria-label="Drivers">
          {team.slice(3).map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
      </div>
    </div>
  )
}
```

`onMoreClick` sayıyı bir butona çevirir. `size` ve `shape` sıradaki bütün avatarlarındır. `spread={false}` yanında yer olmayan sırayı toplu tutar; adlar yine gelir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `GlassAvatar[]` | — | Avatarlar ya da birinin çevresindeki, `aria-label`'ı olan bağlantıların. Gösterilen ad avatarın `name`'i ya da o etikettir. |
| `max` | `number` | — | Kaç tanesinin göründüğü; kalanlar sonda bir sayı olur. Varsayılan: hepsi. |
| `total` | `number` | — | Yalnızca ilk birkaçını verdiğinde toplam kaç kişi olduğu. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | Hepsinin boyutu, Avatar'daki gibi. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | Hepsinin biçimi. |
| `spread` | `boolean` | `true` | Sıra, işaretçinin altında ve klavyeyle gezerken açılır. |
| `onMoreClick` | `(event) => void` | — | Sayıyı bir butona çevirir. |
| `moreLabel` | `(count: number) => string` | ``5 more`` | Ekran okuyucunun sayı için söylediği. Sayfanın dilinde yaz. |
| `className` | `string` | — | Sıranın üzerinde: sayfadaki yeri. |

## Erişilebilirlik

- Adı olan bir listedir: ona bir `aria-label` ver. Her avatar adı ve durumuyla, sayı da "5 more" olarak okunur.
- Sıra tek bir Tab durağıdır. Ok tuşları, Home ve End sıra boyunca gezdirir; sağdan sola sayfada yön değiştirir.
- Dokunmatik ekranda dokunmak adı gösterir, sıra olduğu gibi kalır.
- Hareketi azalt açıksa hiçbir şey kımıldamaz; adlar yine gelir.

Source: https://liquidglasskit.vercel.app/tr/docs/avatar-group
