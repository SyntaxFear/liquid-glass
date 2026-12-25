# GlassPagination

> Bir listenin sayfaları: numaraları tek bir cam gövdede, geçerli olan bir sonrakine yolculuk eden bir merceğin altında, iki yanda da geri ve ileri giden yuvarlak birer buton.

```tsx
'use client'

import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a number, or drag the lens to it: it travels there as clear glass and settles. Go on with the
// arrow and the row keeps its width: the numbers go by under the current one. On a phone there is only
// "3 of 12" between the arrows. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [page, setPage] = useState(3)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPagination pages={12} page={page} onPageChange={setPage} size="lg" />
    </div>
  )
}
```

**Şunun için**

- Parça parça gösterilen, insanların aynı yere dönmek istediği uzun bir liste ya da tablo.
- Kendi adresi olan sayfalar: `getHref` numaraları bağlantı yapar.

**Şunun için değil**

- Sırası olan adımlar: Stepper kullan.
- Aynı şeyin iki ile beş arası görünümü: Tabs kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pagination.json
```

> Davranış (hangi sayfaların göründüğü, bağlantılar, kendi sayfasında kalan odak ve ARIA) UI SDK'nın Pagination'ından gelir; bu yüzden Pagination `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const [page, setPage] = useState(1)

<GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
```

Her numaranın ve her boşluğun, son sayfanın numarası kadar geniş, tek boyda bir yeri vardır; böylece sıra genişliğini hiç değiştirmez. Uzun bir listede geçerli sayfa ortadaki yerde kalır, numaralar altından geçer. Numaralar 420 px ve daha geniş bir kapta görünür (daha çok ya da daha uzunlarsa daha genişinde); daha darında okların arasında "4 of 12" yazar.

## Örnekler

### Bir listenin altında, bağlantılarla

```tsx
'use client'

import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const names = ['Amara Obi', 'Mateo Ruiz', 'Yuki Tanaka', 'Tamar Beridze', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale']
const SIZE = 4
const TOTAL = 118

const order = (i: number) => ({ id: 4118 - i, name: names[(i * 5) % names.length], total: 24 + ((i * 37) % 180) })

// Under a list: give it how many things there are and how many a page holds. The numbers are links
// (`getHref`), so a page can be opened in a new tab; here a press is kept on this one.
export default function Demo() {
  const [page, setPage] = useState(12)
  const from = (page - 1) * SIZE
  const orders = Array.from({ length: Math.min(SIZE, TOTAL - from) }, (_, i) => order(from + i))
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <GlassPanel>
        <ul className="h-[177px] text-sm">
          {orders.map(({ id, name, total }) => (
            <li key={id} className="flex h-11 items-center gap-4 border-b border-current/15 px-4 last:border-0">
              <span className="w-12 tabular-nums opacity-70">{id}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <span className="tabular-nums">${total}.00</span>
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassPagination
        total={TOTAL}
        pageSize={SIZE}
        page={page}
        getHref={(to) => `?orders=${to}`}
        onPageChange={(to, { event }) => {
          event?.preventDefault()
          setPage(to)
        }}
        aria-label="Orders"
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`getHref` ile numaralar ve oklar gerçek bağlantılardır: yeni sekmede açılırlar ve betikten önce de çalışırlar. Bir router basmayı `onPageChange` içinde, `details.event.preventDefault()` ile üstlenir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `pages` | `number` | — | Kaç sayfa olduğu. Ya da `total` ve `pageSize` ver. |
| `total` | `number` | — | Listede kaç şey olduğu. |
| `pageSize` | `number` | `10` | Bir sayfanın bunlardan kaçını aldığı. |
| `page` | `number` | — | Geçerli sayfa, 1'den başlar. |
| `defaultPage` | `number` | `1` | Sayfayı kendi tuttuğunda başladığı sayfa. |
| `onPageChange` | `(page, details) => void` | — | Yeni sayfayla çağrılır. `details.cancel()` eskisinde kalır. |
| `getHref` | `(page: number) => string` | — | Bir sayfanın adresi: o zaman numaralar ve oklar bağlantıdır. |
| `siblings` | `number` | `1` | Geçerli sayfanın her iki yanında kaç sayfa göründüğü. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sıranın yüksekliği: 32, 40 ya da 48 px. |
| `disabled` | `boolean` | `false` | Bütün sayfaları ve iki oku durdurur. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Tabs'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `summary` | `(page, pages) => string` | `4 of 12` | Numaralara yer olmadığında okların arasındaki sözcükler; sayfa değişince de okunur. |
| `pageLabel` | `(page: number) => string` | `Page 4` | Bir sayfanın ekran okuyucudaki adı. |
| `previousLabel` | `string` | `'Previous page'` | Geri giden butonun ekran okuyucudaki adı. |
| `nextLabel` | `string` | `'Next page'` | İleri giden butonun ekran okuyucudaki adı. |
| `className` | `string` | — | Sıranın kabında nerede durduğu (`justify-end`; varsayılan olarak ortada) ve kabın genişliği. |
| `…` | `UI SDK Pagination` | — | `boundaries`, `controller` ve bir `nav`'ın prop'ları. |

## Erişilebilirlik

- Sayfaların listesini taşıyan, adı Pagination olan bir `nav` (`aria-label` adını değiştirir); geçerli sayfa `aria-current="page"` ile işaretlenir, boşluklar okunmaz.
- Her sayfa Tab tuşunun bir durağıdır. Sıra kayarken odak bulunduğu sayfada, sonuna gelmiş bir okta da o okta kalır.
- Hareketi azalt açıksa hap yeni sayfaya doğrudan geçer, hiçbir şey kaymaz. WebGL2 yoksa yalnız hap doğrudan geçer.

Source: https://liquidglasskit.vercel.app/tr/docs/pagination
