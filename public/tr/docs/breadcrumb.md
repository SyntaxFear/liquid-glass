# GlassBreadcrumb

> Bu sayfanın nerede olduğu: üstündeki her düzey için bir bağlantı, en sonda da sayfanın kendisi. Yer yoksa ortadaki düzeyler, menü olarak açılan üç noktaya katlanır.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Luggage01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Trips', 'Georgia', 'Kazbegi', 'Hikes']

// The way down to this page, a link for each level and the page itself last. On a phone there is no
// room for all of it: the levels in the middle fold into three dots, whose glass grows into a menu
// with the same links.
export default function Demo() {
  return (
    <div className="flex h-[18rem] w-full max-w-lg flex-col justify-center">
      <GlassBreadcrumb>
        {levels.map((name, i) => (
          <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase()}`} icon={i === 0 && <HugeiconsIcon icon={Luggage01Icon} />}>
            {name}
          </GlassBreadcrumbItem>
        ))}
        <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">Gergeti Church</h3>
      <p className="mt-1.5 text-sm leading-6 text-pretty text-neutral-600 dark:text-neutral-400">6 km there and back, 420 m up. Tamar and Kwame leave from the square at 8:30, before the clouds come in.</p>
    </div>
  )
}
```

**Şunun için**

- İç içe duran, en az üç düzeyli sayfalar: klasörler, bir mağaza, belgeler.
- İnsanların bir aramadan ya da bağlantıdan, üstünde ne olduğunu bilmeden geldiği bir sayfa.

**Şunun için değil**

- Bir uygulamanın ana bölümleri: Tab Bar kullan.
- Bir işin sırayla yapılan adımları: Stepper kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/breadcrumb.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Kullanım

```tsx
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

<GlassBreadcrumb>
  <GlassBreadcrumbItem href="/trips" icon={<Luggage />}>Trips</GlassBreadcrumbItem>
  <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
  <GlassBreadcrumbItem asChild>
    <Link to="/trips/georgia/kazbegi">Kazbegi</Link>
  </GlassBreadcrumbItem>
  <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
</GlassBreadcrumb>
```

Yol kendini içinde durduğu kutuya göre ölçer: ilk çizimden önce ve o kutu ya da bir ad her değiştiğinde. Önce en üste yakın düzeyler katlanır; ilki ve sonuncusu hep kalır, o zaman bile sığmayan bir ad kısaltılır. Üç nokta bir Menu'dür, bu yüzden yol UI SDK'ya (`@ui-sdk/core` ve `@ui-sdk/react`) ihtiyaç duyar; kurulum komutu onu, bileşenin yazıldığı tam sürümle ekler.

## Örnekler

### Daha az yer

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const levels = ['Home', 'Clients', 'Studio Amara', 'Photos']

// Drag the slider: the panel gets narrower, and the levels fold one by one from the top, never the
// first or the last. The second trail shows three at the most (`maxItems`), however much room it has.
export default function Demo() {
  const [width, setWidth] = useState(92)
  return (
    <div className="flex w-full min-h-[13rem] max-w-lg flex-col items-center justify-center gap-8">
      <GlassPanel className="flex flex-col gap-1 p-4" style={{ width: `${width}%` }}>
        {[undefined, 3].map((most) => (
          <GlassBreadcrumb key={most ?? 'all'} aria-label={most ? 'At most three' : 'As many as fit'} maxItems={most}>
            {levels.map((name) => (
              <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase().replace(/ /g, '-')}`}>
                {name}
              </GlassBreadcrumbItem>
            ))}
            <GlassBreadcrumbItem>Cover</GlassBreadcrumbItem>
          </GlassBreadcrumb>
        ))}
      </GlassPanel>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card ve Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/slider.json
```

Kaydırıcıyı sürükle, düzeyler birer birer katlansın. `maxItems` ise sabit bir sınırdır: yol nerede durursa dursun gösterilen en çok düzey.

### Camın içinde

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The whole trail in one clear body, for a page whose content runs on behind it. With levels folded
// the menu grows out of the three dots, and the trail stays. Behind it, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBreadcrumb variant="glass" aria-label="Folder" className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>2027</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <GlassBreadcrumb variant="glass" aria-label="Folder, folded" maxItems={2} className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#2027">2027</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#leases">Leases</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>Office in Batumi</GlassBreadcrumbItem>
      </GlassBreadcrumb>
    </div>
  )
}
```

`variant="glass"` yolu, Button Group'un öğelerine yaptığı gibi tek bir berrak gövdeye koyar: bir resmin ya da haritanın üstündeki yol için. Katlanan düzey varsa menü üç noktadan büyür, yol yerinde kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `maxItems` | `number` | — | Aynı anda gösterilen en çok düzey; ilki ve sonuncusu hep aralarındadır (en az 2). Verilmezse sığdığı kadar. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Sayfanın üstünde sözcükler ya da tek bir berrak gövdede bütün yol. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Yazısı 13, 14 ya da 15 px; camdayken gövde 32, 40 ya da 48 px yüksekliktedir. |
| `moreLabel` | `string` | `'Show more'` | Üç noktanın ekran okuyucudaki adı. Sayfanın dilinde yaz. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Gövdenin ve üç noktanın hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Yolun üzerinde: genişliği (varsayılan olarak yerin tamamı) ya da `justify-center`. |
| `GlassBreadcrumbItem href` | `string` | — | Düzeyin götürdüğü yer. Verilmezse düz sözcüklerdir; sayfanın kendisi genellikle böyledir. |
| `GlassBreadcrumbItem icon` | `ReactNode` | — | Adın önündeki ikon. |
| `GlassBreadcrumbItem asChild` | `boolean` | `false` | Düzeyi kendi elemanına koyar: bir router'ın `<Link>`'i. |

## Erişilebilirlik

- Sıralı bir listeyi saran, adı Breadcrumb olan bir `nav` (`aria-label` adını değiştirir); son düzey `aria-current="page"` ile işaretlenir, oklar okunmaz.
- Katlanan düzeyler menüde aynı bağlantılardır: ok tuşları gezer, Enter birini izler, Escape menüyü kapatır ve odağı noktalara geri verir.
- Sağdan sola yazılan dillerde yol ve okları döner. WebGL2 yoksa cam düz, buzlu bir haptır.

Source: https://liquidglasskit.vercel.app/tr/docs/breadcrumb
