# GlassButton

> Camdan bir buton. Berrak cam arkasındaki sayfayı büker; renkli cam senin arka plan rengini alır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass,
// on the page's own colour. Watch its lines bend at the rim. The grid is plain DOM: every
// cell draws its own top and left line, fainter the further it is from the glass.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="xl" tint={0} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
        Play
      </GlassButton>
    </div>
  )
}
```

**Şunun için**

- Tek bir eylem: harekete geçirici buton, araç çubuğu butonu, buton gibi görünen bir bağlantı.
- Bükülmenin göründüğü görsel ya da renk üstünde berrak cam.

**Şunun için değil**

- Sonucu butonda görünmesi gereken asenkron bir eylem: GlassActionButton kullan.
- Seçenekler arasında seçim: GlassTabs kullan.
- Yoğun bir formun her butonu: camı önemli olan eyleme sakla.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

> Alttaki buton UI SDK'nın butonudur; bu yüzden Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. `onClick`'ten bir Promise döndürürsen buton, o sonuçlanana kadar beklemede kalır: yeni basışları yok sayar ve bunu ekran okuyuculara bildirir. Kurulum komutu iki paketi, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
<GlassButton asChild>
  <Link href="/docs">Read the docs</Link>
</GlassButton>
```

## Örnekler

### Bütün prop'lar yan yana

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, PlusIcon } from '@hugeicons/core-free-icons'
import type { ReactNode } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'

// One row per prop, its values side by side. The buttons of a row sit 10 px apart: hold one
// and pull it towards its neighbour, and under 6 px the two melt into one body.
function Row({ prop, children }: { prop: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <code className="w-20 shrink-0 font-mono text-xs text-neutral-600 dark:text-neutral-400">{prop}</code>
      <div className="relative isolate flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-10">
      {/* Clear glass bends the page; tinted glass takes the button's own background class. */}
      <Row prop="material">
        <GlassButton size="lg">Clear</GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-blue-600 text-white">
          Save
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-rose-600 text-white">
          Delete
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="border border-black/15 bg-white text-neutral-900">
          Share
        </GlassButton>
      </Row>

      {/* Clear glass only: 0 lets what lies behind it through, 1 covers it, and the steps between
          cover it by that much. A flat disc behind each to see it by, the page at both its ends. */}
      <Row prop="tint">
        {[0, 0.25, 0.5, 0.75, 1].map((tint) => (
          <span key={tint} className="relative isolate">
            <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-16 -translate-1/2 rounded-full bg-[#ff6b35]" />
            <GlassButton size="lg" tint={tint} className="w-20 px-0">
              {tint}
            </GlassButton>
          </span>
        ))}
      </Row>

      <Row prop="size">
        <GlassButton size="sm" material="tinted" className="bg-emerald-600 text-white">
          sm
        </GlassButton>
        <GlassButton size="md" material="tinted" className="bg-emerald-600 text-white">
          md
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-emerald-600 text-white">
          lg
        </GlassButton>
        <GlassButton size="xl" material="tinted" className="bg-emerald-600 text-white">
          xl
        </GlassButton>
      </Row>

      {/* `icon` with `iconPosition`; an icon alone needs an `aria-label`. */}
      <Row prop="icon">
        <GlassButton size="lg" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} iconPosition="start">
          Back
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-violet-600 text-white" icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
          Next
        </GlassButton>
        <GlassButton size="lg" material="tinted" aria-label="Add" className="w-12 bg-amber-500 !px-0 text-neutral-950">
          <HugeiconsIcon icon={PlusIcon} />
        </GlassButton>
      </Row>

      {/* Held and dragged, a button follows the pointer a little way; `pull={false}` keeps it in place. */}
      <Row prop="pull">
        <GlassButton size="lg" material="tinted" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          Hold and drag
        </GlassButton>
        <GlassButton size="lg" pull={false}>
          Stays put
        </GlassButton>
      </Row>
    </div>
  )
}
```

Her prop için bir satır, değerleri yan yana: `material` (berrak cam ve üç renkte renkli cam), düz renk üstünde 0'dan 1'e beş adımda `tint`, dört `size`, `iconPosition` ile `icon` ve `pull`. Bir satırdaki butonlar arasında 10 px var: birini basılı tutup komşusuna doğru çek, ikisi tek gövdede kaynaşır.

### Renkli cam ve boyutlar

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

// Tinted glass takes the button's own background class, then adds light and shadow.
// Top row: your colours. Bottom row: the four sizes.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="lg" className="bg-blue-600 text-white">
          Continue
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          Publish
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-rose-600 text-white">
          Delete
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="border border-black/15 bg-white text-neutral-900">
          Cancel
        </GlassButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="sm" className="bg-emerald-600 text-white">
          Small
        </GlassButton>
        <GlassButton material="tinted" size="md" className="bg-emerald-600 text-white">
          Medium
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-emerald-600 text-white">
          Large
        </GlassButton>
        <GlassButton material="tinted" size="xl" className="bg-emerald-600 text-white">
          Extra large
        </GlassButton>
      </div>
    </div>
  )
}
```

Renkli camı `bg-sky-500` gibi sıradan bir sınıfla boya; cam kendini o renge boyar, ışık ve gölge ekler. Bir `border-*` sınıfı camın kenarı olur.

### Bağlantı olarak (asChild)

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'

// `asChild` puts the glass on your own element. The same works with a Next.js or
// TanStack Router <Link>: it stays a real link with its own navigation.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div>
        <p className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">Start building</p>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">Everything you need is in the docs.</p>
      </div>
      <GlassButton asChild material="tinted" size="lg" icon={<HugeiconsIcon icon={ArrowRight02Icon} />} className="bg-violet-600 text-white">
        <a href="/docs">Read the docs</a>
      </GlassButton>
    </div>
  )
}
```

`asChild` ile cam, `<button>` yerine tek çocuk öğene gelir: bir `<a>`, Next.js `<Link>`, TanStack Router `<Link>`. Öğen kendi prop'larını ve gezinmesini korur.

### Örtülü renkler üstünde

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, PlayIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'

// Clear glass over colour. The backdrop is plain DOM: flat discs of colour on a dark scene
// and a dark scrim over them. The glass sees both, and the text, so the buttons sit in the scene.
export default function Demo() {
  return (
    <div className="relative isolate flex h-96 w-full max-w-2xl flex-col items-start justify-end overflow-hidden rounded-3xl bg-[#0b1030] p-8">
      <div aria-hidden className="absolute inset-0 -z-20">
        <span className="absolute -top-24 -left-16 size-80 rounded-full bg-[#22d3ee]" />
        <span className="absolute -top-32 right-4 size-72 rounded-full bg-[#a855f7]" />
        <span className="absolute -right-20 -bottom-28 size-96 rounded-full bg-[#ec4899]" />
        <span className="absolute -bottom-40 left-24 size-80 rounded-full bg-[#1d4ed8]" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/35" />
      <p className="text-xs font-semibold tracking-[0.18em] text-white/70">TROMSØ · WINTER SEASON</p>
      <h3 className="mt-2 max-w-sm text-4xl leading-[1.05] font-semibold tracking-tight text-white">Chase the northern lights</h3>
      <div className="mt-6 flex flex-wrap gap-3">
        <GlassButton size="lg" tint={0.35} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
          Plan the trip
        </GlassButton>
        <GlassButton size="lg" tint={0.15} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
          Watch the film
        </GlassButton>
      </div>
    </div>
  )
}
```

Berrak cam arkasında kalanı yeniden boyar: arka plan renkleri, gradyanlar ve görseller, sayfanın kırptığı haliyle `<img>` ve `<video>` (`object-fit`), yazı, satır içi SVG ikonlar ve arka plan bulanıklığı; hepsi kendi yığın sırasıyla. Gölgeler, `::before`/`::after` ve konik gradyanlar boyanmaz.

> Başka bir kaynaktan gelen görsel CORS başlıklarıyla sunulmalıdır (görsel CDN'leri çoğunlukla gönderir): cam görseli CORS ile yeniden ister, sunucu izin vermezse onu dışarıda bırakır.

### Köşeli

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PlusIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'

// The glass takes the button's own corners: add a `rounded-*` class and the lens follows.
// Fine ruled lines show the bend running along the straight edges and around each corner.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-2xl flex-wrap items-center justify-center gap-4 overflow-hidden rounded-3xl">
      <div aria-hidden className="absolute inset-0 -z-10 flex flex-col justify-between">
        {Array.from({ length: 33 }, (_, i) => (
          <span key={i} className="h-px bg-black/10 dark:bg-white/10" />
        ))}
      </div>
      <GlassButton size="xl" className="rounded-2xl" icon={<HugeiconsIcon icon={PlusIcon} />} iconPosition="start">
        New project
      </GlassButton>
      <GlassButton size="xl" material="tinted" className="rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
        Open
      </GlassButton>
    </div>
  )
}
```

Cam, üstünde durduğu öğenin köşelerini alır. Bir `rounded-*` sınıfı ekle; mercek, kenarı ve gölgesi onu izler, bükülme haptaki kadar derin kalır.

### Basılı tutup çek (pull)

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Mic01Icon, PlusIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'

const TICKS = 61

// Hold a button and drag away (`pull`, on by default). It comes after the pointer a little way through a rubber
// band, stretches along the pull and thins across it, and swings back like gel when you let go.
// The round ones are small, so they follow from the very point you pressed; the wide one waits
// until the pointer is past its edge. Behind them a ruler to read the stretch against: plain
// DOM, one thin line per tick, fainter towards the ends.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center gap-4 overflow-hidden">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[7px]">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`w-px bg-black/15 dark:bg-white/15 ${i % 10 === 0 ? 'h-28' : i % 5 === 0 ? 'h-20' : 'h-10'}`}
            style={{ opacity: Math.min(1, (1 - Math.abs(i - (TICKS - 1) / 2) / ((TICKS - 1) / 2)) / 0.4) }}
          />
        ))}
      </div>
      <GlassButton size="lg" aria-label="Add" className="w-12 !px-0">
        <HugeiconsIcon icon={PlusIcon} />
      </GlassButton>
      <GlassButton size="lg">
        Hold and drag
      </GlassButton>
      <GlassButton size="lg" material="tinted" aria-label="Record" className="w-12 bg-neutral-900 !px-0 text-white dark:bg-white dark:text-neutral-900">
        <HugeiconsIcon icon={Mic01Icon} />
      </GlassButton>
    </div>
  )
}
```

Butonu basılı tutup uzağa sürükleyen imleç onu peşinden çeker. Buton bir lastik bantla biraz gelir (geniş butonda en çok 10 px), çekiş yönünde uzar, karşı yönde incelir; bırakınca jöle gibi yerine yaylanır. 72 px'e kadar olan buton basıldığı noktadan itibaren imleci izler; daha geniş olan, imleç kenarını geçince kıpırdar. Varsayılan olarak açıktır (`pull={false}` butonu yerinde tutar); azaltılmış harekette buton yerinde durur. Butonun dışında bırakırsan, her butonda olduğu gibi tıklama gerçekleşmez.

Birbirine yaklaşan iki buton, iki damla sıvı gibi tek gövdede kaynaşır: yukarıdaki yuvarlak butonu geniş olana doğru çek. Erime girince birbirine bakan kenarlar dışa doğru uzanır, daha da yaklaşınca aralarında bir köprü oluşur, ayrılırken köprü incelip kopar. Aradaki boşluk 6 px'in altına inince kaynaşmaya başlarlar, bunun yarısının altında birleşirler (`engine.ts` içinde `COHESION`). Birleşince birini basılı tut, ışığının bir kısmı ötekine de akar. Kitin her butonu bunu yapar, Action Button ve Button Group da; kart, menü ya da mercek asla kaynaşmaz.

> Hız: kitin iki hızı var, Varsayılan ve Hızlı. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

## Camın üstünde bir buton: GlassSoftButton

Cam camın üstüne konmaz. Bir kartın, dialogun ya da `GlassPanel`'in üstündeki, bir listenin satırındaki buton için Button ile birlikte gelen `GlassSoftButton`'ı kullan: çevresindeki yazının renginde yumuşak bir dolgu; açık camda da koyu camda da yerindedir. Kendisi cam çizmez; basınca üstünde durduğu camı aydınlatır. İçinde değişen yazı ya da ikon Button'daki gibi gelir. Tour'un ve Prompt Input'un butonları da budur.

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

<GlassPanel className="flex items-center gap-2 p-3">
  <p className="flex-1 text-sm">Moved to the archive.</p>
  <GlassSoftButton onClick={undo}>Undo</GlassSoftButton>
  <GlassSoftButton asChild>
    <a href="/archive">Open</a>
  </GlassSoftButton>
  <GlassSoftButton variant="bare" iconOnly aria-label="Close"><CloseIcon /></GlassSoftButton>
</GlassPanel>
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassButton` üzerinde: `quick`: etiket yaklaşık 400 ms yerine 250 ms'de değişir (Emil Kowalski'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear sayfayı büker; tinted arka plan rengini kullanır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; yalnız clear cam. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint` verirsen `liquid`. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Yükseklik 32, 40, 48 ya da 64 px. |
| `icon` | `ReactNode` | — | Bir ikon öğesi (ör. Hugeicons ikonu). |
| `iconPosition` | `'start' \| 'end'` | `'end'` | İkonun hangi tarafta durduğu. |
| `tint` | `number` | `0.6` | Yalnız clear: renk tonunun arkayı ne kadar örttüğü (0–1). Verilmezse, arkasında yazı olan cam Card gibi 0.85 örter ve 3 px bulanıklaştırır; böylece etiket okunur. |
| `asChild` | `boolean` | `false` | Camı `<button>` yerine tek çocuk öğeye koy. |
| `pull` | `boolean` | `true` | Basılı tutup sürükle: buton imlecin peşinden biraz gelir, çekiş yönünde uzar, bırakınca yerine yaylanır. |
| `…rest` | `button attributes` | — | Butona aktarılır: `onClick`, `disabled`, `type` ve UI SDK'nın `pendingAnnouncement` ile `focusableWhenDisabled` prop'ları. |
| `GlassSoftButton size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Yükseklik 28, 32, 40 ya da 48 px: bir satır yazının yanında, bir satırda, bir popover'da, bir dialogda. |
| `GlassSoftButton variant` | `'quiet' \| 'bare' \| 'solid' \| 'destructive'` | `'quiet'` | `quiet`: yumuşak bir dolgu. `bare`: dolgusuz, bir kapatma butonu ya da çok sayıda butondan biri için. `solid`: mavi, asıl buton. `destructive`: yumuşak dolgunun üstünde kırmızı yazı. |
| `GlassSoftButton iconOnly` | `boolean` | `false` | Bir daire içinde yalnız ikon; ona bir `aria-label` ver. |
| `GlassSoftButton asChild` | `boolean` | `false` | Görünümü kendi öğene, örneğin bir bağlantıya koyar. Diğer her prop butonundur. |

## Erişilebilirlik

- Gerçek bir `<button>` (ya da `asChild` ile kendi öğen): odak, Enter ve Space her zamanki gibi çalışır.
- Cam tuvali `aria-hidden`; yalnız senin etiketin okunur.
- Yalnız ikonlu butonlar `aria-label` ister.

Source: https://liquidglasskit.vercel.app/tr/docs/button
