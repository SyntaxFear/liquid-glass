# GlassSelect

> Listesi butonundan tek bir cam gövde olarak şişen, esneyip kopan bir boyunla ona tutunan ve aynı hareketin tersiyle kapanan seçim kutusu.

```tsx
'use client'

import { useState } from 'react'

import { GlassSelect } from '@/components/liquid-glass/glass-select'

const options = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'same-day', label: 'Same day' },
  { value: 'pickup', label: 'Pickup (closed today)', disabled: true },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Open it: the list swells out of the whole button, a neck stretches between them and snaps,
// and the options arrive one by one. Close it and the same motion plays backwards.
// Behind it, only a fine grid on the page's own colour, centred on the button (which sits
// 14px below the middle, under its label).
// The grid is plain DOM: every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSelect label="Delivery" placeholder="Choose a speed" options={options} value={value} onValueChange={setValue} />
    </div>
  )
}
```

**Şunun için**

- İstenene kadar gözden uzak durması gereken kısa bir listeden tek seçenek seçmek.
- `search` ve `group` ile uzun bir liste: yazarak bulunur, başlıklarıyla taranır.
- Bir form alanı: değer `name` ile gönderilir.

**Şunun için değil**

- Tek satıra sığan iki ila beş seçenek: Tabs kullan.
- Aç/kapa bir ayar: Switch kullan.
- Aynı ekranda birkaç tane: esneyen tek bir liste bir andır, onlarla dolu bir form gürültüdür.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/select.json
```

> Davranış (klavye, harfle arama, odak, konumlandırma, ARIA) UI SDK'dan gelir; bu yüzden Select `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSelect } from '@/components/liquid-glass/glass-select'

const [speed, setSpeed] = useState<string | null>(null)

<GlassSelect
  label="Delivery"
  placeholder="Choose a speed"
  value={speed}
  onValueChange={setSpeed}
  options={[
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'pickup', label: 'Pickup', disabled: true },
  ]}
/>
```

Açılırken liste butonun tamamından şişer, aralarındaki boyun esneyip kopar, iki parça da sarsılır ve seçenekler birer birer gelir. Kapanış, açılışın kare kare tersidir; yoldayken yeniden açarsan kaldığı yerden devam eder. Buton, ışığı ve gölgesiyle Button'ın camını taşır. Boyun koptuğunda liste, Card'ın çerçevesini taşıyan kendi buzlu camına oturur: kenarında ışık, dışında ince koyu bir çizgi vardır, yumuşak bir gölge onu sayfadan ayırır. Cam berraktır, bu yüzden bükecek bir arka plana ihtiyaç duyar.

## Uzun bir liste

Seçeneklere `group` ver, adının altında dururlar; bir grubun seçeneklerini yan yana tut. `search` listenin üstüne bir alan koyar; metni alanın hem yer tutucusu hem adıdır. Yazmak listeyi seçeneğin etiketine ya da grubunun adına göre daraltır; büyük küçük harf ve aksan, tarayıcının dilinin kurallarıyla karşılaştırılır. Eşleşen harfler öne çıkar, içinde bir şey kalmayan grup gider, hiçbir şey eşleşmezse `empty` görünür. İkisi ayrı ayrı da çalışır.

### Arama ve gruplar

```tsx
'use client'

import { useState } from 'react'

import { GlassSelect } from '@/components/liquid-glass/glass-select'

const cities = {
  Türkiye: ['Ankara', 'Antalya', 'İstanbul', 'İzmir'],
  Germany: ['Berlin', 'Hamburg', 'Munich'],
  Spain: ['Barcelona', 'Madrid', 'Seville'],
  Japan: ['Kyoto', 'Osaka', 'Tokyo'],
}
const options = Object.entries(cities).flatMap(([group, names]) => names.map((name) => ({ value: name, label: name, group })))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A long list: its options stand under the name of their group, and the field over them narrows
// them as you type. Try "an", or a country's name.
export default function Demo() {
  const [value, setValue] = useState<string | null>('İzmir')
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSelect label="City" placeholder="Choose a city" search="Search cities" empty="No city found" options={options} value={value} onValueChange={setValue} />
    </div>
  )
}
```

## Kendi açılır yüzeyin

Esneme yalnızca seçim kutusuna bağlı değil. Onunla birlikte gelen `GlassPopup`, aynı hareketi herhangi bir kontrole ve açtığı yüzeye (menü, popover) koyar:

```tsx
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass/glass-popup'

const popup = useGlassPopup()

<MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10">
  <GlassPopupAnchor popup={popup} />
  Options
</MenuTrigger>
<MenuContent data-glass-popup data-glass-skip sideOffset={12} className="rounded-3xl p-1.5">
  <GlassPopupSurface popup={popup} />
  <div role="menu">
    <MenuItem style={{ '--glass-i': 0 }}>Rename</MenuItem>
    <MenuItem style={{ '--glass-i': 1 }}>Duplicate</MenuItem>
  </div>
</MenuContent>
```

- `GlassPopupAnchor` kontrolün (`data-glass-host` ile işaretli) ilk çocuğudur; `GlassPopupSurface` içeriğin (`data-glass-popup` ile işaretli) ilk çocuğudur.
- İçerik açıkken `data-open`, kapanırken `data-ending-style` taşır ve animasyonları bitene kadar DOM'da kalır: UI SDK'nın açılır yüzeyleri böyle çalışır.
- Öğeler `role="option"`, `role="menuitem"` ya da `data-glass-item` taşır; `--glass-i` her birinin sıradaki yeridir.
- Yüzey köşelerini içeriğin kendi `rounded-*` sınıfından alır; boyun için kontrolle arasında yaklaşık 12 px bırak.

> Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassSelect` üzerinde: `quick`: 250 ms'de açılır, 200 ms'de kapanır (Emil Kowalski'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | `GlassSelect` üzerinde: hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted` (denetimin camı; açılan yüzey hep buzlu). Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`. |
| `label` | `ReactNode` | — | Alanın butona bağlı etiketi; GlassField gerekmez. Butonun kenarında başlar: etiketleri 16 px içeride başlayan GlassField'ların arasında `label={<span className="ps-4">Rol</span>}` yaz. |
| `options` | `{ value: string; label: ReactNode; disabled?: boolean; group?: string }[]` | — | Seçenekler, sırasıyla. Aynı `group` değerini taşıyan, yan yana duranlar onun adının altında toplanır. |
| `search` | `string` | — | Listenin üstüne bir arama alanı koyar; metin alanın yer tutucusu ve adıdır. |
| `empty` | `ReactNode` | `'No results'` | Aramayla hiçbir şey eşleşmediğinde görünür. |
| `announcement` | `(change) => string \| null` | — | `search` ile: liste değişirken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri (`3 results`). |
| `value` | `string \| null` | — | Seçili değer (kontrollü). `null` = seçim yok. |
| `defaultValue` | `string \| null` | — | Seçim kutusu kendi durumunu tutarken başlangıç değeri. |
| `onValueChange` | `(value: string \| null) => void` | — | Yeni değerle çağrılır. |
| `placeholder` | `string` | — | Hiçbir şey seçili değilken butonda görünür. |
| `name` | `string` | — | Değeri formla bu adla gönderir. |
| `required` | `boolean` | `false` | Bir şey seçilmeden form gönderilmez; bunu söyler ve sallanır. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `className` | `string` | — | Alan (etiket ve buton) için sınıflar; varsayılan genişlik 16rem. |
| `useGlassPopup({ matchWidth })` | `boolean` | `false` | Kendi açılır yüzeyin: yüzeyi kontrolüyle tam aynı genişlikte tutar. |

## Erişilebilirlik

- `listbox` açan bir `combobox` butonu (WAI-ARIA seçim kalıbı); adını `label`dan alır.
- Ok tuşları, Home ve End seçenekler arasında gezer; bir harf yazmak eşleşene atlar, Enter seçer, Escape kapatıp odağı butona döndürür. Devre dışı seçenekler atlanır.
- Hareketi azalt açıksa liste esneme ve sarsıntı olmadan anında açılıp kapanır.
- WebGL2 yoksa düz, buzlu bir listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/select
