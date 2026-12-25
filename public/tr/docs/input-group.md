# GlassInputGroup

> Bir input'u ve ona ait kontrolleri tutan, Input'un camından tek bir alan: bir Kopyala düğmesi, bir birim, bir sayaç. Bir textarea'nın çevresinde yazının altındaki bir çubukta dururlar.

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Copy: it lies in the field's own glass, and says Copied for a moment. A press on `https://`
// puts the caret in the input, as a press on a label would.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [link, setLink] = useState('board.example/porto')
  const [copied, setCopied] = useState(false)
  const back = useRef(0)
  const copy = () => {
    void navigator.clipboard?.writeText(`https://${link}`).catch(() => {})
    setCopied(true)
    clearTimeout(back.current)
    back.current = window.setTimeout(() => setCopied(false), 1600)
  }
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
      <GlassInputGroup size="lg" className="w-96 max-w-full">
        <GlassInputGroupText>https://</GlassInputGroupText>
        <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} spellCheck={false} />
        <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
      </GlassInputGroup>
    </div>
  )
}
```

**Şunun için**

- Yalnız bu değer üzerinde çalışan bir düğme: kopyala, göster, yenisini üret.
- Birimi ya da para birimi değiştirilebilen bir değer.
- Araçları ve sayacı altında duran bir yazı kutusu.

**Şunun için değil**

- Yazının yanında sabit sözcükler ya da bir ikon veya yalnızca temizle düğmesi: Input kullan.
- Artırılıp azaltılan bir sayı: Number Input kullan.
- Aralarında alan olmayan butonlar: Button Group kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input-group.json
```

> Davranış (yerel alan, bir metne basınca odağın ona gitmesi, form ve UI SDK'nın Field'ı) UI SDK'nın Input'undan gelir; bu yüzden Input Group `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

<GlassInputGroup className="w-96">
  <GlassInputGroupText>https://</GlassInputGroupText>
  <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} />
  <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
</GlassInputGroup>
```

İçinde duranları okuma sırasıyla yaz. Camı, yazısı, boyutları ve kontrolden geçemeyen değerin sallanması Input'unkidir; ikisi bir formda tek bir malzeme olarak durur. Etiket ve hatalar için onu bir `GlassField` ile sar. Ne kadar çok şey tutarsa tutsun tek bir cam gövdedir: içindeki düğme, alandan 8 px kısa ve 4 px içeride duran yumuşak bir kapsüldür, yuvarlak ucu alanın ucunu izler. Etiketi her cam butonunki gibi değişir.

## Örnekler

### Seçilen bir birim

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'

const units = [
  { short: 'kg', name: 'Kilograms' },
  { short: 'lb', name: 'Pounds' },
  { short: 'st', name: 'Stones' },
]

// Press the unit: the list swells out of the whole field, on a neck that stretches and snaps. The
// GlassDropdownMenu goes around the group, and its trigger on the button.
export default function Demo() {
  const [unit, setUnit] = useState(units[0])
  return (
    <div className="flex h-72 w-64 max-w-full items-start">
      <GlassField name="weight">
        <GlassFieldLabel>Weight of the parcel</GlassFieldLabel>
        <GlassDropdownMenu>
          <GlassInputGroup size="lg" className="w-full">
            <GlassInputGroupInput inputMode="decimal" defaultValue="4.2" />
            <GlassDropdownMenuTrigger asChild>
              <GlassInputGroupButton aria-label={`Unit: ${unit.name}`}>
                {unit.short}
                <HugeiconsIcon icon={ArrowDown01Icon} />
              </GlassInputGroupButton>
            </GlassDropdownMenuTrigger>
          </GlassInputGroup>
          <GlassDropdownMenuContent align="end">
            <GlassMenuRadioGroup value={unit.short} onValueChange={(next) => setUnit(units.find((u) => u.short === next) ?? units[0])}>
              {units.map((u, i) => (
                // (`--glass-i` is its turn: the rows come in one after another.)
                <GlassMenuRadioItem key={u.short} value={u.short} closeOnSelect style={{ '--glass-i': i } as object}>
                  {u.name}
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </GlassField>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Dropdown Menu, Field, Menu ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dropdown-menu.json https://liquidglasskit.vercel.app/r/field.json https://liquidglasskit.vercel.app/r/menu.json
```

Bir `GlassDropdownMenu`'yü grubun çevresine, tetikleyicisini de içindeki bir düğmeye koy; Button Group'ta olduğu gibi: liste bütün alandan şişerek çıkar, alan imlecin altında kıpırdamaz.

### Çubuğuyla bir kutu

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Attachment01Icon, SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupSeparator, GlassInputGroupText, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'

const MOST = 140

// Write a few lines: the glass grows with them and the bar goes down with its edge. What comes after
// the text stands in that bar, and `ms-auto` sends the rest of it to the end.
export default function Demo() {
  const [text, setText] = useState('')
  return (
    <GlassInputGroup className="w-96 max-w-full">
      <GlassInputGroupTextarea aria-label="Update for the team" placeholder="What changed today?" maxLength={MOST} value={text} onValueChange={setText} />
      <GlassInputGroupButton aria-label="Attach a file" className="px-0">
        <HugeiconsIcon icon={Attachment01Icon} />
      </GlassInputGroupButton>
      <GlassInputGroupButton aria-label="Add an emoji" className="px-0">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassInputGroupButton>
      <GlassInputGroupText className="ms-auto">{MOST - text.length} left</GlassInputGroupText>
      <GlassInputGroupSeparator />
      <GlassInputGroupButton disabled={!text.trim()} onClick={() => setText('')}>
        Post
      </GlassInputGroupButton>
    </GlassInputGroup>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

Input'un yerine `GlassInputGroupTextarea` koyunca ondan sonra gelenler yazının altındaki çubukta durur ve cam satırlarla büyür. İçlerinden birine verilen `ms-auto` onu ve ardından gelenleri sona gönderir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassInputGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Input gibi. İçindekiler ona uyar. |
| `GlassInputGroup disabled` | `boolean` | `false` | Input'u ve içindeki bütün düğmeleri kapatır. |
| `GlassInputGroup shake` | `boolean` | `true` | Değer kontrolden geçemeyince Input gibi iki yana sallanır. |
| `GlassInputGroup droplet` | `object` | — | Grubun ucundan Input'unki gibi damla olarak kopan bir temizleme butonu: temizlenecek bir şey varken `out`, ve butonun kendi prop'ları (`onClick`, bir `aria-label`). |
| `GlassInputGroup material` | `'clear' \| 'tinted'` | `'clear'` | Berrak cam arkasındakini buzlar ve büker; renkli cam kendi `bg-*` sınıfının rengini alır. |
| `GlassInputGroup surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. Bir menünün altındaysa menünün `surface`'i belirler. |
| `GlassInputGroup className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem), köşeleri ve renkli cam için `bg-*`'ı. |
| `GlassInputGroupInput …` | `UI SDK Input` | — | Her yerel input prop'u ve `value`, `defaultValue`, `onValueChange`, `controller` (`createInputController()` ile). |
| `GlassInputGroupTextarea rows` | `number` | `2` | Boşken yeri olan satır sayısı. |
| `GlassInputGroupTextarea maxRows` | `number` | `8` | Büyüdüğü en çok satır; sonrasında metin kayar. |
| `GlassInputGroupTextarea …` | `UI SDK Textarea` | — | Her yerel textarea prop'u; `submitShortcut` ve `onSubmit` Textarea'daki gibi. |
| `GlassInputGroupButton asChild` | `boolean` | `false` | Düğmeyi bir `<button>` yerine kendi elemanına (bir yönlendirici bağlantısına) koyar. |
| `GlassInputGroupButton className` | `string` | — | `px-0` onu bir ikon için daireye çevirir; o zaman bir `aria-label` ver. |
| `GlassInputGroupText` | `span props` | — | Yalnızca okunan: `https://`, bir birim, bir sayaç, bir kısayol. Ona basmak input'a gider. |
| `GlassInputGroupSeparator` | `className` | — | İkisinin arasında ince bir çizgi. |

## Erişilebilirlik

- Yerel bir input ya da textarea; adını Field'ının etiketinden veya `aria-label`'dan alır. Her düğme, okuma sırasıyla, ondan sonra gelen ayrı bir duraktır.
- Yalnızca ikon olan bir düğmeye `aria-label` gerekir. Düğmeye alanın bütün yüksekliği boyunca basılabilir.
- Başarısız bir denetim input'u `aria-invalid` olarak işaretler ve odağı ona taşır.
- Hareketi azalt açıksa cam yeni yüksekliğini hemen alır ve alan sallanmaz; WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/input-group
