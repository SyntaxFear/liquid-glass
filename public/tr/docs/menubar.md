# GlassMenubar

> Bir uygulamanın tepesinde File, Edit, View: tek bir cam gövdede sözcükler. Birini aç, çubuk boyunca ilerle; menünün camı seninle gelir ve vardığı her menü kadar olur.

```tsx
'use client'

import { useState } from 'react'

import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press File: the glass of its menu grows out of the word. Now move along the bar, or press and hold
// and move: the same glass goes with you from menu to menu, and is as large as each. With the
// keyboard, ← and → go along the bar, open or not, and ↓ goes into the menu.
// Behind it, only the Press demo's fine grid on the page's own colour.
export default function Demo() {
  const [days, setDays] = useState(true)
  const [notes, setNotes] = useState(false)
  const [zoom, setZoom] = useState('100')
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenubar aria-label="Itinerary" className="justify-center">
        <GlassMenubarMenu>
          <GlassMenubarTrigger>File</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+n">
              New trip
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+o">
              Open…
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>Open recent</GlassMenuSubTrigger>
              <GlassMenuSubContent>
                <GlassMenuItem>Georgia in May</GlassMenuItem>
                <GlassMenuItem>Lisbon</GlassMenuItem>
                <GlassMenuItem>Oslo, long weekend</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem shortcut="mod+p">
              Print
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+z">
              Undo
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+shift+z" disabled>
              Redo
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>View</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuCheckboxItem value="days" checked={days} onCheckedChange={setDays}>
              Day by day
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="notes" checked={notes} onCheckedChange={setNotes}>
              Notes
            </GlassMenuCheckboxItem>
            <GlassMenuSeparator />
            <GlassMenuGroup>
              <GlassMenuLabel>Zoom</GlassMenuLabel>
              <GlassMenuRadioGroup value={zoom} onValueChange={setZoom}>
                <GlassMenuRadioItem value="100">Actual size</GlassMenuRadioItem>
                <GlassMenuRadioItem value="fit">Fit the window</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuGroup>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Help</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem>Keyboard shortcuts</GlassMenuItem>
            <GlassMenuItem>Write to us</GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
      </GlassMenubar>
    </div>
  )
}
```

**Şunun için**

- Bir düzenleyici ya da içinde saatlerce çalışılan, bir araç çubuğunun gösterdiğinden çok komutu olan bir uygulama.
- İnsanların türüne göre aradığı ve kısayollarını orada öğrendiği komutlar.

**Şunun için değil**

- Bir sitenin ya da uygulamanın bölümleri: Navigation Menu, Tab Bar ya da Sidebar kullan.
- Tek bir menü ya da hep aynı kalan birkaç eylem: Menu ya da Button Group kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menubar.json
```

> Davranış (çubuk boyunca ve menülerin içinde tuşlar, işaretçinin yolu, harfle atlama, odak, ARIA) UI SDK'nın Menubar ve Menu'sünden gelir; bu yüzden Menubar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'

// A menu only writes its shortcuts down: bind them where the action is.
useShortcut('mod+s', save)

<GlassMenubar aria-label="Editor">
  <GlassMenubarMenu>
    <GlassMenubarTrigger>File</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={openFile}>Open…</GlassMenuItem>
      <GlassMenuItem shortcut="mod+s" onSelect={save}>Save <GlassMenuShortcut /></GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
  <GlassMenubarMenu>
    <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={undo}>Undo</GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
</GlassMenubar>
```

Bir menü, Menu butonundan nasıl büyürse sözcüğünden öyle büyür ve basar basmaz açılır; böylece basıp bir komuta ilerleyebilir ve bırakabilirsin. Çubuk boyunca hiçbir şey kapanıp açılmaz: cam tek bir yüzeydir; bir menünün kutusundan sonrakininkine 250 ms içinde, onu hiç aşmadan gider ve yeni satırlar onunla birlikte gelir. Yarı yolda geri çevrilirse bulunduğu yerden devam eder. Klavye menüleri anında değiştirir. Menülerin içinde duranlar Menu'nün kendi parçalarıdır.

## Örnekler

### Sözcüklere yer kalmayınca

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const menus = [
  { word: 'File', items: ['New trip', 'Open…', 'Print'] },
  { word: 'Edit', items: ['Undo', 'Redo', 'Find…'] },
  { word: 'View', items: ['Day by day', 'Map', 'Costs'] },
  { word: 'Share', items: ['Invite someone', 'Copy the link'] },
]

// Drag the slider: the window gets narrower, and where the words no longer fit the bar folds into one
// menu, with a submenu for each of them. The children are the same; nothing is written twice.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex h-[22rem] w-full max-w-md flex-col items-center gap-6">
      {/* A page: the bar is glass over it. */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]" style={{ width: `${width}%` }}>
        <GlassMenubar size="sm" aria-label="Window" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          {menus.map(({ word, items }) => (
            <GlassMenubarMenu key={word}>
              <GlassMenubarTrigger>{word}</GlassMenubarTrigger>
              <GlassMenubarContent>
                {items.slice(0, 2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
                {items.length > 2 && <GlassMenuSeparator />}
                {items.slice(2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
              </GlassMenubarContent>
            </GlassMenubarMenu>
          ))}
        </GlassMenubar>
        <div className="p-4 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Georgia in May</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Land in Tbilisi on Monday at 16:40. The baths are booked for Tuesday, and the car for Kazbegi waits on Wednesday morning.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

Çubuk, içinde durduğu yere göre kendini ölçer. Sözcükleri sığmadığında, her menüsünün bir alt menü olduğu tek bir Menu'ye katlanır; yer açılınca geri açılır ve odak onunla kalır. Çocukları bir kez yazarsın. `menuLabel` o tek düğmenin sözcüğüdür.

## Klavyeden

Masaüstü uygulamaları F10 ile odağı çubuğa koyar. Bunu bir denetleyici yapar.

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, createMenubarController } from '@/components/liquid-glass/glass-menubar'

const bar = createMenubarController()

useShortcut('f10', () => bar.focus(), { allowInInput: true })

<GlassMenubar aria-label="Editor" controller={bar}>…</GlassMenubar>
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Button Group gibi. |
| `aria-label` | `string` | `'Main menu'` | Çubuğa ekran okuyucu için ad verir. |
| `menuLabel` | `string` | `'Menu'` | Katlandığı tek menünün sözcüğü. |
| `disabled` | `boolean` | `false` | Hiçbir menü açılmaz. Sözcüklere yine ulaşılabilir. |
| `loop` | `boolean` | `true` | Ok tuşlarının son menüden ilkine dönüp dönmediği. |
| `controller` | `MenubarController` | — | `createMenubarController()`: dışarıdan `focus`, `close` ve `isOpen`. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: menü 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Çubuğun hangi cam olduğu; menüler hep buzludur. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | İçinde durduğu yerin üzerinde (varsayılan `w-full`). Çubuk sözcükleri kadar geniştir; `justify-center` onu ortaya alır. |
| `GlassMenubarMenu open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Bir menüyü kendin yönet ya da kendi durumunu tutsun. |
| `GlassMenubarTrigger disabled` | `boolean` | `false` | Sözcüğü soluklaştırır ve menüsünü kapalı tutar. |
| `GlassMenubarTrigger children` | `ReactNode` | — | Sözcük ya da `aria-label` taşıyan bir ikon. |
| `GlassMenubarContent className` | `string` | — | Menünün üzerinde: genişliği (`min-w-56`). |
| `GlassMenuItem …` | `Menu` | — | Bir menünün içinde duran her şey Menu'nündür: onun sayfasına bak. |

## Erişilebilirlik

- WAI-ARIA menubar kalıbı: tek sekme durağı; ← ve → (metin sağdan sola akıyorsa tersi), Home, End ve harf yazmak sözcükler arasında gezer; ↓, Enter ya da Boşluk menüyü ilk öğesinde, ↑ son öğesinde açar.
- Bir menüde ← ve → yandaki menüye ya da bir alt menünün içine ve dışına götürür. Escape menüyü kapatır ve odağı sözcüğüne geri koyar.
- Devre dışı bir sözcüğe ulaşılabilir ve okunabilir, ama açılmaz.
- Katlandığında, Menu gibi, menü açan bir düğmedir. Hareketi azalt açıksa hiçbir şey yol almaz; WebGL2 yoksa düz, buzlu bir çubuk ve listelerdir.

Source: https://liquidglasskit.vercel.app/tr/docs/menubar
