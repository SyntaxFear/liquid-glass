# sweepPage

> Bir renk dalgasının ardında dönen sayfa: iş bitince sayfa dalganın kalkacağı yere doğru biraz çekilir, ekrandan bir dalga geçer, geçtiği yerde sayfayı büker, bulandırır ve rengini kenarlarda bırakır; sıradaki sayfa onun ardında durur. Nereden geleceğini ve renklerini sen seçersin.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

// The wave's four colours, from the back of it to its front: deep, vivid, light, pale.
const GREEN = ['#009646', '#35ba00', '#8ceb5a', '#c4ff78']

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page waits as it is while the payment runs; when it is done the button lands its
// success (the glass swells and turns green, a check draws itself in), the page is drawn a little
// towards it and a wave of colour opens from under it over the whole screen, with the next page
// behind it.
// The button is a GlassActionButton with `sweep`: its own action is the work the page waits on (a
// timer stands in for the request here) and `change` is what turns the page. It runs inside a
// view transition, so the new page has to be there when it returns: the button flushes the update.
// `from: 'center'` is a ring out of the button; leave it out for a wave from the top of the screen.
// `colors` makes the wave green, as the button turns: that green is the button's own class, read
// from its `data-state`. `icon` is the droplet's arrow, pointing up here.
// The button takes no second press until the turn is over: the sweep sees to that. Where nothing
// can play (reduced motion, no WebGL, no view transitions) the page just turns.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  // Changed to hand the button back: its droplet splits off again and the label morphs back.
  const [order, setOrder] = useState(0)
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-6 text-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {/* As tall above the button as below it, so the button stays in the middle of the grid. */}
      <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">{paid ? 'Paid' : '$48.00'}</p>
      <GlassActionButton
        resetKey={order}
        size="lg"
        material="tinted"
        className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
        pendingLabel="Paying"
        successLabel="Paid"
        onAction={() => new Promise((done) => setTimeout(done, 600))}
        icon={<HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />}
        sweep={{ from: 'center', colors: GREEN, change: () => setPaid(true) }}
      >
        Pay now
      </GlassActionButton>
      <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">
        {paid ? (
          <button
            type="button"
            onClick={() => {
              setPaid(false)
              setOrder((n) => n + 1)
            }}
            className="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
          >
            Back to the order
          </button>
        ) : (
          'Two tickets, Friday at 20:00'
        )}
      </p>
    </div>
  )
}
```

**Şunun için**

- Ekrandaki her şeyi değiştiren tek adım: giriş yapmak, ödemek, ürünü tanıtım sayfasından açmak.
- Önce bir şeyi beklemesi gereken sayfa (yüklenen bir rota, bir istek): bükülme bekleyiştir, bekleyiş bitince dalga yola çıkar.
- Bir Slide to Confirm'ün sonu: topuz daha çekilirken sayfa bükülmeye başlar (`pullPage`).

**Şunun için değil**

- Her bağlantı ve her sekme: iki saniyeliğine bütün ekranı alır. Sıradan gezinme yalnızca gezinir.
- Sayfanın bir parçasını değiştiren şeyler: Dialog, Popover ya da Accordion olduğu yerde açılır.
- Kimsenin istemediği haber: o Toast'tur. Onda da sayfa aynı biçimde bükülür, ama aynı sayfa olarak kalır.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sweep.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Action Button, Button, Slide to Confirm, Tabs ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-button.json https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/slide-to-confirm.json https://liquidglasskit.vercel.app/r/tabs.json
```

> Sweep paket istemez ve bir React bileşeni değildir: çağırdığın bir fonksiyondur. Dönüş bir görünüm geçişidir (View Transitions API); dalga ve bükülme WebGL ile çizilir. Bunlardan biri yoksa ya da hareketi azalt açıksa `sweepPage` hiçbir şey oynatmaz ve `false` döndürür: örneklerdeki gibi sayfayı kendin çevir. Kendi CSS'ini getirir; ilk dönüşte sayfaya eklenir.

## Kullanım

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

function open(button: Element) {
  const work = router.preloadRoute({ to: '/app' })      // what the page waits on
  const change = () => router.navigate({ to: '/app' })  // what turns it
  // false: nothing plays here (reduced motion, no WebGL, no view transitions).
  if (!sweepPage({ ...sweepFrom(button), work, change })) work.then(change)
}

<GlassButton onClick={(event) => open(event.currentTarget)}>Open the app</GlassButton>
```

`sweepFrom(control)`, dönüşe basılan kontrolden gerekenleri verir: dalganın geleceği yer (ekranın o kenarında kontrolle aynı hizadaki yer; halkada kontrolün kendisi) ve kontrolün kendisi; kontrol olduğu gibi, canlı bırakılır. `work`, sayfanın beklediği bir promise'tir; sayfa onu olduğu gibi bekler: sonuçlanana kadar hiçbir şey kıpırdamaz. Sonra `change` çalışır, bir görünüm geçişinin içinde: ne yaparsa yapsın (bir gezinme, `flushSync` ile hemen işlenen bir durum güncellemesi), döndüğünde ya da sonuçlandığında yeni sayfa orada olmalıdır. Dalga bir an toplanır, sayfayı kalkacağı yere doğru biraz çeker ve geçer; eski sayfa hâlâ önünde, yenisi ardındadır. Dalganın ön kenarı ekrandan çıkar çıkmaz yeni sayfa basışları alır; bir basış, bir kaydırma ya da bir tuş dönüşü hemen bitirir. Aynı anda tek bir dönüş oynar ve basılan şey, dönüş bitene kadar ikinci bir basış almaz (o süre boyunca `inert` olur). Başarısız olan bir `work`, sayfayı çevirmeden bırakır.

## Geldiği yer ve renkleri

`from`, dalganın geldiği yerdir: `top` (varsayılan), `bottom`, `left` ya da `right` o kenardan ekranı geçen bir cephe gönderir; `center` ise kontrolün altından açılan bir halkadır: dalga kontrolün üstünden değil çevresinden geçer ve halka onu geride bırakana kadar kontrol önde kalır. Dalga kalkmadan önce sayfayı biraz o yere doğru çeker. `colors`, kendi dört rengindir (hex); `null` kitin kendi paletidir (camgöbeği, mavi, çivit, mor). Dalga dört rengin içinden geçer; renkler arkasından önüne doğru okunur: koyu, canlı, açık, soluk. Soluk olan cephenin önünde gider, koyu olan ardından gelir. Bunları tek bir çağrıya ver ya da her dönüşün varsayılanlarını okuduğu `SWEEP` nesnesinde bütün uygulama için bir kez ayarla. Aşağıda seç ve oynat: bir takım dört rengi doldurur, dördünün her biri de değiştirilebilir. Gördüğün, butonun altındaki çağrının verdiğidir.

### Bir kenar ve dört renk seç, sonra oynat

```tsx
'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

// Sets of four to start from, each read from the back of the wave to its front.
// `null` is the kit's own palette.
const SETS: { name: string; colors: string[] | null }[] = [
  { name: 'Kit', colors: null },
  { name: 'Green', colors: ['#0d4d1e', '#3fae2a', '#86d44a', '#e4f5dc'] },
  { name: 'Ocean', colors: ['#18c8ff', '#2f6bff', '#5b3dff', '#19e0c4'] },
  { name: 'Sunset', colors: ['#ffc233', '#ff7a2f', '#ff3d6e', '#b45cff'] },
  { name: 'Candy', colors: ['#ff5ac8', '#ffc233', '#30d5ff', '#8a5cff'] },
  { name: 'Mono', colors: ['#f0f0f5', '#b9bcc8', '#f0f0f5', '#8f93a3'] },
]
/** What the four fields show while the kit's palette is on: its own colours, near enough. */
const KIT = ['#35d6f2', '#2f7dff', '#5a4bff', '#9a4dff']
const same = (a: string[] | null, b: string[] | null) => (a && b ? a.join() === b.join() : a === b)

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Choose where the wave comes from and what it is coloured with, then play it: what you see is
// what `from` and `colors` give you. The wave bends and blurs the page as it passes and leaves its
// colour on the edges. A side of the screen sends a front across it; Button (`center`) opens a
// ring from under the button. Before it leaves, the wave draws the page a little towards that place.
// A set fills the four colours, and each of the four can be changed: they are read from the back
// of the wave to its front (deep, vivid, light, pale). Kit is the kit's own palette
// (`colors: null`).
// The line under the button is the call as it stands, ready to copy.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [from, setFrom] = useState<SweepFrom>('top')
  const [colors, setColors] = useState(SETS[2].colors)
  const [turned, setTurned] = useState(false)
  const turning = useRef(false)

  const play = (button: Element) => {
    if (turning.current) return
    turning.current = true
    const work = new Promise((done) => setTimeout(done, 300))
    const change = () => {
      turning.current = false
      flushSync(() => setTurned((was) => !was))
    }
    if (!sweepPage({ ...sweepFrom(button, from), colors, work, change })) work.then(change)
  }

  return (
    // Three rows, the outer two as tall as each other: the button stays in the middle of the grid.
    <div className="relative isolate grid h-[27rem] w-full max-w-xl grid-cols-1 grid-rows-[1fr_auto_1fr] justify-items-center text-neutral-900 dark:text-white">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col items-center justify-end gap-3 pb-6">
        <GlassTabs
          aria-label="Where the wave comes from"
          size="sm"
          value={from}
          onValueChange={setFrom}
          options={[
            { value: 'top', label: 'Top' },
            { value: 'bottom', label: 'Bottom' },
            { value: 'left', label: 'Left' },
            { value: 'right', label: 'Right' },
            { value: 'center', label: 'Button' },
          ]}
        />
        <div role="group" aria-label="Colours" className="flex max-w-[13rem] flex-wrap justify-center gap-1 sm:max-w-none">
          {SETS.map((set) => {
            const on = same(colors, set.colors)
            return (
              <button
                key={set.name}
                type="button"
                aria-pressed={on}
                onClick={() => setColors(set.colors)}
                className={`h-7 rounded-full px-3 text-xs font-medium transition-colors ${on ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'bg-black/[0.05] text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-400 dark:hover:text-white'}`}
              >
                {set.name}
              </button>
            )
          })}
        </div>
        {/* The four colours of the wave, from its back to its front. Each can be changed. */}
        <div className="flex h-9 items-center gap-2">
          {(colors ?? KIT).map((color, i) => (
            <input
              key={i}
              type="color"
              aria-label={`Colour ${i + 1}`}
              value={color}
              onChange={(event) => setColors((colors ?? KIT).map((was, j) => (j === i ? event.target.value : was)))}
              className="size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
            />
          ))}
        </div>
      </div>
      <GlassButton size="lg" onClick={(event) => play(event.currentTarget)}>
        {turned ? 'Play it back' : 'Play'}
      </GlassButton>
      <div className="flex flex-col items-center gap-3 px-4 pt-6 text-center">
        <p className="text-sm font-medium">{turned ? 'Page two' : 'Page one'}</p>
        <code className="max-w-full font-mono text-xs break-words text-neutral-600 dark:text-neutral-400">
          sweepPage({'{'} ...sweepFrom(button, '{from}'), colors: {colors ? `['${colors.join("', '")}']` : 'null'}, work, change {'}'})
        </code>
      </div>
    </div>
  )
}
```

```tsx
import { SWEEP, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

// From the back of the wake to its front: deep, vivid, light, pale.
const GREEN = ['#0d4d1e', '#3fae2a', '#86d44a', '#e4f5dc']

// For one call:
sweepPage({ ...sweepFrom(button, 'left'), colors: GREEN, work, change })

// Or once, for every sweep in the app:
SWEEP.from = 'left'
SWEEP.colors = GREEN
```

## Bir kaydırmanın ardından

Bir Slide to Confirm onaylanmadan önce çekilir ve sayfa bu çekişle birlikte bükülebilir: `pullPage(slider)`, topuz ilerledikçe sayfayı biraz içe çeker, topuz erken bırakılırsa onunla birlikte geri verir. Kaydırmanın `onConfirm`'ünde çağrılan `sweepPage`, sayfayı kaydırmanın bıraktığı yerden devralır. Ona kaydırmanın kendisini ver: `data-glass-value` taşıyan elemanı. Kaydırmanın çevresinde `data-sweep-keep` ile işaretli bir kutu varsa sayfa yalnızca rayın değil o kutunun etrafında bükülür: tutulan topuzun gölgesi rayın dışına düşer ve sayfanın resmi onu orada keserdi. Resim, kutunun iç boşluğu boyunca (dördünün en darı kadar) kenardan içeri doğru söner; böylece camın o boşluğa düşürdüğü şey, başarıyla biten topuzun ışığı da, onunla birlikte söner ve hiçbir zaman bir çizgide kesilmez. Kontrolün üstünde kendi kendine hareket eden bir şey (kayan bir yazı) `data-sweep-above` ile işaretlenir; bükülme ona varmadan durur.

```tsx
import { useEffect, useRef } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

const slide = useRef<HTMLDivElement>(null)
const slider = () => slide.current?.querySelector('[data-glass-value]')

// The page leans in as the thumb is pulled. What it returns stops it.
useEffect(() => {
  const control = slider()
  if (control) return pullPage(control)
}, [])

const open = () => {
  const work = router.preloadRoute({ to: '/app' })
  const change = () => router.navigate({ to: '/app' })
  const control = slider()
  if (!control || !sweepPage({ ...sweepFrom(control), work, change })) work.then(change)
  return work  // the slide shows its spinner until then
}

// Room for the thumb's shadow: the page leans in around this box.
<div ref={slide} data-sweep-keep="" className="rounded-[80px] px-8 pt-3 pb-16">
  <GlassSlideToConfirm onConfirm={open}>Slide to open</GlassSlideToConfirm>
</div>
```

## Sayılar

Ekrandan geçen şey bir dalgadır (`SWEEP.look`, `'wave'`): cephesi boyunca sayfayı büker ve bulandırır, önüne parçacıklar saçar, rengini ekranın kenarlarında bırakır; hemen ardındaki yeni sayfa sayfanın kendisidir. Bu, Jakub Antalik'in Distortion Waves'idir (libraries.dev/waves, MIT); iki dosyası olduğu gibi kite alındı (`glass-wave-model.ts`, `glass-wave-renderer.ts`). Kendi sayıları, türünün varsayılanlarının üstüne `SWEEP.wave` içine yazılır; `SWEEP.letGo` de dalga çıkarken sayfanın ne kadar sürede bırakıldığıdır. Açık sayfada paketin açık zemin görünümünü alır (daha soluk renk, daha hafif bulanıklık, siyaha yakın çizgi ve parçacıklar); karar, dalga kalkarken sayfanın kendi rengine göre verilir. Ekranın bir kenarından gelen dalga önce o kenarda toplanır (sayfa oraya çekilir, ışık ve parçacıklar oraya koşar) ve ondan önce sayfa içe bükülmez; bir kontrolün altından çıkan halka bükülmeyi ve vuruşu korur, hemen kalkar. WebGL2 yoksa onun yerine ondan önceki bant oynar. Dönüşün geri kalan her şeyi `SWEEP` üzerindeki bir sayıdır ve her dönüş başlarken okunur: sayfanın ne kadar sürede büküldüğü (`gather`), beklerken ne kadar içeride durduğu ve vuruşun onu nereye götürdüğü (`hold`, `strike`), kontrolden çıkan dalga (`ripple`, `rippleRun`), sayfanın bırakılma ve bandın geçiş süresi (`release`, `run`), bandın darlığı ve kavisi (`tight`, `curve`), açık ve koyu sayfadaki parlaklığı (`brightness`, `dim`), kendi renkleriyle gelen bir bandın bıraktığı iz, önündeki çizgi ve içindeki ışık noktaları (`wake`, `line`, `dots`; `wake` 0 iken o bant da paletinki gibi bir tepedir, dört rengi birbirine karışır) ve bir kaydırmanın sayfayı ne kadar içe çektiği (`drag`). Her biri `glass-sweep.ts` içinde anlatılır. Birlikte ayarlanmışlardır: birer birer değiştir, dönüş zaten doğru görünüyorsa dokunma. Hareket glimm'den (glimm.dev, MIT) taşındı; neyin alındığı ve neyin farklı olduğu dosyanın başında yazar.

## Kendi sayılarıyla bir dönüş

Bir uygulamadaki tek bir dönüş, `SWEEP`'e dokunmadan ötekilerden farklı olabilir: `tune`, o sayılardan dilediğini yalnızca o çağrı için alır. Bu sitenin tema düğmesi böyle bir dönüştür. glimm'in "Toggle the theme" demosudur (glimm.dev/demos/theme, MIT), o demonun sayılarıyla: sayfa beklenecek bir iş olmadan 620 ms'de sonuna kadar içe bükülür, tema değişir ve daha dar bir bant 2,7 saniyede aşağı iner; ardında yeni tema durur. `strike`'tan küçük olmayan bir `hold`, vuruşa yer bırakmaz: o zaman sayfa bükülürken yumuşar ve bant da gücüne bükülmeyle birlikte ulaşır. Böyle bir dönüş için iki sayı daha var; ikisi de varsayılan olarak kapalıdır. `soft`, eski sayfanın bandın altında yenisine karışmasını sağlar (bandın yarı genişliği cinsinden, tepesinin iki yanında; 0 eski sayfayı tepe boyunca keser); açık bir sayfayla koyu bir sayfa arasındaki dönüş buna ihtiyaç duyar, çünkü orada kesik bir çizgi olarak görünür. `dusk`, sayfa bükülürken geri kalanını biraz karartır. `palette`, `colors` `null` iken bandın okuduğu kosinüs paletidir.

```tsx
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

// glimm's theme demo: a quick lean with no blow, a narrow band, a soft edge.
const TURN = { gather: 620, hold: 1, strike: 1, snap: 440, release: 220, run: 2700, tight: 28, curve: 0.12, alpha: 1.1, brightness: 1.15, dim: 1.15, swell: 0.15, tones: 0, soft: 1.2, dusk: 0.09 }

function turnTheme(next: 'light' | 'dark', button: Element) {
  const change = () => document.documentElement.setAttribute('data-theme', next)
  if (!sweepPage({ ...sweepFrom(button, 'top'), tune: TURN, work: Promise.resolve(), change })) change()
}
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `sweepPage(options)` | `(options) => boolean` | — | Sayfayı bir dalganın ardında çevirir. Hiçbir şey oynamadığında `false` döndürür (hareketi azalt, WebGL yok, görünüm geçişi yok, gizli sayfa ya da ekranda zaten bir dönüş var): o zaman `change` çağrılmaz. |
| `work` | `Promise<unknown>` | — | Sayfanın beklediği şey. Bu sürdükçe sayfa olduğu gibi durur, sonuçlanınca dalga toplanıp yola çıkar. Reddedilirse sayfa bırakılır ve hiçbir şey dönmez. |
| `change` | `() => unknown` | — | Sayfayı çevirir. Görünüm geçişinin içinde çalışır; döndürdüğü şey en çok 200 ms beklenir: daha uzun süren bir sayfa donmuş bir resmin altında bekletilmez, dalga o geldiğinde üzerinden geçer. |
| `from` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'center'` | `SWEEP.from (top)` | Dalganın geldiği yer: ekranın bir kenarı ya da `center`, yani `at` noktasından, kontrolün altından açılan bir halka. |
| `colors` | `string[] \| null` | `SWEEP.colors (null)` | Kendi dört rengin (hex); dalganın arkasından önüne doğru okunur: koyu, canlı, açık, soluk. `null` kitin paletidir. |
| `at` | `{ x: number; y: number }` | — | Sayfanın bükülerek yöneldiği nokta, görünüm alanında, CSS px. `sweepFrom` dalganın geldiği yeri verir: ekranın o kenarında kontrolle aynı hizadaki yer, `center` için kontrolün ortası. |
| `keep` | `Element` | — | Basılan eleman: sayfa etrafında bükülürken olduğu gibi, canlı bırakılır ve dönüş bitene kadar basış almaz. `sweepFrom` kontrolü ya da çevresindeki `data-sweep-keep` ile işaretli kutuyu verir. |
| `under` | `Element \| null` | `keep` | Bir halkanın (`center`) altından çıktığı şey: dalga onun çevresinden geçer ve halka onu geride bırakana kadar önde kalır. `sweepFrom` kontrolün kendisini verir. `null`: hiçbir şey açıkta bırakılmaz, halka basılan şeyin üstünden de geçer (berrak cam için; yoksa dalgada bir boşluk olarak kalırdı). |
| `span` | `number` | — | Bükülmenin ne kadar uzağa vardığı, CSS px. Varsayılan: ekranın kısa kenarı. `sweepFrom` onu, kontrolün üstünde `data-sweep-above` ile işaretli şeylere varmadan durdurur. |
| `above` | `number` | — | Bükülmenin üstüne çıkmadığı çizgi, görünüm alanının tepesinden CSS px: orada kendi kendine hareket eden şey (kayan bir yazı) olduğu gibi bırakılır. `sweepFrom`, kontrolün üstünde `data-sweep-above` ile işaretli şeylerin alt kenarını verir. |
| `tune` | `Partial<typeof SWEEP>` | — | `SWEEP` sayılarından yalnızca bu dönüş için geçerli olanlar ("Kendi sayılarıyla bir dönüş" bölümüne bak). `from` ve `colors` ondan önce gelir. |
| `sweepFrom(control, from?)` | `(Element, from?) => { at, keep, under, span, above, from }` | — | Bir kontrolden başlayan dönüşe verilecekler, `sweepPage`'e yayılmaya hazır. Nokta dalganın geldiği yerdir: bir kenarda, o kenarın kontrolle aynı hizadaki yeri; `center` ile kontrolün ortası, bir kaydırmada ise rayın uzak ucu, yani kaydırmanın bittiği yer. |
| `pullPage(slider, from?)` | `(Element, from?) => () => void` | — | Sayfa, dönüşten önce, kaydırma çekilirken bükülür; `slider`, `data-glass-value` taşıyan elemandır. Bunu durduran fonksiyonu döndürür. |
| `warmSweep(control?, from?)` | `(Element?, from?) => () => void` | — | İlk dönüşün ihtiyaç duyduklarını, sayfa boştayken önceden hazırlar: bükülmenin sayfa resmini, bükülmenin ve dalganın shader'larını. İlk gerektikleri anda hazırlanırlarsa hareketin ortasında hazırlanırlar ve ilk dönüş, tekrarın kaçırmadığı kareleri kaçırır. `pullPage` onu kendisi çağırır, çağrılmasından `SWEEP.warm` ms sonra (0: hiç); bir düğmeden başlayan dönüş için kendin çağır. Bunu durduran fonksiyonu döndürür. |
| `SWEEP` | `object` | — | Her dönüşün başlarken okuduğu varsayılanlar: `from`, `colors` ve dönüşün sayıları (yukarıya bak). |

Source: https://liquidglasskit.vercel.app/tr/docs/sweep
