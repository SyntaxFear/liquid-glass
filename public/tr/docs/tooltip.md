# GlassTooltip

> İlgili kontrolün yanında, küçük bir cam parçasının üstünde birkaç sözcük. İşaretçiyi üstünde beklet ya da Tab ile ulaş, içinden büyüyerek çıkar.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const actions = [
  { label: 'Archive', shortcut: 'e', icon: ArchiveIcon },
  { label: 'Snooze', shortcut: 'h', icon: Clock01Icon },
  { label: 'Mark as unread', shortcut: 'shift+u', icon: MailOpenIcon },
  { label: 'Delete', shortcut: 'mod+backspace', icon: Delete02Icon },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Rest the pointer on a button: its name grows out of it, a little past its size, then settled.
// Move along the row and each next name is there at once; Tab does the same from the keyboard.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the row: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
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
      {actions.map(({ label, shortcut, icon }) => (
        <GlassTooltip key={label} shortcut={shortcut} type="label">
          <GlassTooltipTrigger asChild>
            <GlassButton size="lg" className="w-12 !px-0" aria-label={label}>
              <HugeiconsIcon icon={icon} />
            </GlassButton>
          </GlassTooltipTrigger>
          <GlassTooltipContent>
            {label}
            <GlassTooltipShortcut />
          </GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

**Şunun için**

- Yalnızca ikondan oluşan bir butona, klavye kısayoluyla birlikte ad vermek.
- Sayfanın onsuz da rahat okunduğu kısa bir ek.

**Şunun için değil**

- Basılacak bir şey ya da iki satırdan fazlası: Popover kullan.
- Bilinmesi gereken şey: sayfaya yaz. Dokunmatik ekranda bekletilecek bir işaretçi yoktur.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tooltip.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (gecikme, grup, yerleşim, Escape ve ARIA) UI SDK'nın Tooltip'inden gelir; bu yüzden Tooltip `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

<GlassTooltip shortcut="mod+k" type="label">
  <GlassTooltipTrigger asChild>
    <GlassButton className="w-10 !px-0" aria-label="Search"><SearchIcon /></GlassButton>
  </GlassTooltipTrigger>
  <GlassTooltipContent>
    Search
    <GlassTooltipShortcut />
  </GlassTooltipContent>
</GlassTooltip>
```

Sözcükler kontrolden Dialog'un yayıyla çıkar: boyutunun %92'sinden biraz ötesine, sonra yerine; ve 150 ms'de gider. Biri açıkken sıradaki, hareketsiz, hemen oradadır; böylece bir araç çubuğu işaretçiyi izleyen tek bir ipucu gibi okunur. Cam, sayfanın üstüne açılan her yüzeyin camıdır.

## Örnekler

### Her yanda

```tsx
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const sides = ['top', 'right', 'bottom', 'left'] as const

// Each side of a button. Longer words wrap at 16rem. Press one on a touch screen (`toggleable`).
export default function Demo() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-16 px-10 py-14">
      {sides.map((side) => (
        <GlassTooltip key={side} toggleable delay={200}>
          <GlassTooltipTrigger className="w-28 capitalize">{side}</GlassTooltipTrigger>
          <GlassTooltipContent side={side}>{side === 'bottom' ? 'Longer words take a second line, and stay as wide as they need.' : `On the ${side}`}</GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

`side` açıldığı yandır; yer yoksa karşıya geçer. `toggleable` ile basınca da açılır: dokunmatik ekrandaki bir bilgi butonu için.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassTooltip delay` | `number` | `600` | Açılmadan önce işaretçinin kontrolün üstünde beklediği süre (ms). Klavye odağı hemen açar. |
| `GlassTooltip type` | `'label' \| 'description'` | — | Kontrole ad mı verdiği, adına ek mi yaptığı. Varsayılan olarak kendi adı olmayana ad verir. |
| `GlassTooltip shortcut` | `string` | — | Aynı işi yapan tuşlar, `mod+k` gibi: `GlassTooltipShortcut` gösterir. Tuşları bağlamaz. |
| `GlassTooltip toggleable` | `boolean` | `false` | Kontrole basmak onu açar ve kapatır. |
| `GlassTooltip …` | `UI SDK Tooltip` | — | `open`, `defaultOpen`, `onOpenChange`, `closeDelay`, `disabled`, `closeOnPress`, `controller`… |
| `GlassTooltipTrigger asChild` | `boolean` | `false` | Bir GlassButton yerine kendi elemanına koyar. |
| `GlassTooltipContent side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Açıldığı yan. |
| `GlassTooltipContent align` | `'start' \| 'center' \| 'end'` | `'center'` | O yan boyunca kontrolle nasıl hizalandığı. |
| `GlassTooltipContent sideOffset` | `number` | `10` | Kontrolle arasındaki boşluk, px: şişen bir butondan uzak durur. |

## Erişilebilirlik

- Klavye odağıyla açılır, Escape ile kapanır, işaretçi üstündeyken kalır.
- Kontrolüne ekran okuyucu için ad ya da açıklama verir; ikon butonuna bir `aria-label` da ver.
- Hareketi azalt açıksa yalnızca solar; WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/tooltip
