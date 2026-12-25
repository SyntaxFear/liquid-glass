# GlassMenu

> Butonunun büyüyerek dönüştüğü menü: butonun kendi camı menünün durduğu yere, alta, üste ya da yana doğru fırlar, şişerek menüye dönüşüp oturur; kapanırken butona geri küçülür. Alt menüler, onay ve seçim öğeleri, gruplar ve kısayollarla.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Download01Icon, EllipsisIcon, FolderInputIcon, HeartIcon, Share08Icon } from '@hugeicons/core-free-icons'

import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the three dots: the round button's own glass is thrown down, swells into the menu and the dots go.
// Press outside, pick an item or press Escape and it runs the same way back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenu>
        <GlassMenuTrigger aria-label="More" className="w-12 px-0">
          <HugeiconsIcon icon={EllipsisIcon} />
        </GlassMenuTrigger>
        <GlassMenuContent align="center">
          <GlassMenuItem>
            <HugeiconsIcon icon={HeartIcon} />
            Save to library
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Download01Icon} />
            Download
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>Archive</GlassMenuItem>
              <GlassMenuItem>New folder…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  )
}
```

**Şunun için**

- Yapısı olan bir menü: işaretli kalan seçenekler, birkaç seçenekten biri, etiketli gruplar, bir alt menü.
- Belli bir yana açılması gereken menü: alttaki bir çubuğun üstüne, kenar çubuğundaki bir satırın yanına.
- Bir kartın ya da satırın üç noktası: menüsüne dönüşen küçük, yuvarlak bir buton.

**Şunun için değil**

- Bir butondan ya da Button Group'tan çıkan birkaç yalın eylem: Dropdown Menu kullan.
- Kontrolün üstünde görünür kalan bir değer seçmek: Select kullan.
- Tek bir kontrolle ilgili kısa bir form ya da not: Popover kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button Group ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json
```

> Davranış (klavye, harfle arama, odak, alt menüler, konumlandırma, ARIA) UI SDK'dan gelir; bu yüzden Menu `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

<GlassMenu>
  <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
  <GlassMenuContent align="end">
    <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>
    <GlassMenuItem onSelect={share}>Share</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>
```

Butonun camı menünün kendisidir. Basılınca dış hattı bir hap olarak menüye doğru fırlar ve şişerek ona dönüşür: menüye bakan kenar kendi yayıyla önden gider, boyut başka bir yayla onu izler; böylece butondaki kenar gövdenin peşinden sürüklenir, cam menüyü biraz aşıp geri gelir ve ancak o zaman menünün kendi köşelerini alır. Butonun etiketi hemen gider; öğeler camın altında, olduklarından biraz büyük netleşir ve kendi boyutlarına oturur. Açılış, yerel bir bağlam menüsünün kaydında kare kare ölçüldü ve bu menünün kendi süresine yayıldı (`engine.ts` içindeki `MENU`). Menü açıkken buton orada değildir: menüye dönüşmüştür. Kapanırken cam kutudan kutuya butona geri küçülür; yarı yolda geri çevrilen bir kapanış, bulunduğu yerden ve o anki hızıyla devam eder. Tetikleyici Button'ın berrak camını taşır, bu yüzden bükecek bir arka plana ihtiyaç duyar.

## Her yana

`GlassMenuContent` üzerindeki `side` menünün nerede durduğunu (`bottom`, `top`, `left`, `right`), `align` ise butonla nasıl hizalandığını (`start`, `center`, `end`) söyler. Cam oraya kendi yolunu bulur; yer yoksa menü öbür tarafa döner.

### Dört buton, dört yan

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown02Icon, ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon } from '@hugeicons/core-free-icons'

import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const sides = [
  { side: 'top', label: 'Open above', icon: ArrowUp02Icon, place: 'col-start-2 row-start-1' },
  { side: 'left', label: 'Open to the left', icon: ArrowLeft02Icon, place: 'col-start-1 row-start-2' },
  { side: 'right', label: 'Open to the right', icon: ArrowRight02Icon, place: 'col-start-3 row-start-2' },
  { side: 'bottom', label: 'Open below', icon: ArrowDown02Icon, place: 'col-start-2 row-start-3' },
] as const

// Four buttons, four sides. `side` says where the menu lies and the glass finds its own way
// there: the edge that faces the menu runs ahead, the rest of the outline follows.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 grid-rows-3 gap-2">
        {sides.map(({ side, label, icon, place }) => (
          <div key={side} className={place}>
            <GlassMenu>
              <GlassMenuTrigger aria-label={label} className="w-12 px-0">
                <HugeiconsIcon icon={icon} />
              </GlassMenuTrigger>
              <GlassMenuContent side={side} align="center">
                <GlassMenuItem>Rename</GlassMenuItem>
                <GlassMenuItem>Duplicate</GlassMenuItem>
                <GlassMenuItem>Archive</GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        ))}
      </div>
    </div>
  )
}
```

## Seçenekler, gruplar ve kısayollar

`GlassMenuCheckboxItem` açık ya da kapalı kalan bir seçenektir; bir `GlassMenuRadioGroup` içindeki `GlassMenuRadioItem` öğeleri tek bir değeri paylaşır. İkisi de menüyü açık tutar; böylece tek seferde birkaçı ayarlanabilir. Menü yalnızca tek bir seçim içinse öğelerine `closeOnSelect` ver: seçince kapanır. `GlassMenuLabel` taşıyan bir `GlassMenuGroup` bir öğe kümesine ad verir. `shortcut` verilen öğe, tuşlarını `GlassMenuShortcut` ile gösterir.

### Bir görünüm menüsü

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A view menu: options that stay on (checkbox items), one choice among a few (radio items),
// a label over each group and a shortcut at the end of an action. Checking an option keeps the
// menu open; the action closes it.
export default function Demo() {
  const [sidebar, setSidebar] = useState(true)
  const [preview, setPreview] = useState(false)
  const [sort, setSort] = useState('name')
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenu>
        <GlassMenuTrigger>
          <HugeiconsIcon icon={SlidersHorizontalIcon} />
          View
        </GlassMenuTrigger>
        <GlassMenuContent align="center" className="min-w-56">
          <GlassMenuGroup>
            <GlassMenuLabel>Show</GlassMenuLabel>
            <GlassMenuCheckboxItem value="sidebar" checked={sidebar} onCheckedChange={setSidebar}>
              Sidebar
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="preview" checked={preview} onCheckedChange={setPreview}>
              Preview
            </GlassMenuCheckboxItem>
          </GlassMenuGroup>
          <GlassMenuSeparator />
          <GlassMenuGroup>
            <GlassMenuLabel>Sort by</GlassMenuLabel>
            <GlassMenuRadioGroup value={sort} onValueChange={setSort}>
              <GlassMenuRadioItem value="name">Name</GlassMenuRadioItem>
              <GlassMenuRadioItem value="date">Date modified</GlassMenuRadioItem>
              <GlassMenuRadioItem value="size">Size</GlassMenuRadioItem>
            </GlassMenuRadioGroup>
          </GlassMenuGroup>
          <GlassMenuSeparator />
          <GlassMenuItem shortcut="Mod+R">
            Refresh
            <GlassMenuShortcut />
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  )
}
```

## Alt menüler

Öğelerin arasına, içinde bir `GlassMenuSubTrigger` ve bir `GlassMenuSubContent` olan bir `GlassMenuSub` koy. Satır, alt menüsünü üzerine gelince, basınca ve ok tuşuyla açar; alt menü, satırının yanında belirerek açılan aynı camdan bir karttır. İki yanda da yer olmayan telefonda satırının altına, ekranın izin verdiği kadar yana açılır. Sayfanın başındaki menüde bir tane var.

```tsx
<GlassMenuContent>
  <GlassMenuItem>Share</GlassMenuItem>
  <GlassMenuSub>
    <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
    <GlassMenuSubContent>
      <GlassMenuItem>Favourites</GlassMenuItem>
      <GlassMenuItem>Archive</GlassMenuItem>
    </GlassMenuSubContent>
  </GlassMenuSub>
</GlassMenuContent>
```

## Bir buton grubundan

Bir GlassButtonGroup'u ve içeriği menüyle sar, tetikleyiciyi `asChild` ile grubun öğelerinden birine koy. Böylece menüye doğru büyüyen cam, bütün grubun camı olur ve menü onun rengini alır.

```tsx
<GlassMenu>
  <GlassButtonGroup>
    <GlassMenuTrigger asChild>
      <GlassButtonGroupItem aria-label="More" className="px-0"><Ellipsis /></GlassButtonGroupItem>
    </GlassMenuTrigger>
  </GlassButtonGroup>
  <GlassMenuContent align="end">
    <GlassMenuItem>Mark as read</GlassMenuItem>
    <GlassMenuItem destructive>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>
```

### Bir araç çubuğunun üç noktası

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, ArrowLeft02Icon, BellOffIcon, Clock01Icon, Delete02Icon, EllipsisIcon, Flag02Icon, MailOpenIcon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The actions of a message. Some share a body of glass, some stand apart: nested groups, with
// the outer one only spacing them. The glass is clear: it bends the grid behind it, and its rim
// mirrors what lies beside it. Back and Snooze are icons until the pointer, a finger or the
// keyboard's focus is on them: then their word comes in beside the icon (`reveal`) and the
// bodies beside them make room. Archive and Report have their word where the row fits
// (`--glass-open`) and do the same where it does not (a phone).
// The three dots stand apart and are a Menu: their glass grows down into the menu and the dots
// go, and it runs back the same way.
// Point at a body and it swells; press and it grows. Behind them, the Press demo's fine grid
// on the page's own colour, centred on the glass: plain DOM, every cell draws its own top
// and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="@container relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButtonGroup aria-label="Message">
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Back">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Archive" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={ArchiveIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Report" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={Flag02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Snooze">
            <HugeiconsIcon icon={Clock01Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <HugeiconsIcon icon={EllipsisIcon} />
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent align="end">
            <GlassMenuItem>
              <HugeiconsIcon icon={MailOpenIcon} />
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Tag01Icon} />
              Add label
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={BellOffIcon} />
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
    </div>
  )
}
```

## Hareketi kendi açılır yüzeyinde kullanmak

Menu, `GlassPopup` üzerine kuruludur: `useGlassPopup({ opening: 'grow' })`, bir yüzey açan her kontrole aynı hareketi verir; `GlassPopupAnchor` kontrolün, `GlassPopupSurface` içeriğin ilk çocuğu olur. İçeriğin çocuklarını `data-glass-list` taşıyan bir öğeyle sar. Sayılar (yay, hangi kenarın önden gittiği, etiketin ne zaman gidip içeriğin ne zaman göründüğü) `engine.ts` içindeki `MENU` sabitindedir.

> Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

Bir öğenin açtığı dialog, sheet ya da başka bir şey kodunda menünün içinde değil yanında durur: menü basışla kapanır ve içindekini de götürür. `open` değerini kendin tut, onu `onSelect` içinde ayarla ve `GlassDialog` öğesini `</GlassMenu>` sonrasına yaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassMenu` üzerinde: `quick`: 250 ms'de açılır, 200 ms'de kapanır (Emil Kowalski'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | `GlassMenu` üzerinde: hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted` (denetimin camı; açılan yüzey hep buzlu). Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | `GlassMenu` üzerinde: menüyü kendin yönet ya da kendi durumunu tutsun. |
| `GlassMenuTrigger className` | `string` | — | Buton 48px yüksekliğinde bir haptır. `w-12 px-0` onu tek bir ikon için yuvarlak yapar (`aria-label` ver). |
| `GlassMenuTrigger asChild` | `boolean` | `false` | Tetikleyiciyi kendi cam butonu yerine tek çocuğuna (bir `GlassButtonGroupItem`) koyar: menüye doğru büyüyen, grubun camı olur. |
| `GlassMenuContent side` | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | Menünün butona göre nerede durduğu. Yer yoksa öbür tarafa döner. |
| `GlassMenuContent align` | `'start' \| 'center' \| 'end'` | `'start'` | Menünün o kenar boyunca butonla nasıl hizalandığı. |
| `GlassMenuContent sideOffset` | `number` | `8` | Buton ile menü arasındaki boşluk, px olarak. |
| `GlassMenuItem onSelect` | `(event) => unknown` | — | Öğeye basılınca çalışır; ardından menü kapanır (`closeOnSelect={false}` açık tutar), Promise'in hâlâ sürüyor olsa da. |
| `GlassMenuItem destructive / disabled` | `boolean` | `false` | `destructive` öğeyi kırmızıya boyar; Sil için. `disabled` onu soluklaştırır, klavye de atlar. |
| `GlassMenuItem asChild` | `boolean` | `false` | Öğeyi kendi elemanına koyar: bir bağlantı, bir router'ın `<Link>`'i. |
| `GlassMenuItem shortcut` | `string` | — | Öğenin tuşları, `Mod+R` biçiminde. Göstermek için öğenin içine bir `GlassMenuShortcut` koy. |
| `GlassMenuCheckboxItem value` | `string` | — | Seçeneğe ad verir (zorunlu). |
| `GlassMenuCheckboxItem checked / defaultChecked / onCheckedChange` | `boolean / boolean / (checked: boolean) => void` | — | Seçeneğin durumu; senin ya da kendi tuttuğu. Açıkken sonunda bir onay işareti görünür. |
| `GlassMenuRadioGroup value / defaultValue / onValueChange` | `string / string / (value: string) => void` | — | İçindeki `GlassMenuRadioItem` öğelerinin paylaştığı tek değer; her öğe kendi `value` değerini taşır. |
| `GlassMenuGroup / GlassMenuLabel` | `children` | — | Bir öğe kümesi ve onun sakin başlığı. |
| `GlassMenuSeparator` | `className` | — | Öğeler arasında ince bir çizgi. |
| `GlassMenuSub / GlassMenuSubTrigger / GlassMenuSubContent` | `children` | — | Bir alt menü, onu açan satır ve kartı. `GlassMenuSubContent` de `side`, `align` ve `sideOffset` alır. |

## Erişilebilirlik

- `menuitem`, `menuitemcheckbox` ve `menuitemradio` satırlarından oluşan bir `menu` açan, `aria-haspopup` taşıyan bir buton (WAI-ARIA menü butonu kalıbı).
- Ok tuşları, Home ve End öğeler arasında gezer; bir harf yazmak eşleşene atlar, Enter ya da Boşluk öğeyi çalıştırır. Sağ ok alt menüyü açar, sol ok kapatır. Escape menüyü kapatıp odağı butona döndürür.
- Menü açıkken buton görünmez, ama klavye ve ekran okuyucular için oradadır: kapanınca odak ona döner.
- Yalnız ikonlu buton `aria-label` ister.
- Hareketi azalt açıksa menü anında açılıp kapanır. WebGL2 yoksa düz, buzlu bir listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/menu
