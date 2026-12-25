# GlassTabBar

> Bir uygulamanın ana bölümleri için yüzen bir cam çubuk.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, LibraryIcon, MusicNote03Icon, UserIcon } from '@hugeicons/core-free-icons'

import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const items = [
  { value: 'music', label: 'Music', icon: <HugeiconsIcon icon={MusicNote03Icon} /> },
  { value: 'library', label: 'Library', icon: <HugeiconsIcon icon={LibraryIcon} /> },
  { value: 'saved', label: 'Saved', icon: <HugeiconsIcon icon={FavouriteIcon} /> },
  { value: 'profile', label: 'Profile', icon: <HugeiconsIcon icon={UserIcon} /> },
] as const

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a tab, or drag the chosen one along the bar and past either end: the bar stretches after
// the pointer and springs back. The panels hold each section's content; only their names here.
// Behind the bar, only the Press demo's fine grid on the page's own colour, centred on it: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassTabBar items={items} aria-label="Music library">
        {items.map((item) => (
          <GlassTabBarPanel key={item.value} value={item.value} tabIndex={-1} className="sr-only">
            {item.label}
          </GlassTabBarPanel>
        ))}
      </GlassTabBar>
    </div>
  )
}
```

**Şunun için**

- Bir uygulamanın hep el altında duran ana bölümleri: Ana Sayfa, Kitaplık, Kaydedilenler, Profil.
- İki ile beş arası bölüm, her biri bir ikon ve tek kısa sözcükle.

**Şunun için değil**

- Tek bir bölümün içinde görünüm ya da aralık değiştirmek: `GlassTabs` kullan.
- Yeni ya da Paylaş gibi eylemler: `GlassButtonGroup` kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tab-bar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tek sekme durağı, ok tuşları, her sekmenin kendi paneline bağlı olması) UI SDK'nın Tabs'ından gelir; bu yüzden Tab Bar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const [tab, setTab] = useState<'home' | 'saved'>('home')

<GlassTabBar
  aria-label="Sections"
  value={tab}
  onValueChange={setTab}
  items={[
    { value: 'home', label: 'Home', icon: <HomeIcon /> },
    { value: 'saved', label: 'Saved', icon: <HeartIcon /> },
  ]}
  className="fixed bottom-6 left-1/2 -translate-x-1/2"
>
  <GlassTabBarPanel value="home">…</GlassTabBarPanel>
  <GlassTabBarPanel value="saved">…</GlassTabBarPanel>
</GlassTabBar>
```

## Hareket

Bir sekmeye bas: seçim ona gelir ve ikonu ile sözcüğünü seçili renkte büyüten bir merceğe dönüşerek kalkar. Sürükleyince mercek peşinden gelir, hızlanırken uzayıp incelir; bırakınca işaretçinin altındaki sekmeye oturur. Çubuk basışın altında hafifçe şişer. Bir ucun ötesine sürüklenince işaretçinin peşinden gitgide yavaşlayarak esner, bırakınca geri yaylanır. Ok tuşları seçimi kaldırmadan kaydırır.

Hareket, sayıları ve merceğin çubuğu kırma biçimi moerat'ın Liquid Glass'ındaki tab bar'a ait (GitHub'da `unzoid/liquid-glass`, MIT); kaynağından alındı. Cam ise ışığı, kenarı ve gölgesiyle bu kitin kendisinin.

## Yerleştirmek

Paneller sayfada çubuktan önce gelir, çubuğu `className` yerleştirir: pencerenin altına sabit ya da kendi çerçevenin içinde `absolute`. Her sekme 86 px ister, yer azsa eşit paylaşırlar; beş sekme bir telefonu doldurur. Bir panelin son satırına, çubuğun üstüne çıkana dek kayacak yer bırak.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `items` | `{ value, label, icon, disabled? }[]` | — | Bölümler, sırasıyla. İkonlar 28 px çizilir. |
| `value` | `string` | — | Seçili bölüm (kontrollü). |
| `defaultValue` | `string` | `items[0].value` | Değeri çubuk kendi tutuyorsa nereden başlayacağı. |
| `onValueChange` | `(value) => void` | — | Basış bırakılınca yeni değerle çağrılır. |
| `aria-label` | `string` | — | Zorunlu: çubuğu ekran okuyuculara adlandırır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint`, `blur` ya da `optics` verirsen `liquid`. |
| `tint` | `number` | `0.6` | Camın kendi renginin çubuğun arkasını ne kadar örttüğü (0–1). Ne bu ne `blur` verilirse, yazının üstündeki çubuk Card gibi 0.85 örter ve 3 px bulanıklaştırır. |
| `blur` | `number` | `0` | Çubuğun arkasını ne kadar buzladığı, px. |
| `live` | `boolean` | `false` | Çubuğun arkasında kendi kendine hareket eden bir şey varsa sayfayı her karede okur. |
| `optics` | `GlassOptics` | — | Çubuğun camı için ince ayar. |
| `className / style` | `string / CSSProperties` | — | Çubuğu yerleştirir ve boyutlandırır. `--tab-bar-accent` seçili sekmenin rengidir (varsayılan: camın üstünde okunan koyu bir mavi, koyu sayfada açık mavi). |
| `GlassTabBarPanel value` | `string` | — | Bu içeriğin ait olduğu bölüm. |
| `GlassTabBarPanel keepMounted` | `boolean` | `true` | Başka bir bölüm gösterilirken bölümün durumunu korur. |

## Erişilebilirlik

- Tabs kalıbı: tek sekme durağı; ok tuşları, Home ve End seçimi taşır; her sekme panelini adlandırır.
- Her sekmenin görünen bir sözcüğü var; ikonu ekran okuyuculardan gizlidir.
- Hareketi azalt açıksa ya da WebGL2 yoksa seçim doğrudan yer değiştirir.

Source: https://liquidglasskit.vercel.app/tr/docs/tab-bar
