# GlassToolbar

> Bir düzenleyicinin araçları tek sırada: butonlar, toggle'lar, stil seçimi, menü. Kendine ayrılan yeri ölçer; sığmayanlar, en az önemli olandan başlayarak üç noktanın arkasındaki bir menüye katlanır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Image01Icon, Link01Icon, Redo03Icon, TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon, Undo03Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const styles = [
  { value: 'title', label: 'Title' },
  { value: 'heading', label: 'Heading' },
  { value: 'body', label: 'Body' },
] as const
const SIZE = { title: 'text-[22px] leading-7 tracking-tight', heading: 'text-lg leading-6', body: 'text-[15px] leading-6' }
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

type Look = { style: keyof typeof SIZE; bold: boolean; italic: boolean; underline: boolean; align: keyof typeof ALIGN }

const lines = [
  'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.',
  'Amara has the tickets, Joaquín brings the coffee, and the flat on Rustaveli Street has room for five.',
  'On Friday we walk up to the fort. It is an hour each way and there is no shade after ten, so we start early.',
  'The market is on the way back. Aiko wants the sour plums; everybody else wants the bread.',
]

// The bar floats over the page it writes in, and the lines go by under its glass. Change the first
// paragraph: its style, its weight, its side. Undo takes the last change back. Rest the pointer on a
// tool for its name and its keys. On a phone what does not fit is behind the three dots.
export default function Demo() {
  const [past, setPast] = useState<Look[]>([])
  const [next, setNext] = useState<Look[]>([])
  const [look, setLook] = useState<Look>({ style: 'body', bold: true, italic: false, underline: false, align: 'left' })
  const change = (part: Partial<Look>) => {
    setPast([...past, look])
    setNext([])
    setLook({ ...look, ...part })
  }
  const undo = () => {
    setNext([look, ...next])
    setLook(past[past.length - 1])
    setPast(past.slice(0, -1))
  }
  const redo = () => {
    setPast([...past, look])
    setLook(next[0])
    setNext(next.slice(1))
  }
  // A page, whose lines go by under the bar
  return (
    <div className="relative h-72 w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div tabIndex={0} role="region" aria-label="Note" className={`h-full space-y-4 overflow-y-auto px-6 pt-6 pb-24 text-[15px] leading-6 text-pretty rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`}>
        <p className={`${SIZE[look.style]} ${ALIGN[look.align]} ${look.bold ? 'font-semibold' : ''} ${look.italic ? 'italic' : ''} ${look.underline ? 'underline underline-offset-4' : ''}`}>{lines[0]}</p>
        {lines.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <GlassScrollBar />
      <GlassToolbar aria-label="Text" slack={{ y: 64 }} className="absolute inset-x-4 bottom-4 w-auto justify-items-center">
        <GlassToolbarGroup label="History">
          <GlassToolbarButton label="Undo" icon={<HugeiconsIcon icon={Undo03Icon} />} shortcut="mod+z" disabled={!past.length} onSelect={undo} />
          <GlassToolbarButton label="Redo" icon={<HugeiconsIcon icon={Redo03Icon} />} shortcut="mod+shift+z" disabled={!next.length} onSelect={redo} />
        </GlassToolbarGroup>
        <GlassToolbarSelect priority={2} label="Style" options={styles} value={look.style} onValueChange={(style) => change({ style })} />
        <GlassToolbarGroup priority={3} label="Letters">
          <GlassToolbarToggle label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} shortcut="mod+b" pressed={look.bold} onPressedChange={(bold) => change({ bold })} />
          <GlassToolbarToggle label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} shortcut="mod+i" pressed={look.italic} onPressedChange={(italic) => change({ italic })} />
          <GlassToolbarToggle label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} shortcut="mod+u" pressed={look.underline} onPressedChange={(underline) => change({ underline })} />
        </GlassToolbarGroup>
        <GlassToolbarToggleGroup priority={1} label="Align" deselectable={false} value={look.align} onValueChange={(align) => align && change({ align })}>
          <GlassToolbarToggle value="left" label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToolbarToggle value="center" label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToolbarToggle value="right" label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Insert">
          <GlassToolbarButton label="Link" icon={<HugeiconsIcon icon={Link01Icon} />} shortcut="mod+k" />
          <GlassToolbarButton label="Picture" icon={<HugeiconsIcon icon={Image01Icon} />} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
```

**Şunun için**

- Bir düzenleyici ya da pano: iş göz önündeyken tekrar tekrar kullanılan, gruplar hâlinde birçok küçük araç.
- Aynı kodla hem telefona hem geniş bir pencereye sığması gereken bir eylem sırası.

**Şunun için değil**

- Tek bir şey üzerinde iki ila beş eylem: Button Group kullan.
- Bir uygulamanın türlerine göre tüm komutları: Menubar kullan, sık kullanılanlar için altına bir Toolbar koy.
- Seçilen satırlarla yapılabilecekler: Action Bar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toolbar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tek sekme durağı, ok tuşları, toggle'lar, menüler, ipuçları, odak, ARIA) UI SDK'nın Toolbar, Toggle, Menu ve Tooltip'inden gelir; bu yüzden Toolbar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import {
  GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup,
} from '@/components/liquid-glass/glass-toolbar'

// A toolbar only writes its shortcuts down: bind them where the action is.
useShortcut('mod+z', undo)

<GlassToolbar aria-label="Text">
  <GlassToolbarGroup label="History">
    <GlassToolbarButton label="Undo" icon={<UndoIcon />} shortcut="mod+z" onSelect={undo} />
    <GlassToolbarButton label="Redo" icon={<RedoIcon />} shortcut="mod+shift+z" onSelect={redo} />
  </GlassToolbarGroup>
  <GlassToolbarSelect priority={2} label="Style" options={styles} value={style} onValueChange={setStyle} />
  <GlassToolbarGroup priority={3} label="Letters">
    <GlassToolbarToggle label="Bold" icon={<BoldIcon />} shortcut="mod+b" pressed={bold} onPressedChange={setBold} />
    <GlassToolbarToggle label="Italic" icon={<ItalicIcon />} shortcut="mod+i" pressed={italic} onPressedChange={setItalic} />
  </GlassToolbarGroup>
  <GlassToolbarToggleGroup priority={1} label="Align" value={align} onValueChange={setAlign}>
    <GlassToolbarToggle value="left" label="Left" icon={<AlignLeftIcon />} />
    <GlassToolbarToggle value="center" label="Centre" icon={<AlignCenterIcon />} />
  </GlassToolbarToggleGroup>
</GlassToolbar>
```

Doğrudan çubukta duran her şey bütün olarak katlanır: önce en düşük `priority`, eşitlerde sonuncusu. Kendi durumunu tutan bir araç (`defaultPressed`, `defaultValue`) katlanıp geri gelirken onu korur; odak da öyle. Çubukta araç bir ikondur, adı ve tuşları ipucunda çıkar; `showLabel` adı da yazar. Çubuk varsayılan olarak sayfanın üstünde yüzen tek bir cam gövdedir. Altından sayfa kayıyorsa `slack={{ y: 64 }}` ver.

Bir metin düzenleyicide çubuğa `onMouseDown={(event) => event.preventDefault()}` ver: bir araca basmak imleci ve seçimi olduğu yerde bırakır.

## Örnekler

### Gittikçe daralan yer

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, Flag02Icon, MailOpenIcon, Tag01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'

// Drag the slider: the window gets narrower, and the groups fold into the three dots, the least
// important first (`priority`). Archive and Delete go last. The bar is `plain`: a row along the top of
// what it is for, each group a body by itself, and the dots' glass is what grows into the menu.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex min-h-[26rem] w-full max-w-xl flex-col items-center gap-6">
      {/* A window, with bars of glass at its top */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]" style={{ width: `${width}%` }}>
        <GlassToolbar variant="plain" aria-label="Message" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          <GlassToolbarGroup priority={3} label="Message">
            <GlassToolbarButton label="Archive" icon={<HugeiconsIcon icon={ArchiveIcon} />} showLabel shortcut="e" />
            <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} shortcut="mod+backspace" destructive />
          </GlassToolbarGroup>
          <GlassToolbarGroup priority={1} label="Later">
            <GlassToolbarButton label="Snooze" icon={<HugeiconsIcon icon={Clock01Icon} />} shortcut="h" />
            <GlassToolbarButton label="Mark as unread" icon={<HugeiconsIcon icon={MailOpenIcon} />} shortcut="shift+u" />
            <GlassToolbarButton label="Flag" icon={<HugeiconsIcon icon={Flag02Icon} />} />
          </GlassToolbarGroup>
          <GlassToolbarMenu priority={2} label="Label" icon={<HugeiconsIcon icon={Tag01Icon} />} showLabel>
            <GlassMenuItem>Travel</GlassMenuItem>
            <GlassMenuItem>Receipts</GlassMenuItem>
            <GlassMenuItem>Family</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarGroup label="Share" className="ms-auto">
            <GlassToolbarButton label="Invite" icon={<HugeiconsIcon icon={UserAdd01Icon} />} showLabel />
          </GlassToolbarGroup>
        </GlassToolbar>
        <div className="p-5 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Keys for the flat</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Come any time after four. The keys are with Nino in the shop downstairs, and the heating takes an hour to notice you.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={52} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

`variant="plain"`, ait olduğu şeyin tepesi boyunca uzanan bir sıradır: çubuğun kendisi yoktur ve her grup, iç içe Button Group'lar gibi, ayrı bir cam gövdedir. Yeri kadar geniştir; bu yüzden bir gruptaki `ms-auto` onu öteki uca gönderir. `GlassToolbarMenu` kendi menüsünü açar, katlandığında bir alt menü olur.

### Yan kenar boyunca

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CircleIcon, GridIcon, PaintBoardIcon, RotateClockwiseIcon, SquareIcon, TriangleIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'

const COLOURS = { Coral: '#ff6b5e', Saffron: '#f5a524', Lagoon: '#12a594' }
const SHAPES = { circle: 'M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92z', square: 'M12 12h76v76H12z', triangle: 'M50 8 96 90H4z' }

// Down the side of a board, at `size="lg"`. One shape is always chosen (`deselectable={false}`), the
// colours are in a menu that opens beside the bar, and the grid is a tool that is on or off. The tools
// keep to one tab stop: the up and down arrows go along them.
export default function Demo() {
  const [shape, setShape] = useState<keyof typeof SHAPES>('circle')
  const [colour, setColour] = useState<keyof typeof COLOURS>('Coral')
  const [turn, setTurn] = useState(0)
  const [grid, setGrid] = useState(true)
  // A board, under the bar
  return (
    <div className="relative flex h-80 w-full max-w-lg items-center justify-center overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      {grid && (
        <div aria-hidden className="absolute -inset-px grid grid-cols-[repeat(auto-fill,32px)]">
          {Array.from({ length: 160 }, (_, i) => (
            <span key={i} className="size-8 border-e border-b border-black/8 dark:border-white/8" />
          ))}
        </div>
      )}
      <svg viewBox="0 0 100 100" role="img" aria-label={`${colour} ${shape}`} className="relative size-40 transition-[rotate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none" style={{ rotate: `${turn * 45}deg` }}>
        <path d={SHAPES[shape]} fill={COLOURS[colour]} />
      </svg>
      <GlassToolbar aria-label="Board" orientation="vertical" size="lg" className="absolute start-3 top-3 h-[calc(100%-1.5rem)] content-center">
        <GlassToolbarToggleGroup priority={1} label="Shape" deselectable={false} value={shape} onValueChange={(next) => next && setShape(next)}>
          <GlassToolbarToggle value="circle" label="Circle" icon={<HugeiconsIcon icon={CircleIcon} />} />
          <GlassToolbarToggle value="square" label="Square" icon={<HugeiconsIcon icon={SquareIcon} />} />
          <GlassToolbarToggle value="triangle" label="Triangle" icon={<HugeiconsIcon icon={TriangleIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Board">
          <GlassToolbarMenu label="Colour" icon={<HugeiconsIcon icon={PaintBoardIcon} />}>
            <GlassMenuRadioGroup value={colour} onValueChange={(next) => setColour(next as keyof typeof COLOURS)}>
              {Object.entries(COLOURS).map(([name, hex]) => (
                <GlassMenuRadioItem key={name} value={name} closeOnSelect>
                  <span aria-hidden className="size-4 rounded-full" style={{ background: hex }} />
                  {name}
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassToolbarMenu>
          <GlassToolbarButton label="Turn" icon={<HugeiconsIcon icon={RotateClockwiseIcon} />} shortcut="r" onSelect={() => setTurn(turn + 1)} />
          <GlassToolbarToggle label="Grid" icon={<HugeiconsIcon icon={GridIcon} />} pressed={grid} onPressedChange={setGrid} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
```

`orientation="vertical"` ile yüksekliğine göre katlanır; menüler ve ipuçları yanında açılır. Orada bir seçime ya da menüye `icon` ver: yalnızca onu gösterir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `variant` | `'glass' \| 'plain'` | `'glass'` | Yüzen tek bir cam gövde ya da yeri kadar geniş, her grubu ayrı bir gövde olan bir sıra. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Hepsinin yüksekliği: 32, 40 ya da 48 px, Button Group gibi. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Enine ya da ait olduğu şeyin yanı boyunca. |
| `tone` | `'blue' \| 'neutral' \| 'green' \| 'orange' \| 'red'` | `'blue'` | Açık olan aracın rengi, Toggle'daki gibi. |
| `aria-label` | `string` | `'Tools'` | Çubuğa ekran okuyucu için ad verir. |
| `moreLabel` | `string` | `'More tools'` | Ekran okuyucunun üç nokta için söylediği ve ipuçlarında yazan söz. |
| `disabled` | `boolean` | `false` | Hiçbir araç kullanılamaz. Yine de ulaşılabilirler. |
| `loop` | `boolean` | `true` | Ok tuşlarının son araçtan ilkine dönüp dönmediği. |
| `controller` | `ToolbarController` | — | `createToolbarController()`: odağı dışarıdan çubuğa koyar, örneğin Alt+F10 için. |
| `slack` | `number \| { x?: number; y?: number }` | `0` | `glass`: sayfa altından kayarken yerinde duran bir çubuk için sayfa resmindeki pay (px). |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: içinde açılan ve değişen her şey 250 ms sürer. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | İçinde durduğu yerin üzerinde (varsayılan `w-full`, yan kenarda `h-full`): sığmadığı yerde katlanır. `justify-items-center` onu ortaya alır. |
| `priority` | `number` | `0` | Doğrudan çubukta duran her şeyin, kendi bileşeninin de üzerinde: ne kadar kaldığı. En düşük olan önce katlanır; `Infinity` hiç katlanmaz. Bu parçalardan olmayan (bir alan, yüzler) hiç katlanmaz. |
| `GlassToolbarGroup label` | `string` | — | Araçlarının ne için olduğu: ekran okuyucu için ve menüde satırlarının üstünde. |
| `GlassToolbarGroup disabled` | `boolean` | `false` | Araçlarının hiçbiri kullanılamaz. |
| `GlassToolbarButton label / icon / shortcut` | `string / ReactNode / string` | — | Adı, ikonu ve aynı işi yapan tuşlar (`mod+z`): gösterilir, bağlanmaz. Toggle da bunları alır; seçim ve menü ilk ikisini. |
| `GlassToolbarButton showLabel` | `boolean` | — | Adı çubukta, ikonun yanında yazar. Varsayılan: ikon yoksa. |
| `GlassToolbarButton onSelect` | `() => void` | — | Çubukta ya da menüde seçilince çalışır. |
| `GlassToolbarButton destructive` | `boolean` | `false` | Kırmızı: geri alınamayan işler için. |
| `GlassToolbarButton disabled` | `boolean` | `false` | Kullanılamaz; ok tuşları yine ulaşır. Her araç bunu alır. |
| `GlassToolbarButton asChild` | `boolean` | `false` | Onu kendi boş bağlantına koyar: `<GlassToolbarButton asChild label="Help"><a href="/help" /></GlassToolbarButton>`. |
| `GlassToolbarToggle pressed / defaultPressed / onPressedChange` | `boolean / boolean / (pressed: boolean) => void` | — | Tek başına: açık olup olmadığı; sen tutarsın ya da kendisi tutar. |
| `GlassToolbarToggle value` | `string` | — | Bir `GlassToolbarToggleGroup` içinde: grubun değerine eklediği. |
| `GlassToolbarToggleGroup value / defaultValue / onValueChange` | `string \| null (string[] with multiple)` | — | Açık olan; sen tutarsın ya da kendisi tutar. |
| `GlassToolbarToggleGroup multiple` | `boolean` | `false` | Birkaçı aynı anda açık olabilir: değer o zaman bir dizidir. |
| `GlassToolbarToggleGroup deselectable` | `boolean` | `true` | `multiple` yokken: açık olana basmanın onu bırakıp bırakmadığı. |
| `GlassToolbarSelect options` | `{ value, label, icon?, disabled? }[]` | — | Seçilebilecekler. Çubuk seçileni gösterir ve en uzunu için yer tutar; böylece yanındaki hiçbir şey kımıldamaz. |
| `GlassToolbarSelect value / defaultValue / onValueChange` | `string \| null` | — | Seçilen; sen tutarsın ya da kendisi tutar. Seçilen yoksa `label` görünür. |
| `GlassToolbarMenu children` | `ReactNode` | — | Menu'nün parçaları: öğeler, onay kutuları, radyolar, gruplar. Sayfasına bak. |

## Erişilebilirlik

- WAI-ARIA toolbar kalıbı: hepsi için tek sekme durağı, bırakıldığı yerden yeniden girilir. ← ve → (yan kenarda ↑ ve ↓; metin sağdan sola akıyorsa tersi), Home ve End araçlar arasında gezer.
- Her aracın adı `label`'ıdır; bir seçim adını ve seçileni söyler. Toggle, çubukta da menü satırıyken de açık olup olmadığını söyler.
- Odağın üzerinde olduğu araç katlanınca odak üç noktaya, noktalar gidince son araca geçer. Devre dışı bir araca yine ulaşılabilir.
- Hareketi azalt açıksa menüler anında oradadır ve toggle'ın rengi belirerek gelir; WebGL2 yoksa düz, buzlu bir çubuktur.

Source: https://liquidglasskit.vercel.app/tr/docs/toolbar
