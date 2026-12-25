# GlassKnob

> Kaydırılmayan, döndürülen bir değer: döndükçe dolan bir halkanın içinde berrak camdan bir disk. Tutunca disk halkanın üstüne şişer; uçlarında biraz esner ve geri gelir.

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Hold the disc and drag up or down: it swells over its ring, whose colour runs along inside its rim, and
// turns. Go past an end and it gives a little, then comes back. Shift makes it ten times finer, and a
// double press puts back 40.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the knob: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [volume, setVolume] = useState(40)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassKnob size="lg" aria-label="Volume" value={volume} defaultValue={40} onValueChange={setVolume} />
    </div>
  )
}
```

**Şunun için**

- Kaydırıcıların ekranı dolduracağı yerde yan yana çok sayıda değer: bir mikser, bir efektin ayarları.
- Hayatta da döndürülen bir şey: ses, fırın, termostat.
- Bir kadranın çevresinde birkaç sabit yer (`marks`).

**Şunun için değil**

- Ray için yer olan tek bir değer: Slider kullan; nereye gidebileceğini gösterir ve nişan alması daha kolaydır.
- İnsanların bildiği kesin bir sayı: Number Input kullan.
- Bir şeyin ne kadar ilerlediği: Progress kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/knob.json
```

> Knob'u Slider, Switch ve Checkbox'ın çizicisi, düz WebGL2 ile çizer. Davranış (tuşlar, etiket, ekran okuyucu hareketleri, formun okuduğu girdi ve sıfırlanması) UI SDK'nın Slider'ından gelir; bu yüzden Knob `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const [gain, setGain] = useState(40)

<GlassKnob label="Gain" value={gain} defaultValue={40} onValueChange={setGain} />
```

Artırmak için yukarı, azaltmak için aşağı sürükle: yolun tamamı 200 px'tir, Shift ile bunun on katı. Çift basış `defaultValue`'ya döner, halkaya fareyle basmak oraya götürür, odak ondayken tekerlek onu döndürür. `gesture="around"` ile el, bir kadrandaki gibi ortanın çevresinde döner.

## Örnekler

### İşaretler, çevirerek

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const speeds = ['Off', 'Low', 'Mid', 'High']

// Turn these round, as in life (`gesture="around"`). The oven clicks into the three heats it is used at,
// with a small nudge, and stops at any other in between; the fan has four places and no more, and
// `format` writes their names.
export default function Demo() {
  const [heat, setHeat] = useState(180)
  const [fan, setFan] = useState(1)
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8">
      <GlassKnob size="lg" label="Oven" gesture="around" min={50} max={250} step={5} marks={[100, 180, 220]} format={(value) => `${value}°`} color="#ff8d28" value={heat} onValueChange={setHeat} />
      <GlassKnob size="lg" label="Fan" gesture="around" min={0} max={3} marks={[0, 1, 2, 3]} format={(value) => speeds[value]} value={fan} onValueChange={setFan} />
    </div>
  )
}
```

Disk, `marks` içindekilerden birine yaklaşınca oraya gider ve hafifçe seker; ayrılmak biraz daha ister. `format`, değeri hem ortaya hem ekran okuyucu için yazar: `Intl.NumberFormat` seçenekleri ya da bir fonksiyon. Küçük diskte yaklaşık dört harflik yer vardır.

### Yan yana

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const start = { gain: 62, bass: 45, mid: 50, treble: 55, echo: 20 }
const knobs = [
  { key: 'gain', label: 'Gain' },
  { key: 'bass', label: 'Bass' },
  { key: 'mid', label: 'Mid' },
  { key: 'treble', label: 'Treble' },
  { key: 'echo', label: 'Echo' },
] as const

// Many values side by side, where sliders would fill the screen. Press one and turn the wheel, or use the
// arrow keys and Tab. `onValueCommit` runs once a knob is let go: here it writes the last change down.
export default function Demo() {
  const [last, setLast] = useState('Nothing changed yet')
  return (
    <GlassPanel className="flex w-full max-w-lg flex-col gap-5 p-6">
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-5">
        {knobs.map(({ key, label }) => (
          <GlassKnob key={key} size="sm" label={label} defaultValue={start[key]} onValueCommit={(value) => setLast(`${label} at ${value}`)} />
        ))}
      </div>
      <p aria-live="polite" className="text-center text-[13px] leading-5 opacity-70">
        {last}
      </p>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`onValueChange` döndüğü sürece çalışır; `onValueCommit` ise bırakıldığında, tuş kalktığında ya da tekerlek durduğunda bir kez: kaydetmeyi orada yap.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number` | — | Değer (kontrollü). |
| `defaultValue` | `number` | `min` | Knob değeri kendi tutarken baştaki değer; çift basışın ve form sıfırlamanın döndüğü yer. Kendi `value`'nun yanında çift basış içindir. |
| `onValueChange` | `(value: number) => void` | — | Döndüğü sürece yeni değerle çağrılır. |
| `onValueCommit` | `(value: number) => void` | — | Bırakıldığı değerle bir kez çağrılır. |
| `min / max / step` | `number` | `0 / 100 / 1` | Aralık ve adımı. |
| `marks` | `number[]` | — | Oturduğu değerler; her biri halkada bir nokta. |
| `gesture` | `'vertical' \| 'around'` | `'vertical'` | Yukarı aşağı ya da ortanın çevresinde sürükle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 56, 80 ya da 112 px'lik bir disk; halkasıyla 68, 96 ya da 132. |
| `format` | `NumberFormatOptions \| (value) => string` | — | Değerin nasıl yazıldığı. |
| `locale` | `string` | — | Rakamın dili. Varsayılan olarak sayfanınki. |
| `showValue` | `boolean` | `true` | Ortadaki değer; basamakları tambur üzerinde dönerek gelir (GlassCounter). |
| `label` | `ReactNode` | — | Altındaki adı. Yoksa `aria-label` ya da GlassField ile ad ver. |
| `color` | `string` | `'#3291FF'` | Halkanın dolu kısmı: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `disabled / readOnly` | `boolean` | `false` | Döndürülemez; `disabled` onu soluklaştırır da. Kapalı bir Field ya da fieldset de aynısını yapar. |
| `name / form` | `string` | — | Değeri formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `className` | `string` | — | Bütünün üzerinde: yeri. |
| `…` | `div props` | — | Diğer her yerel prop bütününe gider: `id`, `title`, `onBlur`, `data-*`… |

## Erişilebilirlik

- İşi yerel bir range girişi yapar, yani hiçbir şey sürükleme istemez: ok tuşları bir adım, Page Up ve Down ile Shift ve ok yolun onda biri kadar, Home ve End uçlara gider; halka sağdan sola yazıda da aynı yönde dolduğu için → orada da artırır. Ekran okuyucular değeri `format`'ın yazdığı gibi okur.
- Tekerlek onu yalnızca odak ondayken ve işaretçi üzerindeyken döndürür; yoksa sayfa kayar.
- Dokunmatik ekranda onu döndüren parmağın altında sayfa kaymaz: knob'ların yanında yer bırak.
- Hareketi azalt açıksa hemen izler, uçlarında esnemez ve sekmez. WebGL2 yoksa aynı halkada düz beyaz bir disktir.

Source: https://liquidglasskit.vercel.app/tr/docs/knob
