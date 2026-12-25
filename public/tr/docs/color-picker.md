# GlassColorPicker

> Elle seçilen bir renk: onu gösteren bir buton ve içinde alan, ton ve opaklık bulunan bir panel; tutamakları, altlarındaki rengi büyüterek gösteren berrak cam damlalarıdır.

```tsx
'use client'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const swatches = [
  { value: '#ff383c', label: 'Red' },
  { value: '#ff8d28', label: 'Orange' },
  { value: '#ffcc00', label: 'Yellow' },
  { value: '#34c759', label: 'Green' },
  { value: '#00c3d0', label: 'Teal' },
  { value: '#0088ff', label: 'Blue' },
  { value: '#6155f5', label: 'Indigo' },
  { value: '#ff2d55', label: 'Pink' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the button: the pane swells out of it. Drag the drop over the colours: it is clear glass, and
// shows the one under it larger. The button at the end of the field writes the same colour as hex, rgb or
// hsl. Behind it, only the Press demo's fine grid on the page's own colour: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[31rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-68 max-w-full">
        <GlassField name="color">
          <GlassFieldLabel>Colour of the label</GlassFieldLabel>
          <GlassColorPicker size="lg" defaultValue="#6155f5" swatches={swatches} className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Şunun için**

- Her rengin olabileceği yer: bir etiket, bir marka, bir çizim, bir grafik.
- Birinin elinde bir rengin kodu var ve onu yapıştırmak istiyor.

**Şunun için değil**

- Yalnızca birkaç renge izin var: Radio Group ya da adlarıyla Select kullan.
- Bir ölçek üzerinde tek değer, bir lambanın parlaklığı gibi: Slider kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/color-picker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (sürükleme, her eksendeki tuşlar, damlalık, renk örnekleri, panel, form, ARIA) UI SDK'nın Color Picker ve Popover'ından gelir; bu yüzden Color Picker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'

const [color, setColor] = useState('#1e6ef4')

<GlassColorPicker
  aria-label="Label colour"
  value={color}
  onValueChange={setColor}
  swatches={['#ff383c', '#ffcc00', { value: '#34c759', label: 'Grass' }]}
/>
```

Ona herhangi bir CSS rengi ver; hex olarak yanıtlar: `#1e6ef4` ya da renk opak değilse `#1e6ef4cc`. Paneldeki alan aynı rengi hex, rgb ya da hsl olarak yazar ve içine yapıştırılan her şeyi kabul eder: bir ad, `oklch(…)` ya da yalın sayılar. Başka bir biçimde saklamak için `@ui-sdk/react/color` içindeki `formatColor(parseColor(color)!, 'oklch')` işlevini kullan.

## Örnekler

### Yalnız panel

```tsx
'use client'

import { contrastRatio, parseColor } from '@ui-sdk/react/color'
import { useState } from 'react'

import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'

/** Black or white, whichever is easier to read on the colour. */
const inkOn = (color: string) => (contrastRatio(parseColor(color)!, parseColor('#fff')!) >= 4.5 ? '#fff' : '#000')

// GlassColorPanel is the pane alone, always open. `onValueChange` runs while the drop moves, so the tag
// takes each colour on the way. With `alpha={false}` the value is always six digits.
export default function Demo() {
  const [color, setColor] = useState('#0a7a5a')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-60 w-40 flex-col items-center justify-between rounded-3xl px-5 pt-5 pb-6" style={{ backgroundColor: color, color: inkOn(color) }}>
        <span aria-hidden className="size-6 rounded-full bg-[#ececee] dark:bg-[#121315]" />
        <span className="flex flex-col items-center gap-1">
          <span className="text-3xl font-semibold tracking-tight">TBS</span>
          <span className="text-sm font-medium">Tbilisi</span>
        </span>
        <span className="text-[13px] font-medium">Ines Carvalho</span>
      </div>
      <GlassColorPanel aria-label="Colour of the tag" alpha={false} value={color} onValueChange={setColor} />
    </div>
  )
}
```

GlassColorPanel aynı paneldir; bir düzenleyici ya da kenar çubuğu için sayfada hep açık durur. `onValueChange` damla hareket ettikçe çalışır, böylece renklendirdiği şey onunla birlikte değişir. `alpha={false}` opaklığı kaldırır.

### Bir ayar satırında

```tsx
'use client'

import { useState } from 'react'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const parts = [
  { name: 'paper', label: 'Paper', at: '#fdf3e1' },
  { name: 'ribbon', label: 'Ribbon', at: '#ff8d28' },
  { name: 'ink', label: 'Ink', at: '#40231a' },
]

// `showValue={false}` leaves only the disc, for a row of settings. `onValueCommit` runs once a drop is let
// go: here it writes when the card was last saved. Each colour goes with the form under its field's name.
export default function Demo() {
  const [colors, setColors] = useState<Record<string, string>>(Object.fromEntries(parts.map(({ name, at }) => [name, at])))
  const [saved, setSaved] = useState(0)
  return (
    <form className="flex w-full max-w-lg flex-col items-center gap-8 sm:flex-row sm:gap-12">
      <div className="relative flex h-48 w-64 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl" style={{ backgroundColor: colors.paper, color: colors.ink }}>
        <span aria-hidden className="absolute inset-y-0 start-8 w-4" style={{ backgroundColor: colors.ribbon }} />
        <span className="ps-8 text-xl font-semibold">Mei turns forty</span>
        <span className="ps-8 text-sm font-medium">Saturday, 7 pm</span>
      </div>
      <div className="flex w-full max-w-56 flex-col gap-3">
        {parts.map(({ name, label }) => (
          <GlassField key={name} name={name} orientation="horizontal">
            <GlassFieldLabel>{label}</GlassFieldLabel>
            <GlassColorPicker showValue={false} chooseLabel={label} value={colors[name]} onValueChange={(next) => setColors((all) => ({ ...all, [name]: next }))} onValueCommit={() => setSaved((n) => n + 1)} />
          </GlassField>
        ))}
        <p aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {saved ? `Saved, ${saved === 1 ? 'once' : `${saved} times`}` : 'Nothing changed yet'}
        </p>
      </div>
    </form>
  )
}
```

`showValue={false}` ile buton yalnızca disktir. `onValueCommit` bir kez, damla bırakıldığında ya da bir renk alındığında çalışır: sürüklemenin her adımında değil, orada kaydet.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string` | — | Renk, herhangi bir CSS biçiminde (kontrollü). |
| `defaultValue` | `string` | `'#0088ff'` | Seçici rengini kendi tutarken baştaki renk; formun sıfırlanması ona döner. |
| `onValueChange` | `(value: string) => void` | — | Renk değiştikçe, yeni renkle, hex olarak çağrılır. |
| `onValueCommit` | `(value: string) => void` | — | Damla bırakıldığında, bir tuşa basıldığında, bir örnek ya da yazılan bir renk alındığında bir kez çağrılır. |
| `alpha` | `boolean` | `true` | Rengin opaktan az olup olamayacağı. `false`: ikinci ray yok, değer hep altı haneli. |
| `swatches` | `(string \| { value; label })[]` | — | Alanın altında kendi renklerin. `label` yoksa ekran okuyucu rengi anlatan birkaç İngilizce sözcük duyar. |
| `format` | `'hex' \| 'rgb' \| 'hsl'` | `'hex'` | Alanın rengi başta nasıl yazdığı; butonu bunu değiştirir. Değer hex kalır. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | Okunur ve kopyalanır, değiştirilemez. |
| `name` | `string` | — | Rengi formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `areaLabel / hueLabel / alphaLabel` | `string` | `'Saturation and brightness' / 'Hue' / 'Opacity'` | Üç damlanın erişilebilir adları. |
| `valueLabel / formatLabel` | `string` | `'Color' / 'Format'` | Alanın ve sonundaki butonun erişilebilir adları. |
| `pickLabel / swatchesLabel` | `string` | `'Pick from the screen' / 'Swatches'` | Damlalığın ve kendi renklerinin erişilebilir adları. |
| `GlassColorPicker size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input gibi 32, 40 ya da 48 px yüksek. |
| `GlassColorPicker showValue` | `boolean` | `true` | Rengi diskinin yanına yazar; onsuz butonun kendisi bir disktir. |
| `GlassColorPicker chooseLabel` | `string` | `'Choose a color'` | `aria-label` yoksa, ardından gelen renkle birlikte butonun ve panelin erişilebilir adı. |
| `GlassColorPicker open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Panelin açık olup olmadığı: senin kontrolünde ya da yalnızca başta. |
| `GlassColorPicker surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Butonun hangi camdan yapıldığı. |
| `GlassColorPicker tempo` | `'default' \| 'quick'` | — | `quick`: 250 ms'de açılır, 200'de kapanır. |
| `className` | `string` | — | Butonun, GlassColorPanel'de panelin üzerinde: genişliği, köşeleri, yeri. |

## Erişilebilirlik

- Her damla, adı ve değeri olan bir kaydırıcıdır. Ok tuşları onu bir, Shift ile on adım oynatır; Page Up ve Page Down yolun onda birini, Home ve End uçlara gider. Alanda sol ve sağ doygunluğu, yukarı ve aşağı parlaklığı değiştirir.
- Metin alanında Enter yazılanı alır, Escape eski rengi geri koyar. Renk olmayan bir şey metin alanını sallar ve o da geri alınır.
- Escape paneli kapatır ve odak, adı rengi söyleyen butona döner.
- Damlalık yalnızca tarayıcıda varsa görünür (bilgisayarda Chrome ve Edge). Renk hiçbir zaman tek işaret olmasın: işaretlediği şeyin yanına adını yaz.
- Hareketi azalt açıksa damlalar hemen yerlerindedir. WebGL2 yoksa düz halkalardır ve panel buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/color-picker
