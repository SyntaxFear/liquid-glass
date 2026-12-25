# GlassToggle

> Basılı kalan bir buton: Sabitle, Sessize al, Favori. Renkli cam onu bastığın yerden kaplar ve yeniden bastığında o noktaya doğru çekilir.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { MicIcon, MicOff01Icon, PinIcon, StarIcon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one near its edge: the colour runs in from that point, and the outline of the icon fills.
// Press it again somewhere else, and it runs out there.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center gap-3">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassToggle size="lg" defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
        Pin
      </GlassToggle>
      <GlassToggle size="lg" aria-label="Favourite" icon={<HugeiconsIcon icon={StarIcon} />} pressedIcon={<HugeiconsIcon icon={StarIcon} className="fill-current" />} />
      <GlassToggle size="lg" tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
        Mute
      </GlassToggle>
    </div>
  )
}
```

**Şunun için**

- Bir aracın ya da yanındaki şeyin durumu: sessizde, sabitlenmiş, favori.
- Hemen etkili olan ve aynı kolaylıkla geri alınan bir şey.

**Şunun için değil**

- Bir ayar listesindeki bir ayar: Switch kullan.
- Kalın ve italik gibi birbirine ait birkaç tane: Toggle Group kullan.
- Olup biten bir şey: Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (durum, tuşlar, `aria-pressed`) UI SDK'nın Toggle'ından gelir; bu yüzden Toggle `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

const [pinned, setPinned] = useState(false)

<GlassToggle pressed={pinned} onPressedChange={setPinned} icon={<PinIcon />}>Pin</GlassToggle>

<GlassToggle aria-label="Favourite" icon={<StarIcon />} pressedIcon={<StarIcon className="fill-current" />} />

<GlassToggle tone="red" icon={<MicIcon />} pressedIcon={<MicOffIcon />}>Mute</GlassToggle>
```

O bir Button'dır: boyutları, şişmesi ve ışığı onundur. Basılınca `tone` renginde ikinci bir cam, basış noktasından çember olarak 250 ms içinde yayılır ve bir sonraki basışın noktasına 150 ms içinde çekilir; bir tuş onu ortadan başlatır. `pressedIcon`, camın içinde değişen her şey gibi `icon`'un yerini alır. Sözcüğü yoksa buton, ikonu için bir karedir.

## Örnekler

### Tonlar ve boyutlar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, FlashIcon, FlashOffIcon, MicIcon, MicOff01Icon, Moon02Icon, PinIcon, Wifi01Icon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

// Top row: the five tones, each beside the thing it says. Middle: the four sizes, an icon alone and
// with its word. Bottom: what cannot be pressed, off and on.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
          Pin
        </GlassToggle>
        <GlassToggle defaultPressed tone="green" icon={<HugeiconsIcon icon={Wifi01Icon} />}>
          Online
        </GlassToggle>
        <GlassToggle defaultPressed tone="orange" icon={<HugeiconsIcon icon={FlashOffIcon} />} pressedIcon={<HugeiconsIcon icon={FlashIcon} className="fill-current" />}>
          Flash
        </GlassToggle>
        <GlassToggle defaultPressed tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
          Mute
        </GlassToggle>
        <GlassToggle defaultPressed tone="neutral" icon={<HugeiconsIcon icon={Moon02Icon} />} pressedIcon={<HugeiconsIcon icon={Moon02Icon} className="fill-current" />}>
          Quiet
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <GlassToggle key={size} size={size} defaultPressed={size === 'lg'} aria-label={`Like, ${size}`} icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />} />
        ))}
        <GlassToggle size="xl" icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />}>
          Like
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle disabled>Record</GlassToggle>
        <GlassToggle disabled defaultPressed>
          Shared
        </GlassToggle>
      </div>
    </div>
  )
}
```

Her tonun üstündeki yazı okunur: mavi, kırmızı ve siyahta beyaz, yeşil ve turuncuda siyaha yakın. Tonları söyledikleri şeye sakla ve butona iki durumda da aynı adı ver: "Sesi aç" değil, hep "Sessize al". Basılı olup olmadığını ekran okuyucu ekler.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `pressed` | `boolean` | — | Durumu sen tutuyorsan, basılı olup olmadığı. |
| `defaultPressed` | `boolean` | `false` | Durumunu kendisi tutarken başta basılı olup olmadığı. |
| `onPressedChange` | `(pressed, details) => void` | — | Yeni durumla çalışır. `details.cancel()` onu olduğu gibi bırakır. |
| `icon` | `ReactNode` | — | Bir ikon öğesi. Tek başınaysa buton karedir ve bir `aria-label` ister. |
| `pressedIcon` | `ReactNode` | `icon` | Basılıyken görünen ikon. |
| `iconPosition` | `'start' \| 'end'` | `'start'` | İkonun sözcüğün hangi yanında durduğu. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | Basılıyken aldığı cam. `neutral`, açık sayfada siyah, koyu sayfada beyazdır. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button gibi 32, 40, 48 ya da 64 px yükseklik. |
| `disabled` | `boolean` | `false` | Soluktur ve durumunu korur. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Basılı değilken hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | — | Basılı değilken: arkasındakini ne kadar ton örter (0–1). |
| `pull` | `boolean` | `true` | Basılı tutulup çekilince Button gibi imleci biraz izler. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: ikon 250 ms'de değişir. Verilmezse sayfanın hızı. |
| `controller` | `ToggleController` | — | Onu her yerden basar; `createToggleController()` ile yapılır. |
| `className` | `string` | — | Butonun üzerinde: kendi genişliğin ya da köşelerin. |
| `…` | `button props` | — | Diğer her yerel prop butona gider. |

## Erişilebilirlik

- `aria-pressed` taşıyan yerel bir buton: Space ve Enter onu çevirir.
- Tek başına bir ikon, bir `aria-label` ya da çevresinde `type="label"` olan bir Tooltip ister.
- `pressedIcon` başka bir biçimdeyse basılı olduğunu yalnız renk söylemez: içi dolan bir çizgi, üstünden geçen bir çizgi.
- Hareketi azalt açıksa renk durduğu yerde belirir; WebGL2 yoksa düz renkle dolan, sade buzlu bir butondur.

Source: https://liquidglasskit.vercel.app/tr/docs/toggle
