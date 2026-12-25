# GlassMarquee

> Sonu gelmeyen bir sıra: logolar, alıntılar, günün haberleri. İşaretçinin altında yavaşlar, bir butonla durdurulur, elle tutulup savrulabilir.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { AnchorIcon, BridgeIcon, Compass01Icon, FlowerIcon, KiteIcon, Moon02Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

const partners = [
  { name: 'Harbourline', icon: AnchorIcon },
  { name: 'Kite & Co', icon: KiteIcon },
  { name: 'Old Bridge', icon: BridgeIcon },
  { name: 'Northlight', icon: Moon02Icon },
  { name: 'Meadow', icon: FlowerIcon },
  { name: 'Compass Rose', icon: Compass01Icon },
  { name: 'Night Rail', icon: Train01Icon },
]

// Rest the pointer on the row: it slows down and stands, and gathers speed again as you leave. The button at
// its end stops it for good. The names are given once; the row repeats them as often as its width needs.
export default function Demo() {
  return (
    <GlassMarquee aria-label="Our partners" className="max-w-2xl text-neutral-700 dark:text-neutral-300">
      {partners.map(({ name, icon }) => (
        <span key={name} className="flex items-center gap-2.5 text-xl font-semibold tracking-tight whitespace-nowrap">
          <HugeiconsIcon icon={icon} className="size-6" strokeWidth={2} />
          {name}
        </span>
      ))}
    </GlassMarquee>
  )
}
```

**Şunun için**

- Hepsini görmenin şart olmadığı, aynı türden birçok küçük şey: iş ortakları, basın, misafirlerin söyledikleri.
- Bir tanıtım sayfasında, bir şey istemeden canlı görünmesi gereken bir yer.

**Şunun için değil**

- Okunması ya da bulunması gereken her şey: bakarken gider. Scroll Area ya da düz bir liste kullan.
- Herkesin görmesi gereken haber: Banner kullan.
- Küçük bir cam hapın içinde akan sözcükler: o Badge'dir.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marquee.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Kullanım

```tsx
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

<GlassMarquee aria-label="Our partners">
  {partners.map((partner) => <Logo key={partner.id} {...partner} />)}
</GlassMarquee>

<GlassMarquee draggable speed={24} direction="end" contentClassName="gap-4 items-stretch">
  {quotes.map((quote) => <Quote key={quote.id} {...quote} />)}
</GlassMarquee>
```

Her şeyi bir kez ver. Onları ölçer ve sırayı genişliğinin gerektirdiği kadar yineler; bir resim gelince ya da pencere değişince yeniden. `speed` saniyede px'tir; uzun bir sıra da kısa bir sıra da aynı hızda akar. Onu tarayıcı, sayfanın kendi iş parçacığının dışında yürütür; kitin motoru yalnızca hız değişirken çalışır. Akan şeyi sade tut: sıradaki bir cam her karede, her yinelemede bir kez daha çizilir. Butonu ve Scroll Area için UI SDK'nın paketlerini gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`); kurulum komutu ekler.

## Örnekler

### Elle tutulan iki sıra

```tsx
'use client'

import { useState } from 'react'

import { BUTTON_SQUARE, GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { Glyph, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const quotes = [
  { name: 'Nino', from: 'Tbilisi', text: 'We were in Batumi before the coffee was cold.' },
  { name: 'Mateo', from: 'Oaxaca', text: 'Changed the date twice, never had to call anyone.' },
  { name: 'Aylin', from: 'Izmir', text: 'The room looked like its picture. That is rare.' },
  { name: 'Tomasz', from: 'Gdańsk', text: 'Two bikes, one dog, no questions asked.' },
  { name: 'Hana', from: 'Kyoto', text: 'The night train is the best hotel I have slept in.' },
  { name: 'Kwame', from: 'Accra', text: 'My mother booked it herself. She is eighty-one.' },
]

function Quote({ name, from, text }: (typeof quotes)[number]) {
  return (
    <figure className={`flex w-64 flex-col justify-between gap-3 rounded-[20px] p-4 text-sm leading-5 ${PLATE} ${INK}`}>
      <blockquote className="text-pretty">{text}</blockquote>
      <figcaption className={QUIET}>
        {name}, {from}
      </figcaption>
    </figure>
  )
}

// Two rows, one against the other. Take one by hand and throw it: it glides on, slows, and falls back into its
// own pace. What runs is a plate and no glass, which would be drawn anew on every frame. One button stops both: `paused` is yours, and `pauseLabel={null}` leaves out the rows' own.
export default function Demo() {
  const [paused, setPaused] = useState(false)
  const row = { draggable: true, paused, pauseLabel: null, contentClassName: 'gap-3 items-stretch' }
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <GlassMarquee aria-label="What guests say" {...row}>
        {quotes.slice(0, 3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      <GlassMarquee aria-label="More of what guests say" direction="end" speed={28} {...row}>
        {quotes.slice(3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      {/* (Under reduced motion nothing runs, and there is nothing to stop.) */}
      <GlassButton size="sm" aria-label={paused ? 'Play' : 'Pause'} className={`${BUTTON_SQUARE.sm} motion-reduce:hidden`} onClick={() => setPaused(!paused)}>
        <Glyph name={paused ? 'play' : 'pause'} strokeWidth={2.4} />
      </GlassButton>
    </div>
  )
}
```

`draggable` ile eli izler, iki yönden hangisine savrulursa savrulsun süzülür ve kendi temposuna döner. Sürüklemek, altındaki şeye basmak sayılmaz. Dokunmatik ekranda yukarı ya da aşağı giden parmak yine sayfayı kaydırır. İki sıra tek buton ister: `paused` değerini kendin tut, onlarınkini `pauseLabel={null}` ile kaldır.

### Bir sütun

```tsx
'use client'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { FOCUS_INSIDE, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const bookings = [
  { name: 'Ines', place: 'Harbour room', when: '12 June', color: '#0a84ff' },
  { name: 'Davit', place: 'Under the roof', when: '14 June', color: '#ff6b3d' },
  { name: 'Mei', place: 'Garden room', when: '14 June', color: '#30a46c' },
  { name: 'Omar', place: 'The corner', when: '19 June', color: '#8e4ec6' },
  { name: 'Freya', place: 'Old kitchen', when: '21 June', color: '#e5484d' },
]

// The same on end: a column that runs up. It has a height of its own (`h-80` here), and with only five rows
// in it still no end. Tab goes to each name once, and brings it into sight.
export default function Demo() {
  return (
    <GlassMarquee orientation="vertical" speed={24} aria-label="Booked today" className="h-80 w-72" contentClassName="gap-2">
      {bookings.map(({ name, place, when, color }) => (
        <a
          key={name}
          href={`#${name.toLowerCase()}`}
          onClick={(event) => event.preventDefault()}
          className={`flex items-center gap-3 rounded-[20px] p-3 text-sm leading-5 ${PLATE} ${INK} ${FOCUS_INSIDE}`}
        >
          <span aria-hidden className="size-9 shrink-0 rounded-full" style={{ background: color }} />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{place}</span>
            <span className={`block ${QUIET}`}>
              {name}, from {when}
            </span>
          </span>
        </a>
      ))}
    </GlassMarquee>
  )
}
```

`orientation="vertical"` yukarı, `direction="end"` ile aşağı akar. Bir yüksekliğe ihtiyacı vardır: `className` başka bir şey söylemedikçe 20rem. İçindekiler bağlantı olabilir: Tab her birine bir kez gider, sütun durur ve odaktaki, solan kenardan uzağa gelir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Akan şeyler, her biri bir kez. |
| `speed` | `number` | `40` | Hızı, saniyede px. |
| `direction` | `'start' \| 'end'` | `'start'` | Nereye aktığı: satırın başına (sola ya da yukarı) ya da sonuna. Yazı yönüyle birlikte döner. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Bir satır ya da bir sütun. |
| `draggable` | `boolean` | `false` | Elle tutulup savrulabilir. |
| `edges` | `'fade' \| 'none'` | `'fade'` | İki ucu: solar ya da kesilir. |
| `paused / defaultPaused` | `boolean` | `false` | Durup durmadığı: senin tuttuğun ya da başladığı değer. |
| `onPausedChange` | `(paused: boolean) => void` | — | Butonuna basılınca çalışır. İşaretçi ve odak onu yalnızca bekletir. |
| `pauseLabel / playLabel` | `string \| null / string` | `'Pause' / 'Play'` | Butonun erişilebilir adı, sayfanın dilinde. `null` butonu kaldırır: o zaman kendi butonunu getir. |
| `className` | `string` | — | Kutunun üzerinde: genişliği ve bir sütunun yüksekliği (varsayılan 20rem). |
| `contentClassName` | `string` | — | Akan şeyin üzerinde: aralık (varsayılan `gap-10`) ve hizalama (`items-*`). |
| `aria-label / aria-labelledby` | `string` | — | Ona ekran okuyucu için ad verir: o zaman bir bölge olur. |

## Erişilebilirlik

- Beş saniyeden uzun süre kendi kendine hareket eden bir şeyi durdurmanın bir yolu olmalıdır (WCAG 2.2.2) ve parmak, işaretçi gibi üstünde bekleyemez: buton bu yüzden hep oradadır.
- Bir kez okunur, Tab ile bir kez geçilir. Yinelemeler ekran okuyucudan gizlidir ve Tab onlarda durmaz; ama birine basmak sayılır.
- Hareketi azalt açıksa duran ve kaydırılan bir sıradır; bir kez ve butonsuz: bir Scroll Area. WebGL2 yoksa bir anda başlar ve durur.

Source: https://liquidglasskit.vercel.app/tr/docs/marquee
