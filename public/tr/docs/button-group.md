# GlassButtonGroup

> Tek bir cam gövdede ilişkili eylemler. Butonlar tek bir merceği paylaşır: herhangi birinin üstüne gel, bütün gövde şişer.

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

**Şunun için**

- Aynı şey üzerinde iki ila beş eylem: bir iletiyle yapılabilecekler, harita kontrolleri.
- Yanında seçenekleriyle bir ana eylem; aralarında bir ayraç.

**Şunun için değil**

- Birinin seçili kaldığı seçenekler arasında seçim: Tabs kullan.
- Tek bir eylem: Button kullan.
- İlişkisiz eylemler: tek gövde, birbirlerine ait olduklarını söyler.
- Alışılmış tek bir eylem ve birkaç çeşidi: Split Button kullan. Her genişliğe sığması gereken çok sayıda araç: Toolbar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Menu ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json
```

> Grup bir araç çubuğudur ve davranışı (tek Tab durağı, öğeler arasında ok tuşları, erişilebilir kalan devre dışı öğeler, ARIA) UI SDK'dan gelir; bu yüzden Button Group `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

<GlassButtonGroup aria-label="Message">
  <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>
  <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>
  <GlassButtonGroupSeparator />
  <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
</GlassButtonGroup>
```

Cam, grubun kendisidir ve ışığı ve gölgesiyle Button'ın camıdır. Sen boyamadıkça arkasındaki sayfayı büken berrak camdır (`clear`). Öğeleri onun içinde duran, kendi camı olmayan sade butonlardır. İçine Button koyma: mercek içindeki mercek hiçbir şeyi bükmez. Öğeler imleç altında kendi arka planlarını almaz: grubun tamamı adına cam karşılık verir.

## Birlikte ve ayrı

Bazı eylemleri tek gövdede, bazılarını ayrı tutmak için grupları iç içe koy. Dıştaki grup cam çizmez: içtekileri aralarında boşlukla dizer; tek öğeli bir grup da ayrı duran bir butondur.

```tsx
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem aria-label="Back" className="px-0"><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>
```

## Yazısını gösteren ikon

Bir ikon öğesine yazısını `reveal` ile ver: imleç altında ya da klavye odağı üstündeyken yazı ikonun yanına gelir, sonra yine gider. Parmak altında da gelir ve parmak kalktıktan sonra bir an kalır. İkon yerinde kalır; gövde yazıya yer açmak için büyür: yumuşak başlayıp yumuşak biten 320 ms içinde. Yanındaki gövdeler kenara çekilir, camları da onlarla gider. Yazı aynı zamanda öğenin `aria-label`'ıdır, başka bir ad gerekmez. Öğe dururken kendiliğinden karedir: `px-0` ekleme. Öğedeki `--glass-open: 1` yazıyı açık tutar; `sm:[--glass-open:1]` gibi bir kırılım sınıfı, yer olan yerde etiket, olmayan yerde yazısını gösteren bir ikon verir. Yukarıdaki örnekte Back ve Snooze her zaman ikondur, Archive ve Report ise telefonda. Geçiş, `glass-layer.tsx` içindeki `GlassReveal`'ın `keep` ile kullanımıdır; `keep` olmadan yazı ikonun yerini alır, bir Toast listesinin başlığındaki gibi. Kendi butonun için onu, süresi için `GLASS_REVEAL` ve yanındaki cam için `followGlass` ile birlikte kullan.

```tsx
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem reveal="Back" onClick={back}><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>
```

## Menüyle

Sığmayan eylemler için bir grubu Menu ile sar ve tetikleyicisini `asChild` ile üç noktaya koy: grubun camı menüye doğru büyür, noktalar gider; kapanırken aynı yoldan geri döner. Yukarıdaki örnek bunu yapıyor. Dropdown Menu de aynı şekilde çalışır. Menu ve Dropdown Menu sayfalarına bak.

## Örnekler

### Bölünmüş buton, metin ve boyutlar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon, CopyIcon, GitBranchIcon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText } from '@/components/liquid-glass/glass-button-group'

// Clear glass on the page's own colour, with nothing behind it to bend. Top: a split button, the main action
// and its options in one body. Bottom: text that is not a button, and the three sizes.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <GlassButtonGroup size="lg">
          <GlassButtonGroupItem>Follow</GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Follow options">
            <HugeiconsIcon icon={ChevronDownIcon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup size="lg">
          <GlassButtonGroupText>
            <HugeiconsIcon icon={GitBranchIcon} />
            main
          </GlassButtonGroupText>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem>
            <HugeiconsIcon icon={CopyIcon} />
            Copy
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassButtonGroup key={size} size={size}>
            <GlassButtonGroupItem>Cut</GlassButtonGroupItem>
            <GlassButtonGroupItem>Copy</GlassButtonGroupItem>
            <GlassButtonGroupItem>Paste</GlassButtonGroupItem>
          </GlassButtonGroup>
        ))}
      </div>
    </div>
  )
}
```

Camı gruba verdiğin `bg-blue-600 text-white` gibi sıradan bir sınıfla boya; vermezsen sayfayı büken berrak camdır, `material="tinted"` onu beyaz yapar. Ana eylem ile küçük ikinci öğe arasındaki ayraç bölünmüş bir buton yapar. `GlassButtonGroupText` buton olmayan metindir: bir birim, bir dal adı, bir sayı.

### Dikey

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { LocateFixedIcon, MinusIcon, PlusIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

// `orientation="vertical"` stacks the items, and the separators turn with them. Here it is
// the zoom control of a map drawn in flat colour: blocks, a park, water and two roads.
export default function Demo() {
  const [zoom, setZoom] = useState(3)
  return (
    <div className="relative isolate flex h-80 w-full max-w-xl items-center justify-end overflow-hidden rounded-3xl bg-stone-200 pr-8 dark:bg-stone-800">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-0 right-0 h-28 w-56 bg-sky-400 dark:bg-sky-700" />
        <span className="absolute right-24 bottom-0 h-36 w-40 bg-emerald-400 dark:bg-emerald-700" />
        <span className="absolute top-8 left-8 h-24 w-40 rounded-xl bg-stone-300 dark:bg-stone-700" />
        <span className="absolute bottom-8 left-8 h-28 w-28 rounded-xl bg-stone-300 dark:bg-stone-700" />
        <span className="absolute bottom-8 left-44 h-28 w-24 rounded-xl bg-amber-300 dark:bg-amber-600" />
        <span className="absolute inset-x-0 top-36 h-5 bg-white dark:bg-stone-600" />
        <span className="absolute inset-y-0 right-16 w-5 bg-white dark:bg-stone-600" />
        <span className="absolute top-12 left-12 text-sm font-semibold text-stone-500 dark:text-stone-400">Zoom {zoom}</span>
      </div>
      <GlassButtonGroup aria-label="Map" orientation="vertical" size="lg">
        <GlassButtonGroupItem aria-label="Zoom in" disabled={zoom === 5} onClick={() => setZoom(zoom + 1)} className="px-0">
          <HugeiconsIcon icon={PlusIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 1)} className="px-0">
          <HugeiconsIcon icon={MinusIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="My location" className="px-0">
          <HugeiconsIcon icon={LocateFixedIcon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
```

`orientation="vertical"` öğeleri üst üste dizer; ayraçlar onlarla birlikte döner, gövde de öğeleriyle eş merkezli köşeler alır. Yalnız ikonlu öğelerde kare kalmaları için `px-0` ekle ve her birine `aria-label` ver.

> Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `bare` | `boolean` | `false` | `GlassButtonGroup` üzerinde: kendi camı olmaz; başka bir cam gövdede (bir Toolbar) duran grup için. |
| `backdrop` | `string` | — | `GlassButtonGroup` üzerinde, berrak cam: kendi zeminindeki bir grup için, içeriğini büktüğü atanın CSS seçicisi. Varsayılan: sayfa. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassButtonGroup` üzerinde: `quick`: etiket yaklaşık 400 ms yerine 250 ms'de değişir (Emil Kowalski'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yan yana ya da üst üste. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Yatay grubun yüksekliği: 32, 40 ya da 48 px. Öğeler buna uyar. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear sayfayı büker. Kendi `bg-*` sınıfını verirsen `tinted` olur ve o rengi alır; sınıf vermeden `tinted` beyazdır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; yalnız clear cam. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint` verirsen `liquid`. |
| `tint` | `number` | `0.6` | Yalnız clear: renk tonunun arkayı ne kadar örttüğü (0–1). |
| `disabled` | `boolean` | `false` | Bütün öğeleri kullanılamaz yapar. Ok tuşlarıyla erişilebilir kalırlar; grup Tab durağını korur. |
| `loop` | `boolean` | `true` | Ok tuşlarının son öğeden ilkine dönüp dönmediği. En dıştaki gruba verilir. |
| `…rest` | `div attributes` | — | Gruba aktarılır (`aria-label`, `className`…). |
| `GlassButtonGroupItem asChild` | `boolean` | `false` | Öğeyi `<button>` yerine tek çocuk öğesinde çizer (router `<Link>`; bağlantı olarak kalır). Aksi halde buton özniteliklerini alır (`onClick`, `disabled`…); devre dışı bir öğe ok tuşlarıyla erişilebilir kalır, basılınca bir şey yapmaz. |
| `GlassButtonGroupItem reveal` | `string` | — | İkon olan bir öğenin yazısı: imleç altında ya da klavye odağında ikonun yanına gelir, sonra yine gider; parmak altında bir an kalır. Sen başka bir tane vermedikçe öğenin `aria-label`'ı da odur. Öğedeki `--glass-open: 1` yazıyı açık tutar (`sm:[--glass-open:1]`). `asChild` ile kullanılmaz. |
| `GlassButtonGroupSeparator` | `className` | — | İki öğe arasında ince bir çizgi. Grupla birlikte döner. |
| `GlassButtonGroupText` | `span attributes` | — | Buton olmayan metin. |

## Erişilebilirlik

- Grup `role="toolbar"` taşır: `aria-label` ya da `aria-labelledby` ile adlandır. İçine konan bir grup aynı araç çubuğunun bir `group`'udur.
- Tab grupta bir kez durur: en son odaklanan öğede. Ok tuşları öğeler arasında gezer (dikey grupta yukarı ve aşağı), Home ve End ilk ve son öğeye gider, Tab gruptan çıkar.
- Her öğe gerçek bir `<button>`: Enter ve Space basar. Devre dışı bir öğe `aria-disabled` ile ok tuşlarının yolunda kalır; ekran okuyucu onu yine bulur.
- Yalnız ikonlu öğeler `aria-label` ister. Ayraçlar `role="separator"` taşır.
- WebGL2 yoksa düz CSS rengini korur.

Source: https://liquidglasskit.vercel.app/tr/docs/button-group
