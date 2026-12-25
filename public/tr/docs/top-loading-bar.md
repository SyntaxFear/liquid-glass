# GlassTopLoadingBar

> Bir sayfa yoldayken pencerenin üstü boyunca uzanan ince çizgi. Hemen yola çıkar, bekleyiş uzadıkça yavaşlar, sayfa gelince sona koşar; ucunda berrak camdan bir boncuk vardır.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()

const pages = [
  { name: 'Trips', title: 'Three days in Svaneti', text: 'Mestia, the towers of Ushguli, and the glacier under Shkhara.', sky: '#0f766e', hill: '#134e4a', snow: '#ccfbf1', takes: 1700 },
  { name: 'Guides', title: 'Nino, Tariku and Ana', text: 'They know every path, and which of them is under snow.', sky: '#b45309', hill: '#7c2d12', snow: '#fde68a', takes: 3200 },
  { name: 'Prices', title: 'From 240 lari a day', text: 'With a guide, two meals and a bed. Children pay half.', sky: '#1d4ed8', hill: '#1e3a8a', snow: '#dbeafe', takes: 60 },
]

/** As your router or your fetch does: here is the page, after a while. */
const load = (page: (typeof pages)[number]) => new Promise<typeof page>((done) => setTimeout(() => done(page), page.takes))

// A site in a window, whose first page is on its way as you come. Press Guides: the line sets off along the
// top, slows down as the wait grows, and runs out when the page is there; its bead bends the picture under
// it. Prices is there in 60 ms, so nothing shows for it. Press two in a row, and the line waits for both.
export default function Demo() {
  const [page, setPage] = useState(pages[0])
  useEffect(() => void bar.track(load(pages[0])), [])
  return (
    // A page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassTopLoadingBar controller={bar} className="absolute" />
      <div aria-hidden className="relative h-36 overflow-hidden" style={{ background: page.sky }}>
        <div className="absolute top-3 right-14 size-14 rounded-full" style={{ background: page.snow }} />
        <div className="absolute -bottom-20 -left-6 size-52 rounded-full" style={{ background: page.hill }} />
        <div className="absolute top-0 left-24 h-24 w-3" style={{ background: page.snow }} />
        <div className="absolute top-0 left-40 h-14 w-3" style={{ background: page.hill }} />
      </div>
      <div className="p-5">
        <h3 className="text-[17px] leading-6 font-semibold">{page.title}</h3>
        <p className="mt-1 min-h-10 text-sm text-neutral-600 dark:text-neutral-400">{page.text}</p>
        <nav aria-label="Site" className="mt-4 flex gap-1">
          {pages.map((to) => (
            <GlassSoftButton key={to.name} variant={to === page ? 'quiet' : 'bare'} aria-current={to === page ? 'page' : undefined} onClick={async () => setPage(await bar.track(load(to)))}>
              {to.name}
            </GlassSoftButton>
          ))}
        </nav>
      </div>
    </div>
  )
}
```

**Şunun için**

- Yenisi gelene kadar eskisinin kaldığı bir sayfadan ötekine geçiş.
- Bütün sayfanın beklediği ama kimsenin bakması gerekmeyen bir iş.

**Şunun için değil**

- Sayfanın yolda olan tek bir parçası: Skeleton kullan.
- Birinin başlatıp beklediği bir iş: Progress ya da Action Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/top-loading-bar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

## Kullanım

```tsx
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

// Once, outside of React:
export const bar = createLoadingBar()

// Once, near the root of your app:
<GlassTopLoadingBar controller={bar} />

// From anywhere, a promise or a router's events:
const trips = await bar.track(fetchTrips())
router.on('start', bar.start)
router.on('end', bar.done)

// Or where your router says it with a boolean:
<GlassTopLoadingBar loading={navigation.state === 'loading'} />
```

Bir sayfanın ne kadar süreceğini kimse bilmez; bu yüzden çizgi kendi başına yolun onda dokuzuna doğru yavaşlar ve orada bekler. 120 ms (`delay`) içinde biten iş hiçbir şey göstermez. Aynı anda birkaçı sayılır ve çizgi sonuncusundan sonra sona koşar; o koşarken başlayan yeni bir iş onu bulunduğu yerden sürdürür.

## Örnekler

### Ne kadar ilerlediğini bildiğinde

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()
const photos = ['#0a5fd6', '#0f766e', '#b45309', '#7e22ce', '#be123c', '#15803d']

// Here the page knows how far it is: `bar.set` after each photo, so the line goes from one to the next and
// a screen reader is told the number. In a colour of its own, along the top of its box.
export default function Demo() {
  const [shown, setShown] = useState(photos.length)
  useEffect(() => {
    if (shown === photos.length) return
    bar.start()
    return () => bar.done()
  }, [shown === photos.length])
  useEffect(() => {
    if (shown === photos.length) return
    if (shown) bar.set(shown / photos.length)
    const id = setTimeout(() => setShown(shown + 1), 420 + (shown % 3) * 320)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      {/* A page */}
      <div className="relative w-full overflow-hidden rounded-[20px] border border-black/10 bg-white p-2 dark:border-white/12 dark:bg-[#1c1d20]">
        <GlassTopLoadingBar controller={bar} color="#ff2d55" label="Loading photos" className="absolute" />
        <ul className="grid grid-cols-3 gap-2">
          {photos.map((colour, i) => (
            <li key={colour} className="aspect-square rounded-[12px] bg-current/5">
              {i < shown && <span className="block size-full rounded-[inherit] transition-opacity duration-200 starting:opacity-0" style={{ background: colour }} />}
            </li>
          ))}
        </ul>
      </div>
      <GlassButton size="sm" onClick={() => setShown(0)}>Load again</GlassButton>
    </div>
  )
}
```

`bar.set`, 0 ile 1 arasında bir pay alır ve asla geri gitmez. Çubuk kendiliğinden pencerenin üstünde durur; `className="absolute"` onu `relative` olan bir kutunun üstüne, `top-14` ise senin başlığının altına koyar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `controller` | `GlassLoadingBarController` | — | Onu başlatan ve bitiren: `createLoadingBar()`. |
| `loading` | `boolean` | `false` | Aynısı bir boolean ile: bu true olduğu sürece ilerler. |
| `delay` | `number` | `120` | Bundan (ms) önce biten iş hiçbir şey göstermez. |
| `color` | `string` | — | Çizginin rengi, herhangi bir CSS rengi; boncuk ondan biraz alır. Varsayılan olarak kitin mavisi. |
| `label` | `string` | `'Loading'` | Ekran okuyucunun ona verdiği ad. |
| `className` | `string` | — | Yeri (`top-14`, `absolute`) ve katmanı (`z-*`). |
| `createLoadingBar() start` | `() => void` | — | Bir şey başladı. Her `start`'ın kendi `done`'ı vardır. |
| `createLoadingBar() done` | `(all?: boolean) => void` | — | Biri bitti; çizgi sonuncuyla sona koşar. `done(true)` hepsini bitirir: `start`'ı iki, `done`'ı bir kez söyleyen bir router için. |
| `createLoadingBar() set` | `(progress: number) => void` | — | Biliniyorsa ne kadar ilerlediği, 0 ile 1 arasında. |
| `createLoadingBar() track` | `(promise) => promise` | — | Bir promise'i, nasıl biterse bitsin sonuçlanana kadar sayar ve geri verir. |
| `createLoadingBar() get / subscribe` | `() => { busy, progress } / (change) => () => void` | — | Neyin sürdüğü ve değişince haber verilmesi: kendi çubuğun ya da imlecin için. |

## Erişilebilirlik

- Yalnızca görünürken var olan bir `progressbar`. Sayıyı ancak sen `set` ile verdiysen söyler: tahmin, gerçek gibi söylenmez.
- Yeni sayfanın geldiğini söylemez. Router'ının yaptığı gibi odağı sayfanın başlığına taşı ya da belgenin adını değiştir.
- Hareketi azalt açıksa hiçbir şey yol almaz: çizgi bir uçtan bir uca durur, opaklıkla nefes alır ve solar. WebGL2 yoksa boncuk düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/top-loading-bar
