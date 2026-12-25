# GlassFloatingWindow

> Sen çalışmaya devam ederken sayfanın üstünde duran küçük bir pencere: sürükle, bir köşeye fırlat, kenarlarından çek ya da bir hapa katla.

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { FOCUS, Glyph, PRESS } from '@/components/liquid-glass/glass-parts'

const colours = [
  { name: 'Blue', value: '#0a84ff' },
  { name: 'Green', value: '#30d158' },
  { name: 'Yellow', value: '#ffd60a' },
  { name: 'Orange', value: '#ff9f0a' },
  { name: 'Red', value: '#ff375f' },
  { name: 'Purple', value: '#bf5af2' },
]

// An editor in a frame, with its inspector over the canvas. Drag it by its title bar and let go: it
// glides on and stops at the edge. Pull a side to size it; the minus folds it into a pill in its corner,
// and a press on the pill opens it again. The canvas stays in use all the while. (`inline` keeps the
// window in this frame; without it, it floats over the whole page.)
export default function Demo() {
  const [colour, setColour] = useState(colours[0].value)
  const [size, setSize] = useState(56)
  const [corner, setCorner] = useState(24)
  return (
    // A page: the canvas the window floats over.
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5">
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" />
        <span className="col-span-4 rounded-2xl bg-[#ffd60a]" />
        <span className="col-span-3 rounded-2xl bg-[#64d2ff]" />
        <span className="row-span-3 rounded-2xl bg-[#ff375f]" />
        <span className="col-span-3 row-span-2 rounded-2xl bg-[#30d158]" />
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="transition-[border-radius] duration-150" style={{ width: `${size * 3}px`, height: `${size * 2}px`, background: colour, borderRadius: corner }} />
      </div>
      <GlassFloatingWindow inline title="Shape" corner="top-end" width={260}>
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Colour" className="flex justify-between">
            {/* A swatch is its own colour, with a check on the one that is taken, as Color Picker's. */}
            {colours.map(({ name, value }) => (
              <button key={value} type="button" aria-label={name} aria-pressed={value === colour} onClick={() => setColour(value)} className={`grid size-7 cursor-pointer place-items-center rounded-full text-black forced-color-adjust-none ${PRESS} ${FOCUS}`} style={{ background: value }}>
                {value === colour && <Glyph name="check" />}
              </button>
            ))}
          </div>
          <RangeSlider label="Size" value={size} onChange={setSize} min={24} max={100} size="sm" />
          <RangeSlider label="Corners" value={corner} onChange={setCorner} max={64} size="sm" />
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

**Şunun için**

- Sayfayı kullanırken elinin altında tuttuğun bir şey: bir denetçi, bir katman listesi, notlar.
- Bu sırada süren bir şey: bir arama, bir video, bir yükleme.

**Şunun için değil**

- Yanıtlanması gereken bir soru: Dialog kullan.
- Sayfanın yanında yapılıp sonra kaldırılan bir şey: Sheet kullan.
- Tek bir kontrol hakkında biraz daha fazlası: Popover kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-window.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

> Davranış burada yazılmıştır: UI SDK'da böyle bir parça yoktur. Yine de pencere Dialog'un camına dayanır; bu yüzden Floating Window `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

<GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
  <Inspector />
</GlassFloatingWindow>
```

Baştan ya da `open` dediğinde oradadır ve odağı almaz: sayfa kullanımda kalır. Başlık çubuğundan sürükle ve bırak: süzülmeye devam eder ve ekranın kenarına 16 px kala durur; `snap` ile en yakın köşeye gider. Eksi işareti onu kendi köşesinde bir hapa katlar. Kenarlarından çekilene kadar içindekiler kadar uzundur, ekran değişince köşesinde kalır ve hiçbir zaman kenarı aşmaz. Birden çoksa kullandığın öndedir.

480 px'ten dar bir ekranda (`inline` ile bir kutuda) Sheet gibi altta durur: aşağı çekince katlanır. Haplar o zaman açık olanın altında yan yana dizilir.

## Örnekler

### Bütün sayfanın üstünde bir arama

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon, Mic01Icon, MicOff01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

/** Where you would have the other side's `<video>`: Amina, in flat shapes. */
function Face() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Amina" className="block w-full">
      <path fill="#7fb7be" d="M0 0h160v100H0z" />
      <path fill="#d3f3ee" d="M104 10h44v48h-44z" />
      <path fill="#7fb7be" d="M124 10h4v48h-4zm-20 22h44v4h-44z" />
      <path fill="#dacc3e" d="M34 100c0-20 14-30 34-30s34 10 34 30z" />
      <path fill="#3b2a26" d="M44 48c0-18 10-28 24-28s24 10 24 28v22c0 6-48 6-48 0z" />
      <path fill="#b9785a" d="M61 60h14v14c0 6-14 6-14 0z" />
      <path fill="#cf8d6c" d="M54 44c0-10 5-14 14-14s14 4 14 14c0 14-5 23-14 23s-14-9-14-23z" />
      <path fill="#3b2a26" d="M52 44c0-12 6-18 16-18s16 6 16 18c-6-2-12-6-15-11-3 5-10 9-17 11z" />
      <path fill="none" stroke="#7d4a35" strokeWidth="1.6" strokeLinecap="round" d="M63 56c3 3 7 3 10 0" />
    </svg>
  )
}

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Start the call: its window stands over the page, in the corner it was left in the last time, and the
// page stays in use. Throw it: with `snap` it goes to the nearest corner. Fold it, and the pill says how
// long the call has been. On a phone it stands at the foot.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!open) return setSeconds(0)
    const timer = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(timer)
  }, [open])
  return (
    <div className="flex h-40 items-center justify-center">
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Call02Icon} />} iconPosition="start" disabled={open} onClick={() => setOpen(true)}>
        Call Amina
      </GlassButton>
      <GlassFloatingWindow
        open={open}
        onOpenChange={setOpen}
        title={
          <>
            Amina <span className="ms-1 font-normal tabular-nums opacity-70">{time(seconds)}</span>
          </>
        }
        snap
        resizable={false}
        width={280}
        storageKey="call-window"
        closeLabel="Hang up"
        bodyClassName="p-0"
      >
        <Face />
        <div className="flex justify-center gap-3 py-3">
          <GlassSoftButton size="xl" iconOnly aria-label="Microphone" aria-pressed={!muted} onClick={() => setMuted(!muted)}>
            <HugeiconsIcon icon={muted ? MicOff01Icon : Mic01Icon} />
          </GlassSoftButton>
          <GlassSoftButton size="xl" variant="destructive" iconOnly aria-label="End call" onClick={() => setOpen(false)}>
            <HugeiconsIcon icon={CallEnd01Icon} />
          </GlassSoftButton>
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`snap` onu köşelerde tutar; `storageKey` hangisinde olduğunu bu tarayıcıda hatırlar. `bodyClassName="p-0"` bir resmin onu doldurmasını sağlar. Başlık her şey olabilir: katlanınca hap onu göstermeye devam eder.

### Bir çerçevede birkaç tane

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const layers = ['Sun', 'Mountains', 'Sea', 'Boat']
const notes = [
  { who: 'Mateo', text: 'Move the boat a little to the left?' },
  { who: 'Yuki', text: 'The sun could be lower.' },
]

// Three windows in one frame: the one you press comes to the front. The arrow keys move the one whose
// title bar has the focus, with Shift they size it, and Enter takes it to the next corner.
export default function Demo() {
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-[#f9cba0] text-neutral-900">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute top-[18%] left-[62%] size-28 rounded-full bg-[#fff1c9]" />
        <span className="absolute top-[42%] left-0 h-[30%] w-[46%] rounded-t-[90px] bg-[#b0607a]" />
        <span className="absolute top-[48%] left-[36%] h-[24%] w-[64%] rounded-t-[70px] bg-[#7b3f5e]" />
        <span className="absolute inset-x-0 top-[62%] bottom-0 bg-[#2f6f8f]" />
        <span className="absolute inset-x-0 top-[70%] h-2 bg-[#4487a5]" />
        <span className="absolute inset-x-0 top-[84%] h-2 bg-[#4487a5]" />
        <span className="absolute top-[64%] left-[42%] h-10 w-36 rounded-b-full bg-[#c8402f]" />
        <span className="absolute top-[40%] left-[52%] h-28 w-16 rounded-tr-full bg-[#fdf6ea]" />
      </div>
      <GlassFloatingWindow inline title="Layers" corner="top-start" width={200} minWidth={160}>
        <ul className="flex flex-col gap-2.5">
          {layers.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="Notes" corner="bottom-end" width={260}>
        <ul className="flex flex-col gap-3 leading-5">
          {notes.map(({ who, text }) => (
            <li key={who}>
              <span className="font-semibold">{who}</span>
              <br />
              {text}
            </li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="History" corner="bottom-start" defaultMinimized width={220}>
        <p className="leading-5">12 changes since this morning, the last one 4 minutes ago.</p>
      </GlassFloatingWindow>
    </div>
  )
}
```

`inline` ile pencere, çevresindeki konumlandırılmış kutunun içinde kalır: bir editörün tuvali, bir uygulama önizlemesi. O kutuyu kırp (`overflow-clip`), çünkü cam pencerenin kenarını biraz aşarak çizilir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Ne olduğu, bir iki sözcükle: pencereye ve hapına ad verir. |
| `icon` | `ReactNode` | — | Başlıktan önce bir ikon. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `defaultOpen: true` | Orada olup olmadığı. Butonuyla ya da Escape ile kapanır. |
| `minimized / defaultMinimized / onMinimizedChange` | `boolean / boolean / (minimized: boolean) => void` | `false` | Hapına katlanmış olup olmadığı. |
| `corner` | `'top-start' \| 'top-end' \| 'bottom-start' \| 'bottom-end'` | `'bottom-end'` | Başta durduğu yer. |
| `snap` | `boolean` | `false` | Bırakılınca en yakın köşeye gider. |
| `resizable` | `boolean` | `true` | Kenarlarının çekilip çekilemeyeceği. |
| `width / height` | `number` | `320 / auto` | Baştaki boyutu, px. Yükseklik verilmezse içindekiler kadar uzundur. |
| `minWidth / minHeight` | `number` | `220 / 140` | Çekilebileceği en küçük boyut, px. |
| `storageKey` | `string` | — | Yerini, boyutunu ve katlı olup olmadığını bu tarayıcıda bu adla hatırlar. |
| `inline` | `boolean` | `false` | Sayfanın üstü yerine, çevresindeki konumlandırılmış kutunun içinde tutar. |
| `tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Camı, Dialog'daki gibi. |
| `moveLabel / moveHint` | `string` | `'Move' / 'Arrow keys move it…'` | Ekran okuyucunun başlık çubuğu için söyledikleri: başlıktan önce ve tuşlarla nasıl taşınacağı. |
| `minimizeLabel / closeLabel` | `string` | `'Minimize' / 'Close'` | İki butonun adları, sayfanın dilinde. |
| `className` | `string` | — | Pencerede: katmanı (`z-*`; varsayılan 50 ve üstü, kullanılan en üstte). |
| `bodyClassName` | `string` | — | İçeriğini tutanda: iç boşluğu. |

## Erişilebilirlik

- Adını başlığından alan, modal olmayan bir `dialog`: sayfa kullanımda kalır ve pencere açılınca odağı almaz. Kapanınca ya da katlanınca odağı devreder.
- Başlık çubuğu bir butondur: ok tuşları pencereyi 16 px taşır (`snap` ile o yandaki köşeye), Shift ile boyutlandırır, Enter sonraki köşeye götürür; katlanmış hali olan hap da bir butondur. Hiçbir şey sürükleme istemez.
- Sürüklerken Escape onu eski yerine koyar; yoksa odağın içinde olduğu pencereyi, içinde açılmış olanlardan sonra kapatır. Penceredeki bir `<form method="dialog">` geçerli olduğunda onu kapatır.
- Hareketi azalt açıksa yeni yerine hemen geçer. WebGL2 yoksa aynı şekilde hareket eden düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/floating-window
