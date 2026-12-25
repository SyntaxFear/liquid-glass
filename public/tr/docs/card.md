# GlassCard

> Buzlu ya da berrak camdan bir kart. İçeriğin üstünde durur; cam arkasındakine göre kendini ayarlar, yazı okunur kalır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CloudIcon, NavigationIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type CSSProperties } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'

// Two rows of colour slide behind two cards, and the rims bend them as they pass. The rows
// move, so the cards are `live`: they repaint what is behind them every frame.
const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']

function Row({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length])
  return (
    // Two identical halves slide by exactly one half, on the kit's own marquee (it stops under reduced motion).
    <div
      data-glass-marquee
      className="flex w-max"
      style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

// The rows fade in at both sides through a mask: an SVG ramp, clear at the edges and solid
// from 10% in, stretched over the whole width (narrow enough to stay clear of the cards).
const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`
const fade: CSSProperties = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

/** Today, read after mount so a prerendered page doesn't freeze the day it was built. */
function useToday() {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  return today
}

export default function Demo() {
  const today = useToday()
  const events = [
    { title: 'Design review', note: '10:00 · Studio', colour: '#0a84ff' },
    { title: 'Team standup', note: '14:30 · Room 4', colour: '#ff6b3d' },
  ]
  return (
    // Where the two cards do not fit side by side (a phone), only the first one shows, centred on the two rows.
    // The rows run from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="@container relative flex w-full items-center justify-center gap-5 py-14">
      <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={fade}>
        <Row shift={0} seconds={40} />
        <Row shift={3} seconds={48} reverse />
      </div>

      <GlassCard live className="flex size-44 flex-col justify-between p-4">
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            Istanbul
            <HugeiconsIcon icon={NavigationIcon} className="size-2.5 fill-current" />
          </p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <HugeiconsIcon icon={CloudIcon} className="mb-1 size-4 fill-current" />
          <p>Cloudy</p>
          <p className="opacity-80">H:19° L:15°</p>
        </div>
      </GlassCard>

      <GlassCard live className="hidden h-44 w-64 flex-col justify-between p-5 @min-[452px]:flex">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">{today ? today.toLocaleDateString(undefined, { weekday: 'long' }) : 'Today'}</p>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{today?.getDate()}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {events.map((e) => (
            <li key={e.title} className="flex items-stretch gap-2.5">
              <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }} />
              <span>
                <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                <span className="block text-[11px] font-medium opacity-80">{e.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  )
}
```

## Dene

Canlı dene: https://liquidglasskit.vercel.app/tr/docs/card#playground

**Şunun için**

- Renk, görsel ya da hareket üstünde küçük bir içerik yüzeyi: bir widget, çalan parça kartı, bir özet.
- Arkalarında kalanın tasarımın parçası olduğu bir ya da iki kart.

**Şunun için değil**

- Uzun metin ve formlar: arka plan görünür. Aşağıdaki GlassPanel'i kullan.
- Düz bir zemindeki kart: bükülecek bir şey yok.
- Tıklanan tek bir eylem: GlassButton kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Scroll Area ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-area.json
```

## Kullanım

```tsx
import { GlassCard } from '@/components/liquid-glass/glass-card'

<GlassCard className="w-64 p-5">
  <p className="font-semibold">Wednesday</p>
  <p className="text-sm opacity-60">Design review · 10:00</p>
</GlassCard>

// Something moves behind it: repaint what it bends every frame.
<GlassCard live className="size-44 p-4">…</GlassCard>

// Clear glass: sharp, bent at the rim.
<GlassCard surface="clear" className="w-64 p-5">…</GlassCard>

// Frostier, and coloured. The colour's opacity is its strength.
<GlassCard tintAmount="tinted" tintColor="#0088ff40" className="w-64 p-5">…</GlassCard>
```

## Örnekler

### Bir duvar kâğıdının üstünde widget'lar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { FlameIcon, HeadphonesIcon, SmartWatch01Icon, SmartphoneIcon } from '@hugeicons/core-free-icons'

import { GlassCard } from '@/components/liquid-glass/glass-card'

// A home screen of widgets over a still wallpaper: bands of colour and three hard-edged discs,
// all plain CSS, and the rims bend them. Nothing moves behind the cards, so they need no
// `live`: like every glass in the kit, they repaint only when something changes, and stop
// drawing at rest.
const wallpaper = 'linear-gradient(155deg, #0a84ff 0 24%, #5e5ce6 24% 46%, #bf5af2 46% 66%, #ff375f 66% 84%, #ff9f0a 84%)'

/** A progress ring in plain CSS: a conic gradient with its middle masked out. */
function Ring({ value, colour }: { value: number; colour: string }) {
  const hole = 'radial-gradient(farthest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))'
  return (
    <span
      role="img"
      aria-label={`${Math.round(value * 100)}%`}
      className="block aspect-square rounded-full"
      style={{
        background: `conic-gradient(${colour} ${value * 100}%, color-mix(in srgb, ${colour} 22%, transparent) 0)`,
        maskImage: hole,
        WebkitMaskImage: hole,
      }}
    />
  )
}

const move = { done: 420, goal: 600 }
const devices = [
  { name: 'Phone', level: 82, icon: SmartphoneIcon },
  { name: 'Earbuds', level: 64, icon: HeadphonesIcon },
  { name: 'Watch', level: 18, icon: SmartWatch01Icon },
]
const track = { title: 'Slow Liquid', artist: 'Glasswork', played: 0.38, elapsed: '1:12', left: '-2:04' }

export default function Demo() {
  return (
    <div className="relative flex w-full max-w-2xl justify-center overflow-hidden rounded-3xl px-3 py-10 sm:px-5 sm:py-16" style={{ background: wallpaper }}>
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-10 left-[8%] size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-[38%] right-[6%] size-56 rounded-full bg-[#30d158]" />
        <span className="absolute -bottom-16 left-[22%] size-48 rounded-full bg-white" />
      </div>

      <div className="relative grid w-full max-w-[316px] grid-cols-2 gap-3 sm:max-w-[372px] sm:gap-5">
        {/* Activity: one ring, one number. */}
        <GlassCard className="flex aspect-square flex-col justify-between p-3 sm:p-4">
          <span className="relative w-12 sm:w-[72px]">
            <Ring value={move.done / move.goal} colour="#ff375f" />
            <HugeiconsIcon icon={FlameIcon} className="absolute inset-0 m-auto size-4 fill-current text-[#ff375f] sm:size-5" />
          </span>
          <div>
            <p className="text-[20px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[26px]">
              {move.done}
              <span className="opacity-50">/{move.goal}</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-wide whitespace-nowrap text-[#ff375f] uppercase sm:text-[11px]">Move · kcal</p>
          </div>
        </GlassCard>

        {/* Batteries: a level for each device. */}
        <GlassCard className="flex aspect-square flex-col justify-between p-3 sm:p-4">
          {devices.map(({ name, level, icon }) => (
            <div key={name}>
              <p className="flex items-center gap-1 text-[11px] leading-none font-semibold sm:gap-1.5 sm:text-[12px]">
                <HugeiconsIcon icon={icon} className="size-3.5 shrink-0" />
                <span className="flex-1">{name}</span>
                <span className="tabular-nums opacity-60">{level}%</span>
              </p>
              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-current/15">
                <span className="block h-full rounded-full" style={{ width: `${level}%`, background: level > 20 ? '#30d158' : '#ff375f' }} />
              </span>
            </div>
          ))}
        </GlassCard>

        {/* Now playing: the cover, the track, and how far in. */}
        <GlassCard className="col-span-2 flex items-center gap-3.5 p-3.5 sm:gap-5 sm:p-5">
          <span
            aria-hidden
            className="size-[72px] shrink-0 rounded-2xl sm:size-[104px]"
            style={{ background: 'radial-gradient(circle at 30% 30%, #ffd60a 0 22%, transparent 23%), linear-gradient(135deg, #ff375f, #5e5ce6)' }}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Now playing</p>
            <p className="mt-1 truncate text-[17px] leading-tight font-semibold tracking-[-0.01em]">{track.title}</p>
            <p className="truncate text-[13px] font-medium opacity-60">{track.artist}</p>
            <span className="mt-3 block h-1 overflow-hidden rounded-full bg-current/15">
              <span className="block h-full rounded-full bg-current" style={{ width: `${track.played * 100}%` }} />
            </span>
            <p className="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums opacity-60">
              <span>{track.elapsed}</span>
              <span>{track.left}</span>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
```

Buradaki duvar kâğıdı gibi durağan bir zeminin üstünde kartın `live`a ihtiyacı yok. Setteki her cam gibi yalnız bir şey değişince yeniden boyanır, dururken hiçbir şey çizmez. `live`ı yalnız kartın arkasında bir şey hareket ediyorsa aç (yukarıdaki renk sıraları gibi): kart o zaman ekranda kaldığı sürece her kare çizer.

Kart varsayılan olarak `frosted`: arkasındaki bulanıklaşır ve beyaza, koyu sayfada siyaha doğru çekilir. `tintAmount` bunu artırır ya da azaltır. `surface="clear"` hiç buz taşımaz: sayfa keskin görünür, kenarda bükülür ve orada renklerine ayrılır. İkisi de arkasındakine göre kendini ayarlar. Buzlu cam yazının üstünde düzleşir ve gölgesi derinleşir; berrak cam parlak ya da kalabalık içeriğin üstünde biraz koyulaşıp bulanıklaşır, kartın yazısı da buna uyup açık ya da koyu olur (`data-glass-tone`). `adaptive={false}` bunu kapatır. `tintColor` iki camı da renklendirir; renk ne kadar opaksa o kadar güçlü. İki malzeme, sayıları ve uyum biçimleri açık kaynak `unzoid/liquid-glass` projesinden (MIT) taşındı. `surface="liquid"` kitin kendi kartıdır; `tint`, `blur` ve `optics` ile ayarlanır. Kart imlecin altında sabit kalır: içerik tutar, şişmez. Boyut ve iç boşluk senin sınıflarından gelir; cam kartın köşelerini alır: varsayılan `rounded-[28px]`, değiştirmek için herhangi bir `rounded-*` sınıfı. Opak bir kart için `material="tinted"` ile bir `bg-*` sınıfı kullan.

## Sayfanın içeriğinin altında: GlassPanel

Kart yüzer, panel sayfaya yaslanır. Bir tabloyu, listeyi, panoyu ya da formu Card ile birlikte gelen `GlassPanel`'in üstüne koy: satır satır yazı okunacak kadar buzlu, ince tek bir çizgisi olan, neredeyse gölgesiz bir cam. Üstünde kaç satır olursa olsun tek panel kullan; bir satırda basılan şey için `GlassSoftButton` al. Başka bir camın, bir dialogun, kartın ya da panelin içinde kendi camı olmaz, sakin bir dolguya dönüşür. Kayan kutu asla o değildir, yoksa camı da kayıp gider: içine bir `GlassScrollArea` ya da kendi kutunu koy. Çok büyük olanı, 2400 px'ten uzunu ya da 3 milyon px²'den genişi, her panelin camı çizilene kadar taşıdığı CSS buzunda kalır.

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

<GlassPanel className="p-5">
  <h2 className="font-semibold">This week</h2>
  <p className="text-sm opacity-70">Three trips, one still open.</p>
</GlassPanel>

// A long list: the panel stands still, what is in it scrolls.
<GlassPanel className="overflow-clip">
  <GlassScrollArea className="h-80">…</GlassScrollArea>
</GlassPanel>
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Kartın içeriği. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear arkasında kalanı büker; tinted arka plan rengini kullanır. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Hangi cam: sütlü `frosted`; keskin ve kenarında bükülen `clear`; kitin kendi camı `liquid`; ya da berrak kenarlı buzlu `hybrid`. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `frosted`; `tint`, `blur` ya da `optics` verirsen `liquid`. |
| `tintAmount` | `'clear' \| 'default' \| 'tinted' \| number` | `'default'` | Yalnız `frosted`: malzemenin ne kadar yoğun olduğu, 0 (`clear`) ile 1 (`tinted`) arası. |
| `tintColor` | `string` | — | `frosted` ve `clear`: camı renklendirir. Herhangi bir CSS rengi; opaklığı gücüdür (`#0088ff40` az, `#0088ffb3` çok). |
| `adaptive` | `boolean` | `true` | `frosted` ve `clear`: cam arkasındakine göre kendini ayarlar, yazın okunur kalır. |
| `tint` | `number` | `0.85 / 0.62` | Yalnız `liquid`: renk tonunun arkayı ne kadar örttüğü (0–1): açık sayfada beyaz (0.85), koyu sayfada koyu gri (0.62). Verdiğin değer ikisine de uygulanır. |
| `blur` | `number` | `3` | Yalnız `liquid`: arkanın ne kadar buzlandığı, CSS `blur()` gibi px. `0` keskin gösterir. |
| `live` | `boolean` | `false` | Kartın arkasında hareket eden içerik için arkayı her karede yeniden boya. |
| `slack` | `number \| { x?, y?, fixedWidth? }` | `0` | Duran bir sayfanın üstünde hareket eden kart için: sayfanın resmini kendinden kaç px geniş aldığı; böylece giderken tek bir resimden okur. |
| `className` | `string` | — | Boyut, iç boşluk, köşeler (`rounded-*`) ve renkli camda renk (`bg-*`). |
| `…rest` | `div attributes` | — | `<div>`'e aktarılır (`role`, `aria-label`, `onClick`…). |
| `GlassPanel live` | `boolean` | `false` | Arkasında hareket eden bir şey varsa orayı her karede yeniden boya. |
| `GlassPanel slack` | `number \| { x?, y?, fixedWidth? }` | `0` | Sayfa dururken hareket eden ya da katlanan bir panel için: sayfanın resmini kendinden kaç px geniş aldığı. |
| `GlassPanel className` | `string` | — | Boyutu, iç boşluğu, köşeleri (varsayılan 20 px) ve yeri (`sticky`, `absolute`). Diğer her prop `<div>`'e gider. |

## Erişilebilirlik

- Sade bir `<div>`: kart tek bir şeyi temsil ediyorsa adlandır (`role="group"` ve bir `aria-label`).
- Cam tuvali `aria-hidden`; yalnız senin içeriğin okunur.
- Arkasında hareket eden içerik hareketi azalt tercihine uymalı: yukarıdaki sıralar durur.

Source: https://liquidglasskit.vercel.app/tr/docs/card
