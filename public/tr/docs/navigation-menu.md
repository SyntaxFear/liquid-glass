# GlassNavigationMenu

> Bir sitenin bağlantıları, bazılarının ardında camdan bir panelle. Çubuk boyunca ilerle; paneller kapanıp açılmaz: tek bir yüzey seninle gelir ve yolda her birinin boyutunu alır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CustomerSupportIcon, Location01Icon, NewsIcon, Route01Icon, Ticket01Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

const travel = [
  { name: 'Routes', line: 'Every line on one map', icon: Route01Icon },
  { name: 'Stations', line: 'Lockers, lifts, first trains', icon: Location01Icon },
  { name: 'Passes', line: 'One ticket for a week or a month', icon: Ticket01Icon },
]
const learn = [
  { name: 'Guides', line: 'How to sleep on a night train', icon: BookOpen01Icon },
  { name: 'News', line: 'New lines and works on old ones', icon: NewsIcon },
]
const help = [
  { name: 'Ask us', line: 'People, from six to midnight', icon: CustomerSupportIcon },
  { name: 'Late trains', line: 'What you get back, and how', icon: Train01Icon },
]

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const links = (list: typeof travel) =>
  list.map(({ name, line, icon }) => (
    <GlassNavigationMenuLink key={name} href="#trains" onClick={(event) => event.preventDefault()} icon={<HugeiconsIcon icon={icon} />} description={line}>
      {name}
    </GlassNavigationMenuLink>
  ))

// Rest the pointer on Travel, then move along the bar: one pane of glass goes with you, and is as
// large as each panel. From the word down to a link the way is safe, also across another word. With
// the keyboard ← and → go along the bar and ↓ goes into the panel; on a phone a press opens it.
export default function Demo() {
  return (
    <div id="trains" className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassNavigationMenu aria-label="Trains" className="self-start">
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-[1fr_12rem]">
            <div className="grid gap-1">{links(travel)}</div>
            <GlassNavigationMenuCard
              href="#trains"
              onClick={(event) => event.preventDefault()}
              description="Six trains, one ticket"
              media={
                <span aria-hidden className="absolute inset-0 grid grid-rows-[3fr_2fr_1fr] bg-[#8ecae6]">
                  <span className="relative">
                    <span className="absolute end-5 top-4 size-7 rounded-full bg-[#ffd166]" />
                  </span>
                  <span className="bg-[#4f9d69]" />
                  <span className="bg-[#2d6a4f]" />
                </span>
              }
            >
              Spring by rail
            </GlassNavigationMenuCard>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Learn</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-72">{links(learn)}</GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80">
            {links(help)}
            <p className="px-3 pt-2 pb-2 text-[13px] leading-[18px] opacity-70">The office in Tbilisi is closed on 26 May.</p>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuLink href="#trains" onClick={(event) => event.preventDefault()}>
            Prices
          </GlassNavigationMenuLink>
        </GlassNavigationMenuItem>
      </GlassNavigationMenu>
    </div>
  )
}
```

**Şunun için**

- Bir çubuğa sığmayacak kadar çok sayfası olan, bunları bilinen birkaç grupta toplayan bir site.
- İyi seçilebilmesi için bir satır metin ya da bir resim gereken yerler.

**Şunun için değil**

- Komutlar, gidilecek yer değil yapılacak işler: Menubar ya da Menu kullan.
- Arkasında bir şey olmayan birkaç bağlantı: yalnızca Navbar kullan.
- İçinde bütün gün çalışılan bir uygulama: Sidebar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navigation-menu.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (bir panelin ne zaman açılıp kapandığı, işaretçinin ona giden güvenli yolu, tuşlar, odak, dokunma ve ARIA) UI SDK'nın Navigation Menu'sünden gelir; bu yüzden Navigation Menu `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

<GlassNavigationMenu aria-label="Main">
  <GlassNavigationMenuItem>
    <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
    <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2">
      <GlassNavigationMenuLink asChild icon={<RouteIcon />} description="Every line on one map">
        <Link href="/routes">Routes</Link>
      </GlassNavigationMenuLink>
      <GlassNavigationMenuCard href="/spring" media={<img src="/spring.jpg" alt="" className="size-full object-cover" />} description="Six trains, one ticket">
        Spring by rail
      </GlassNavigationMenuCard>
    </GlassNavigationMenuContent>
  </GlassNavigationMenuItem>
  <GlassNavigationMenuItem>
    <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
  </GlassNavigationMenuItem>
</GlassNavigationMenu>
```

İlk panel, Menubar'ın menüleri gibi sözcüğünden büyür. Ondan sonra cam tek bir yüzeydir: yeri ve boyutu birer yayla, 250 ms içinde ve sonraki kutuyu hiç aşmadan gider; üstündekiler ise yer değiştirir, eskisi 12 px bir yana giderken yenisi öteki yandan gelir. Yarı yolda geri çevrilirse bulunduğu yerden devam eder. Klavye panelleri anında değiştirir.

Panel, senin söylediğin genişlikte (varsayılan 20rem) bir ızgaradır: bağlantı satırları, bir kart ya da sana ait herhangi bir şey. Script olmadan da sözcükler bağlantıdır; paneli olan sözcük onu işaretçinin altında ya da Tab ile, yalnızca CSS'le açar.

## Örnekler

### Bir Navbar içinde

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CameraIcon, Compass01Icon, GiftIcon, Tree06Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const panels = [
  {
    word: 'Visit',
    links: [
      { name: 'The garden', line: 'Open till dusk', icon: Tree06Icon },
      { name: 'Walks', line: 'Sundays, with Mateo', icon: Compass01Icon },
      { name: 'Groups', line: 'Up to forty people', icon: UserGroupIcon },
      { name: 'Photographs', line: 'Tripods before ten', icon: CameraIcon },
    ],
  },
  {
    word: 'Shop',
    links: [
      { name: 'Seeds', line: 'Picked and dried here', icon: GiftIcon },
      { name: 'Books', line: 'Ferns, mosses, one on rain', icon: BookOpen01Icon },
    ],
  },
]
const beds = [['Ferns', '#166534'], ['Magnolias', '#be185d'], ['Irises', '#4338ca'], ['Marigolds', '#c2410c'], ['Blue poppies', '#0369a1'], ['Camellias', '#9f1239']]

// In a GlassNavbar the menu stands where the links do: the bar is the glass, and a panel grows out of
// it. The page still goes by under both. On a phone the panels are lists in the bar's sheet.
export default function Demo() {
  const [at, setAt] = useState('Map')
  const go = (name: string) => ({ href: '#garden', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[28rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#garden">
          <GlassNavbarBrand href="#garden">Fern Hill</GlassNavbarBrand>
          <GlassNavigationMenu aria-label="Fern Hill">
            {panels.map(({ word, links }) => (
              <GlassNavigationMenuItem key={word}>
                <GlassNavigationMenuTrigger>{word}</GlassNavigationMenuTrigger>
                <GlassNavigationMenuContent className={links.length > 2 ? 'w-80 sm:w-[27rem] sm:grid-cols-2' : 'w-72'}>
                  {links.map(({ name, line, icon }) => (
                    <GlassNavigationMenuLink key={name} {...go(name)} icon={<HugeiconsIcon icon={icon} />} description={line}>
                      {name}
                    </GlassNavigationMenuLink>
                  ))}
                </GlassNavigationMenuContent>
              </GlassNavigationMenuItem>
            ))}
            {['Map', 'Join'].map((name) => (
              <GlassNavigationMenuItem key={name}>
                <GlassNavigationMenuLink {...go(name)}>{name}</GlassNavigationMenuLink>
              </GlassNavigationMenuItem>
            ))}
          </GlassNavigationMenu>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Tickets</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="garden" className="px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {beds.map(([name, colour]) => (
              <li key={name} className="flex h-56 items-end rounded-2xl p-4 text-[17px] font-semibold text-white" style={{ background: colour }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

Bir GlassNavbar içinde `GlassNavbarLinks`'in yerinde durur ve kendi camı yoktur: cam çubuktur. Bağlantıları çubuğun yol alan vurgusunu alır; sözcüklere yer kalmayınca panelleri çubuğun panelinde, her biri kendi sözcüğünün altında birer listedir. Hiçbir şey iki kez yazılmaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Menubar gibi. Navbar içinde sözcükleri o çubuğunkidir. |
| `aria-label` | `string` | `'Main'` | Ekran okuyucunun bağlantılara verdiği ad. |
| `value / defaultValue` | `string \| null` | — | Hangi panelin açık olduğu, öğesinin `value`'suyla: sen yönetirsin ya da başlangıcını verirsin. `null`: hiçbiri. |
| `onValueChange` | `(value: string \| null, details) => void` | — | Bir panel açılınca, değişince ya da kapanınca nedeniyle birlikte çalışır. `details.cancel()` durdurur. |
| `delay / closeDelay` | `number` | `50 / 50` | Panel açılmadan önce işaretçinin sözcüğün üstünde beklediği ve kapanmadan önce uzakta kalabildiği süre, ms. |
| `openOnHover` | `boolean` | `true` | `false`: paneller yalnızca basınca açılır. |
| `controller` | `NavigationMenuController` | — | `createNavigationMenuController()`: dışarıdan `setValue`, `close`, `focus` ve `isOpen`. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Çubuğun hangi cam olduğu; paneller hep buzludur. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | Navbar içinde: paneli getiren düğmenin ve içindeki çarpının adı. |
| `GlassNavigationMenuItem value` | `string` | — | `value`'nun ona verdiği ad. |
| `GlassNavigationMenuTrigger disabled` | `boolean` | `false` | Sözcüğü soluklaştırır ve panelini kapalı tutar. |
| `GlassNavigationMenuContent className` | `string` | — | Panelin içindekinin, bir ızgaranın üzerinde: genişliği (`w-[30rem]`) ve sütunları (`sm:grid-cols-2`). |
| `GlassNavigationMenuContent align` | `'start' \| 'center' \| 'end'` | `'start'` | Sözcüğüyle nasıl hizalandığı. Navbar içinde `center`. Ne olursa olsun ekranın içinde kalır. |
| `GlassNavigationMenuLink icon / description` | `ReactNode` | — | Panelde: adından önce bir ikon, altında bir satır metin. |
| `GlassNavigationMenuLink current` | `boolean` | `false` | Bulunulan sayfa odur. |
| `GlassNavigationMenuCard media` | `ReactNode` | — | Kartın adının üstünde gösterdiği: bir resim, birkaç şekil. Bir bağlantı gibi `description` ve `current` alır. |
| `GlassNavigationMenuLink / Card asChild` | `boolean` | `false` | Onu kendi elemanına (bir router bağlantısına) koyar. Elemanın sınıfı ve `onClick`'i kalır. |

## Erişilebilirlik

- Bir listesi ve adı olan bir `<nav>`: paneli olan sözcük `aria-expanded` taşıyan bir düğme, diğerleri bağlantıdır. Bunlar gidilecek yerlerdir, bu yüzden içindeki hiçbir şey `menu` değildir.
- ← ve → (metin sağdan sola akıyorsa tersi), Home ve End sözcükler arasında gezer. Enter ya da Boşluk bir paneli açar, ↓ içine girer, Tab içinden geçip sonraki sözcüğe gider. Escape kapatır ve odağı geri koyar.
- İşaretçi bir sözcükten panelindeki bir bağlantıya, başka sözcüklerin üstünden, dosdoğru gidebilir ve panel kalır. Basmak onu bir sonraki basışa dek açık tutar; dokunmatik ekranda bir basış yeterlidir.
- Hareketi azalt açıksa hiçbir şey yol almaz ya da kaymaz; WebGL2 yoksa düz, buzlu bir çubuk ve panellerdir.

Source: https://liquidglasskit.vercel.app/tr/docs/navigation-menu
