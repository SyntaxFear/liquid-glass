# GlassSheet

> Sayfa kararıp beklerken ekranın bir kenarından çekilen cam bir parça. Sürükle, izler; fırlat, gider.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass comes up from the bottom edge, a little past its
// place, then settled. Drag it down by anywhere that is not a control, and let go: it goes, or
// comes back. Escape, Cancel and a press outside close it too, and give focus back to the button.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [copied, setCopied] = useState(false)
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
      <GlassSheet onOpenChange={(open) => open && setCopied(false)}>
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share'}
        </GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Share Board</GlassSheetTitle>
          <GlassSheetDescription>Anyone with the link can open it until you turn it off.</GlassSheetDescription>
          <div className="mt-1 flex flex-col gap-4">
            <Switch label="Let them comment" labelSide="right" checked />
            <Switch label="Let them edit" labelSide="right" checked={false} />
          </div>
          <GlassSheetFooter>
            <GlassSheetClose>Cancel</GlassSheetClose>
            <GlassSheetClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

**Şunun için**

- Sayfanın yanında yapılıp sonra kaldırılan bir şey: paylaşma, filtreler, sepet.
- Sayfadan ayrılmadan bir satırın ayrıntıları ya da uzun bir liste.
- Başparmağa yakın bir panelin ortadakinden daha kolay ulaşıldığı telefon.

**Şunun için değil**

- Yanıtlanması gereken bir soru: `alert` ile Dialog kullan.
- Birkaç düz eylem: Dropdown Menu ya da Menu kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sheet.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Switch ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/switch.json
```

> Davranış (sürükleme, fırlatma, duraklar, üst katman, etkisizleşen sayfa, odak tuzağı, Escape ve ARIA) UI SDK'nın Drawer'ından gelir; bu yüzden Sheet `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

<GlassSheet side="right">
  <GlassSheetTrigger>Filters</GlassSheetTrigger>
  <GlassSheetContent>
    <GlassSheetTitle>Filters</GlassSheetTitle>
    <GlassSheetBody>…</GlassSheetBody>
    <GlassSheetFooter>
      <GlassSheetClose>Clear</GlassSheetClose>
      <GlassSheetClose variant="solid" onClick={apply}>Apply</GlassSheetClose>
    </GlassSheetFooter>
  </GlassSheetContent>
</GlassSheet>
```

Panel Dialog'unkidir: camı, köşeleri, başlığı ve düğmeleri aynıdır ve ekranın kenarlarından 8 px içeride durur. Kitin basma yayıyla, yerini yaklaşık %1 geçecek kadar sönümlenmiş hareket eder. Parmağın altında sürüklendikçe gider, yerinin ötesinde direnir; kenara yakın bırakılınca ya da fırlatılınca çıkar ve karartı onunla gider. Uzun içerik kayan bir `GlassSheetBody`'ye konur; en üstündeyken çekmeye devam etmek paneli hareket ettirir. Uzun bir formda alanları o sarar, alt satır ondan sonra gelir: doğrudan panelin içindeki bir GlassForm ya da sütun olan kendi formun (`flex flex-col`) o zaman düğmelerini görünür tutar.

## Örnekler

### Yandan ve iki adımda

```tsx
'use client'

import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const stops = ['Harbour', 'Old Town', 'Botanical Garden', 'Central Station', 'University', 'Museum Quarter', 'River Park', 'Observatory', 'Fish Market', 'Lighthouse', 'Airport', 'Ferry Terminal']

const Stops = () => (
  <GlassSheetBody>
    <ul className="flex flex-col">
      {stops.map((stop, i) => (
        <li key={stop} className="flex items-center justify-between border-b border-current/15 py-3 last:border-0">
          {stop}
          <span className="text-sm tabular-nums opacity-60">{8 + Math.floor(i / 4)}:{String((i * 13) % 60).padStart(2, '0')}</span>
        </li>
      ))}
    </ul>
  </GlassSheetBody>
)

// From the right it is as tall as the screen, and its list scrolls inside it. With `snapPoints` the
// sheet rests half open first: pull it up, or press the grabber, for the rest.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <GlassSheet side="right">
        <GlassSheetTrigger>From the right</GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
          <GlassSheetFooter>
            <GlassSheetClose variant="solid">Done</GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassSheet snapPoints={[0.45, 0.9]}>
        <GlassSheetTrigger>In two steps</GlassSheetTrigger>
        <GlassSheetContent className="h-[90dvh]">
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

`snapPoints` yol üstündeki duraklardır: ekranın bir payı, px ya da `"content"`. Tutamaç o zaman duraklar arasında geçen bir düğmedir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassSheet side` | `'bottom' \| 'top' \| 'left' \| 'right' \| 'start' \| 'end'` | `'bottom'` | Geldiği kenar. |
| `GlassSheet snapPoints` | `(number \| string)[]` | — | Kenarından itibaren durabildiği yerler: 1'e kadar ekranın payı, px ya da `"content"`. |
| `GlassSheet open / defaultOpen / onOpenChange` | `UI SDK Drawer` | — | Dialog'daki gibi. Sürüklenerek çıkarıldıysa neden `swipe`'tır. |
| `GlassSheet dismissible` | `boolean` | `true` | Escape'in, dışarı basmanın ve fırlatmanın onu kapatıp kapatamayacağı. |
| `GlassSheet modal` | `boolean \| 'trap-focus'` | `true` | `false` sayfayı olduğu gibi, panelin yanında kullanılır bırakır. |
| `GlassSheet driver` | `'pointer' \| 'scroll-snap' \| 'auto'` | `'pointer'` | Onu neyin hareket ettirdiği. `pointer` her cihazda aynı harekettir. |
| `GlassSheetContent grabber` | `boolean` | `top and bottom` | Panelin çekilebildiğini söyleyen, kenardaki çubuk. |
| `GlassSheetContent grabberLabel` | `string` | `'Resize'` | Tutamacın, düğme olduğundaki (`snapPoints`) adı. Sayfanın dilinde yaz. |
| `GlassSheetContent dim` | `number` | `0.3` | Arkasındaki sayfanın ne kadar karardığı (0–1). |
| `GlassSheetContent tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Panelin camı, Dialog'daki gibi. |
| `GlassSheetTrigger asChild` | `boolean` | `false` | Bir GlassButton yerine kendi elemanına koyar. |
| `GlassSheetTitle / GlassSheetDescription` | `className` | — | Paneli adlandırır ve ne için olduğunu söyler. Pencereye sığmayacak kadar uzun bir açıklama kayar. |
| `GlassSheetClose variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | Dialog'un düğmeleri: Vazgeç, asıl eylem, bir şeyi yok eden yanıt. |
| `GlassSheetClose type / value / action` | `'submit' / string / () => unknown` | — | `type="submit"` kendisini saran formu gönderir; `<form method="dialog">` geçerli olunca paneli kapatır, GlassForm bunu `onSubmit` işlevine bırakır. `value`, `returnValue` olarak bildirilir. Promise döndüren bir `action`, sonuçlanana kadar paneli açık, düğmeyi beklemede tutar. |

## Erişilebilirlik

- Adını başlığından alan bir `dialog`: arkadaki sayfa etkisizdir, odak içeri girer, içeride kalır ve sonra düğmeye döner.
- Sürüklemek tek yol değildir: Escape, dışarı basmak ve bir `GlassSheetClose` da onu kapatır.
- Duraklar varsa tutamaç bir düğmedir: basmak sonrakine geçer; ok tuşları, Home ve End seçer.
- Hareketi azalt açıksa durduğu yerde solarak gelir; WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/sheet
