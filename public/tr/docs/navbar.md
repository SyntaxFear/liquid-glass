# GlassNavbar

> Bir sitenin tepesindeki çubuk: adı, bağlantıları ve asıl eylemi, sayfanın altından geçtiği, yüzen tek bir cam hapta. Sayfa kayınca 8 px geri verir ve daha çok buzlanır.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const sections = [
  { name: 'Trips', line: 'Four ways to spend a week in May.', cards: [['Svaneti', '6 days on foot', '#0f766e'], ['Lofoten', '8 days by boat', '#0a5fd6'], ['Oaxaca', '5 days, all food', '#b45309'], ['Shikoku', '9 days by bicycle', '#be123c'], ['Puglia', '7 days by the sea', '#7e22ce'], ['Azores', '10 days, two islands', '#15803d']] },
  { name: 'Places', line: 'Where our guides live.', cards: [['Tbilisi', '14 guides', '#be123c'], ['Bergen', '6 guides', '#0f766e'], ['Kyoto', '9 guides', '#7e22ce'], ['Lisbon', '11 guides', '#b45309'], ['Cusco', '5 guides', '#15803d'], ['Hobart', '3 guides', '#0a5fd6']] },
  { name: 'Journal', line: 'Written on the way.', cards: [['Rain in Mestia', 'Nino, 4 min', '#15803d'], ['The last ferry', 'Ingrid, 6 min', '#7e22ce'], ['Nine kinds of mole', 'Mateo, 5 min', '#0a5fd6'], ['Tyres and tea', 'Haruka, 3 min', '#be123c'], ['Bread at five', 'Chiara, 4 min', '#0f766e'], ['Whales, maybe', 'Tiago, 7 min', '#b45309']] },
]

// A page in a window: scroll it, and it goes by under the bar, which gives back 8 px and frosts more.
// Press another section and the highlight travels there; hold it, and drag it along the links.
// On a phone the links are behind the two lines at its end, in a sheet from the top.
export default function Demo() {
  const [at, setAt] = useState('Trips')
  const { line, cards } = sections.find(({ name }) => name === at)!
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#wayfare">
          <GlassNavbarBrand href="#wayfare">
            <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
            Wayfare
          </GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Wayfare">
            {sections.map(({ name }) => (
              <GlassNavbarLink key={name} href="#wayfare" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Book</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="wayfare" className="scroll-mt-20 px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <p className="mt-1 text-[15px] text-neutral-600 dark:text-neutral-400">{line}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {cards.map(([name, more, colour]) => (
              <li key={name} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{name}</span>
                <span className="text-sm">{more}</span>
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

**Şunun için**

- Birkaç bölümü olan bir site: bir ürün, bir mağaza, bir dergi.
- Başka bir yere gitme yolunun hep el altında olması gereken uzun bir sayfa.

**Şunun için değil**

- İçinde bütün gün çalışılan, gidilecek çok yeri olan bir uygulama: Sidebar kullan.
- Telefondaki bir uygulamanın üç beş bölümü: Tab Bar kullan.
- Tek bir sayfada tek bir şeyin görünümleri: Tabs kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Telefonda bağlantıları tutan panel UI SDK'nın Drawer'ıdır; bu yüzden Navbar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

<html className="scroll-pt-20">
  …
  <GlassNavbar>
    <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
    <GlassNavbarLinks>
      {sections.map(({ href, name }) => (
        <GlassNavbarLink key={href} asChild current={path === href}>
          <Link href={href}>{name}</Link>
        </GlassNavbarLink>
      ))}
    </GlassNavbarLinks>
    <GlassNavbarActions>
      <GlassNavbarAction variant="solid" asChild><Link href="/book">Book</Link></GlassNavbarAction>
    </GlassNavbarActions>
  </GlassNavbar>
  <main id="main">…</main>
</html>
```

Onu sayfanın başına koy. Orada kendi yerini alır, sayfa geçerken pencerenin tepesinden 12 px uzakta kalır ve sayfa kayınca 250 ms içinde 56'dan 48 px'e iner; içindekiler yol boyunca onunla eş merkezli kalır, sayfada hiçbir şey oynamaz. Geçerli bağlantı Tabs'ın vurgusunun altındadır: başka bir bağlantıya bir mercek olarak yol alır. Basılı tutulursa bağlantılar boyunca sürüklenebilir. Arka planı olan kendi düz kabının içindeyse kaba `flow-root` ver: 12 px bir margin'dir, yoksa kabı da kendisiyle aşağı iter.

Üstündekiler yumuşak dolgulardır, çünkü cam camın üstüne konmaz: `GlassNavbarAction`, bir GlassAvatar. Sayfadaki `scroll-pt-20`, atlanan yerin çubuğun altında kalmasını önler.

## Örnekler

### Bağlantılara yer kalmayınca

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const rooms = [
  { name: 'Today', beds: ['Room 4, Ines', 'Room 7, Kofi', 'Room 9, Aiko'] },
  { name: 'Bookings', beds: ['2 May, Lars', '4 May, Priya', '11 May, Tomas'] },
  { name: 'Guests', beds: ['Aiko, from Kobe', 'Kofi, from Accra', 'Ines, from Porto'] },
  { name: 'Prices', beds: ['Single, €64', 'Double, €92', 'Family, €130'] },
]

// The same parts where the links do not fit between the name and the actions: press the two lines, and
// they come in a sheet from the top of the screen. Every bar does this on a phone.
export default function Demo() {
  const [at, setAt] = useState('Today')
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-[22.5rem] overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[22rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The app">
        <GlassNavbar skipTo={null}>
          <GlassNavbarBrand href="#guest-house">Casa Lume</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Casa Lume">
            {rooms.map(({ name }) => (
              <GlassNavbarLink key={name} href="#guest-house" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction aria-label="Ines Duarte" className="px-0">
              <GlassAvatar name="Ines Duarte" className="size-8" />
            </GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="guest-house" className="px-5 pt-6 pb-6">
          <h3 className="text-[22px] leading-7 font-semibold">{at}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {rooms.find(({ name }) => name === at)!.beds.map((bed, i) => (
              <li key={bed} className="flex h-24 items-end rounded-2xl p-4 font-medium text-white" style={{ background: ['#0f766e', '#7e22ce', '#b45309'][i] }}>
                {bed}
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

Bu örnek ayrıca şunları kullanır: Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

768 px'in altında ve bağlantıların ad ile eylemlerin arasına sığmadığı her yerde, iki çizgisi telefonda çarpıya dönen bir düğmenin arkasında, tepeden gelen bir Sheet'e geçerler. Onları bir kez yazarsın. Eylemler çubukta kalır: telefonda yeri olmayanı `max-md:hidden` ile gizle, yalnızca panelde görünecek bir bağlantıyı da `md:hidden` ile diğerlerinin yanına koy.

### Yoldan çekilen bir şerit

```tsx
'use client'

import { useState } from 'react'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const issues = ['Night trains', 'Harbours', 'Borders']

const text = [
  'The 23:55 to Batumi leaves from the far platform, and everybody on it seems to know everybody else. Somebody has brought a watermelon. By Mtskheta it has been cut, and there is a slice of it on every knee in the carriage.',
  'You sleep in pieces. The train stops at stations that have a lamp, a bench and a dog, waits there for no reason that anybody can give, and goes on. At four the window is black, at five it is grey, and then all at once it is green and there are palms in it.',
  'Manana, who has worked this line for thirty-one years, wakes each compartment with tea and the same sentence: the sea is on the left. She has seen it, she says, about nine thousand times. She still looks.',
  'On the way back we took the day train. It is faster, it has screens, and nobody spoke to us at all.',
]

// A strip from side to side in place of the pill. Read down the page and it goes out of the way;
// scroll up a little, anywhere, and it is back. Tab into it brings it back too.
export default function Demo() {
  const [at, setAt] = useState(issues[0])
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The article">
        <GlassNavbar variant="bar" hideOnScroll skipTo="#slow-line">
          <GlassNavbarBrand href="#slow-line">Slow Line</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Slow Line">
            {issues.map((name) => (
              <GlassNavbarLink key={name} href="#slow-line" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction>Subscribe</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <article id="slow-line" className="mx-auto max-w-lg px-6 pt-8 pb-12">
          <div aria-hidden className="grid h-36 grid-cols-6 overflow-hidden rounded-2xl">
            {['#0b3b5c', '#0f766e', '#eab308', '#c2410c', '#be123c', '#4c1d95'].map((colour) => (
              <span key={colour} style={{ background: colour }} />
            ))}
          </div>
          <h3 className="mt-6 text-[28px] leading-9 font-semibold">The sea is on the left</h3>
          {text.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
              {paragraph}
            </p>
          ))}
        </article>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

`variant="bar"` boydan boya bir şerittir. `hideOnScroll` ile aşağı inerken sayfayı okura bırakır; yukarı ilk kaydırmada, Tab ona ulaşınca ve bir şeyi açık olduğu sürece geri gelir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `variant` | `'pill' \| 'bar'` | `'pill'` | Kenarlardan 12 px uzakta yüzen bir hap ya da boydan boya bir şerit. |
| `hideOnScroll` | `boolean` | `false` | Sayfa aşağı kayarken yoldan çekilir, yukarı çıkarken geri gelir. |
| `skipTo` | `string \| null` | `'#main'` | Çubuğu atlayan bağlantının gittiği yer; Tab'ın ilk durağıdır. `null` onu kaldırır. |
| `skipLabel` | `string` | `'Skip to content'` | O bağlantının sözcükleri. Sayfanın dilinde yaz. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Hangi cam, Card'daki gibi. Buzlu olan bağlantıları her sayfanın üstünde okunur tutar; kaydırınca daha çok buzlanan da odur. |
| `className` | `string` | — | Bütününün üzerinde: genişliği (varsayılan en çok 66rem), yeri (bir resmin üstünde `fixed`, bir banner'ın altında `top-14`), katmanı (`z-*`, varsayılan 40). |
| `GlassNavbarBrand href` | `string` | `'/'` | Adın gittiği yer. |
| `GlassNavbarLinks aria-label` | `string` | `'Main'` | Ekran okuyucunun bağlantılara verdiği ad. |
| `GlassNavbarLinks menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | Düğmenin ve panelinin adı; ve içindeki çarpınınki. |
| `GlassNavbarLink current` | `boolean` | `false` | Bulunulan sayfa odur: vurgunun altındadır. |
| `GlassNavbarAction variant` | `'quiet' \| 'solid'` | `'quiet'` | Yumuşak bir dolgu ya da sitenin asıl işi. Yalnız bir ikon `px-0` ve bir `aria-label` alır. |
| `GlassNavbarBrand / Link / Action asChild` | `boolean` | `false` | Onu kendi elemanına (bir router bağlantısına) koyar. Elemanın sınıfı ve `onClick`'i kalır. |
| `GlassNavbarActions …` | `div props` | — | Çubuğun sonunda, telefonda da duranlar. |

## Erişilebilirlik

- Adı olan bir `<nav>` ve bağlantı listesi taşıyan bir `<header>`; geçerli olan `aria-current="page"` taşır.
- Tab'ın ilk durağı, ulaşılınca görünen ve çubuğu atlayan bir bağlantıdır; odağı sayfanın içeriğine koyar.
- Panel bir `dialog`'dur: odak içeri girer ve düğmeye döner; Escape, çarpı, dışarı basmak ya da bir bağlantı onu kapatır.
- Hareketi azalt açıksa boyutunu hemen değiştirir, vurgu atlar ve yoldan çekilirken yalnızca solar. WebGL2 yoksa düz, buzlu bir çubuktur.

Source: https://liquidglasskit.vercel.app/tr/docs/navbar
