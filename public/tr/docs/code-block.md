# GlassCodeBlock

> Okunacak ve kopyalanacak kod: renkli, numaralı, önemli satırları işaretli; her dosyaya bir sekme ve satır satır gösterilen bir değişiklik.

```tsx
'use client'

import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} onOpenChange={setOpen} />
}
`

// The copy button has all of it, without the numbers. Two lines are marked. On a phone the long ones
// scroll, and fade out at the side where there is more.
export default function Demo() {
  return <GlassCodeBlock title="ferries.tsx" lang="tsx" code={code} lineNumbers marks="6,8" className="max-w-2xl" />
}
```

**Şunun için**

- Belgelerdeki, bir yazıdaki, bir yanıttaki kod: bir dosya, bir komut, bir değişiklik.
- npm, pnpm ve yarn için aynı şey, her birine bir sekme.

**Şunun için değil**

- Cümle içindeki bir kod sözcüğü: aynı dosyadaki `GlassInlineCode`u kullan.
- Kopyalanacak tek bir değer, bir anahtar ya da adres: Copy Button kullan.
- Yazılacak kod: Textarea ya da bunun için yapılmış bir düzenleyici kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-block.json
```

> Sekmeler GlassTabs, kopyalayan buton GlassCopyButton'dır; bu yüzden Code Block `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'

<GlassCodeBlock title="app.tsx" lang="tsx" code={code} lineNumbers marks="2,5-7" />

<GlassCodeBlock
  lang="bash"
  files={[
    { name: 'npm', code: '$ npm install tide' },
    { name: 'pnpm', code: '$ pnpm add tide' },
  ]}
/>

<GlassCodeBlock title="book.ts" lang="ts" diff code={change} />

<p>Call <GlassInlineCode>open()</GlassInlineCode> first.</p>
```

Renkler kitin kendi küçük okuyucusundan gelir: `tsx`, `ts`, `js`, `json`, `css`, `html` ve `bash`. Paket gerekmez ve kod, sunucunun gönderdiği sayfada renklidir. Başka bir dil ya da tema için `highlight` ver; kodu ve dili alır, her biri harf dizilerinden oluşan satırları döndürür: `highlight={(code, lang) => shiki.codeToTokensBase(code, { lang, theme }).map((line) => line.map((t) => ({ text: t.content, style: { color: t.color } })))}`; bu fonksiyon render'lar arasında aynı kalmalı.

Fazla uzun bir satır kayar ve devamı olan yanda silikleşir; `wrap` alt satıra geçmesini sağlar. `maxLines` ile gerisi, kaç satır olduğunu söyleyen bir butonun altına katlanır ve yine de tamamı kopyalanır.

## Örnekler

### Sekmeler ve bir terminal

```tsx
'use client'

import { useState } from 'react'

import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassText } from '@/components/liquid-glass/glass-typography'

const add = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add' }
const run = { npm: 'npm run', pnpm: 'pnpm', yarn: 'yarn' }
const files = (of: typeof add, rest: string, said = '') => Object.entries(of).map(([name, start]) => ({ name, code: `$ ${start} ${rest}${said}` }))

// One choice for both blocks: press a tab in either. A line that begins with $ is a command: the sign is
// not copied, and neither is what the command said, the quiet lines under it.
export default function Demo() {
  const [tool, setTool] = useState('pnpm')
  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassText>
        Add the package, then start the tides. They listen on <GlassInlineCode>localhost:4100</GlassInlineCode>.
      </GlassText>
      <GlassCodeBlock lang="bash" files={files(add, '@tide/core @tide/react')} value={tool} onValueChange={setTool} />
      <GlassCodeBlock lang="bash" files={files(run, 'tides --port 4100', '\nready in 212 ms\nhigh water at 14:20')} value={tool} onValueChange={setTool} />
    </div>
  )
}
```

Kabukta `$ ` ile başlayan bir satır komuttur. İşaret yazılmaz, çizilir: ne seçilir ne kopyalanır. İşaretsiz satırlar komutun yanıtıdır, sakindir ve buton onları almaz. Bir sayfadaki bütün blokların tek seçimi olsun istersen `value`yu kendin tut.

### Bir değişiklik

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const change = `
 export async function book(seat: Seat) {
-  const res = await fetch('/api/book?seat=' + seat.id)
+  const res = await fetch('/api/book', {
+    method: 'POST',
+    body: JSON.stringify({ seat: seat.id }),
+  })
   if (!res.ok) throw new Error('Not booked')
   return res.json()
 }
`

// A change, in its own language: the sign before a line says what became of it, and the ground repeats it.
// The button copies the code as it is after the change.
export default function Demo() {
  return <GlassCodeBlock title="book.ts" lang="ts" diff code={change} className="max-w-xl" />
}
```

`diff` her satırın ilk harfini okur: `+`, `-` ya da boşluk. Gerisi kendi dilinde renklenir ve buton kodu değişiklikten sonraki haliyle kopyalar. `lang="diff"` ise yamanın kendisidir ve olduğu gibi kopyalanır.

### Katlanmış

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
{
  "name": "tide",
  "version": "4.2.0",
  "description": "High and low water for every harbour that has a gauge, and a good guess for the ones that do not",
  "type": "module",
  "scripts": {
    "dev": "vite dev --port 4100",
    "build": "vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@tide/core": "4.2.0",
    "@tide/react": "4.2.0",
    "react": "^19.2.0"
  },
  "harbours": [
    { "name": "Lisbon", "gauge": true },
    { "name": "Batumi", "gauge": false }
  ]
}
`

// More than eight lines are folded away: the last of them fade out, and the button brings the rest. The
// long line breaks (`wrap`) in place of scrolling.
export default function Demo() {
  return (
    <div className="flex min-h-[20rem] w-full max-w-md items-start">
      <GlassCodeBlock title="package.json" lang="json" code={code} maxLines={8} wrap />
    </div>
  )
}
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `code` | `string` | — | Kod. Başındaki boş satır ve sonundaki boşluklar alınmaz. |
| `lang` | `string` | `'text'` | Dil: `tsx`, `ts`, `js`, `json`, `css`, `html`, `bash`, `diff` ya da `highlight`ın bildiği herhangi biri. |
| `title` | `ReactNode` | — | Kodun üstünde: dosyanın adı. |
| `files` | `{ name, code, lang? }[]` | — | `code` yerine, her birinin sekmesi olan birkaç parça. |
| `value` | `string` | — | Sen tutuyorsan, gösterilen dosyanın adı. |
| `defaultValue` | `string` | — | Başta gösterilen. Varsayılan: ilki. |
| `onValueChange` | `(name: string) => void` | — | Sekmesine basılan dosyanın adıyla çalışır. |
| `lineNumbers` | `boolean \| number` | `false` | Satırlardan önce numaralar ya da ilkinin numarası. |
| `marks` | `string \| number[]` | — | Bakılacak satırlar: `"2,5-7"`. `lineNumbers` gibi sayılırlar. |
| `diff` | `boolean` | `false` | Her satır `+`, `-` ya da bir boşlukla başlar. |
| `wrap` | `boolean` | `false` | Uzun satırlar kaymaz, alt satıra geçer. |
| `maxLines` | `number` | — | Bundan fazlası bir butonun altına katlanır. |
| `copy` | `boolean` | `true` | Kodu kopyalayan bir buton. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 12, 13 ya da 14 px'lik harfler. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | Kendi GlassPanel'inde ya da altında hiçbir şey olmadan, kendi kartın ya da panelin için. |
| `highlight` | `(code, lang) => GlassCodeToken[][]` | — | Kodu kitinki yerine okur: `{ text, kind?, className?, style? }` satırları. |
| `label` | `string` | `'Code'` | Kayan ve başlığı olmayan koda ekran okuyucunun verdiği ad. |
| `filesLabel` | `string` | `'File'` | Sekmelerin sırasına verdiği ad. |
| `copyLabel` | `string` | `'Copy code'` | Kopyalayan butonun adı. |
| `moreLabel` | `(lines: number) => string` | — | Katlanmış bloğun altındaki butonun söylediği. Varsayılan: `Show all 48 lines`. |
| `lessLabel` | `string` | `'Show less'` | Açılınca söylediği. |
| `className` | `string` | — | Blokta: genişliği, köşeleri, içinde kayacağı bir yükseklik (`max-h-*`). |
| `GlassInlineCode` | `code props` | — | Cümle içinde bir kod sözcüğü, yazı düzenindeki haliyle. |
| `…` | `div props` | — | Diğer her yerel prop bloğa gider. |

## Erişilebilirlik

- Kayan koda Tab ile ulaşılır, ok tuşlarıyla kaydırılır ve bir adı vardır: başlığı, dosyasının adı ya da `label`.
- Eklenen ve çıkarılan satırlar `<ins>` ve `<del>`dir, zeminlerinin yanında bir işaretleri vardır; işaretli satırın başında bir çubuk durur.
- Her renk, panelde ve işaretli, eklenmiş ya da çıkarılmış bir satırda, iki temada da 4.5:1'dir.
- Kod, ters yöne akan bir sayfada da soldan sağa akar.
- Hareketi azalt açıksa hemen açılır; WebGL2 yoksa yalnızca sekmeler başka görünür.

Source: https://liquidglasskit.vercel.app/tr/docs/code-block
