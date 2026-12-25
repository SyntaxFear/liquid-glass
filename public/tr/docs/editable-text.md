# GlassEditableText

> Durduğu yerde alana dönüşen sayfa yazısı: bir panonun adı, bir başlık, bir not. Ona bas; Input'un camı aynı harflerin çevresine gelir.

```tsx
'use client'

import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the title: the glass comes in round the letters, and none of them moves. Write, and Enter saves it,
// Escape puts back what there was. The line under it is one of its own, and may be empty.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Weekend in Lisbon')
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
      <div className="flex w-80 max-w-full flex-col gap-3">
        <GlassEditableText as="h2" label="Trip name" required value={name} onSave={setName} className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white" />
        <GlassEditableText as="p" label="Description" placeholder="Add a description" defaultValue="Four days, two trams, one long lunch." className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400" />
      </div>
    </div>
  )
}
```

**Şunun için**

- Gün boyu okunan, arada bir değişen bir ad: bir listenin, bir dosyanın, bir gezinin adı.
- Form gibi görünmemesi gereken bir satır ya da not.

**Şunun için değil**

- Bir formun sorduğu şey: Field içinde Input ya da Textarea kullan.
- Başlıkları, listeleri ve bağlantıları olan yazı: Rich Text Editor kullan.
- Bir listeden seçim: Select kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/editable-text.json
```

> Camı ve mesajı, UI SDK üzerine kurulu Input'unkidir; bu yüzden Editable Text `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

<GlassEditableText
  as="h1"
  label="Board name"
  required
  className="text-3xl font-semibold tracking-tight"
  value={board.name}
  onSave={(name) => renameBoard(board.id, name)}
/>
```

Yazı tipi, boyut ve renk, `as` ile adını verdiğin elemandaki kendi sınıflarındır; bileşen yazıya kendi görünümünü katmaz. Alan, aynı yazı tipiyle ve aynı satırlarda yazının tam üstünde durur; imleç bastığın yerdedir. Enter kaydeder, Escape eskisini geri koyar; başka bir yere geçmek de kaydeder, `submitOnBlur` false değilse.

Kalem için sonunda 28 px yer tutar; böylece kalem gelince hiçbir şey kıpırdamaz. Ortalanmış yazıda bu yer iki yandadır. Dokunmatik ekranda kalem hep oradadır. iPhone'da yazılacak bir yazıya en az 16 px ver: Safari daha küçük bir alanda sayfayı yakınlaştırır.

## Örnekler

### Reddedebilen bir sunucu

```tsx
'use client'

import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const start = [
  { id: 1, name: 'Tickets', count: 4 },
  { id: 2, name: 'Places to stay', count: 7 },
  { id: 3, name: 'Packing', count: 12 },
]

/** What your server would do: it takes a moment, and refuses a name that is there already. */
const rename = (names: string[], next: string) =>
  new Promise<void>((done, refuse) => setTimeout(() => (names.includes(next) ? refuse(new Error(`There is a “${next}” already`)) : done()), 1200))

// Rename a list: the new name is there at once, and a spinner turns until the server has it. Now call one
// “Packing”: it is refused, the old name comes back with a shake, and the message says why. Press it again
// and what you wrote is still in the field.
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <ul className="flex w-full max-w-xs flex-col gap-5 text-neutral-900 dark:text-white">
      {lists.map(({ id, name, count }) => (
        <li key={id} className="flex items-baseline justify-between gap-4">
          <GlassEditableText
            label="List name"
            required
            className="min-w-0 text-lg leading-7 font-medium"
            value={name}
            onSave={async (next) => {
              await rename(lists.filter((list) => list.id !== id).map((list) => list.name), next)
              setLists((was) => was.map((list) => (list.id === id ? { ...list, name: next } : list)))
            }}
            errorLabel={(error) => (error as Error).message}
          />
          <span className="text-sm text-neutral-600 tabular-nums dark:text-neutral-400">{count}</span>
        </li>
      ))}
    </ul>
  )
}
```

`onSave`den bir Promise döndür; yeni yazı hemen görünür, sonuçlanana kadar kalemin yerinde bir spinner durur. Başarısız olursa eski yazı Input'un sallanmasıyla geri gelir, mesajı da nedenini söyler (`errorLabel`). Yazılan kaybolmaz: yazıya yeniden basınca alandadır. Promise bittiğinde kendi `value`n değişmiş olsun.

### Bir menüden ve satırlarla

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Edit02Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

// `editing` opens it from somewhere else: take Rename in the menu, and the whole name is marked, ready
// for another. The note under it has lines: Enter is a new one, ⌘ or Ctrl with Enter saves.
export default function Demo() {
  const [name, setName] = useState('Ferry to Naxos')
  const [renaming, setRenaming] = useState(false)
  return (
    <div className="flex min-h-[20rem] w-full max-w-sm flex-col gap-3 text-neutral-900 dark:text-white">
      <div className="flex items-center justify-between gap-4">
        <GlassEditableText as="h3" label="Name" required className="min-w-0 text-2xl leading-8 font-semibold tracking-tight" value={name} onSave={setName} editing={renaming} onEditingChange={setRenaming} />
        <GlassMenu>
          <GlassMenuTrigger aria-label={`More about ${name}`} className="h-10! w-10 px-0!">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent align="end">
            <GlassMenuItem onSelect={() => setRenaming(true)}>
              <HugeiconsIcon icon={Edit02Icon} />
              Rename
            </GlassMenuItem>
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </div>
      <GlassEditableText
        as="p"
        multiline
        label="Note"
        placeholder="Add a note"
        className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400"
        defaultValue={'Leaves at 07:25 from gate E7.\nMateo has the tickets, Yuki the biscuits.'}
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Menu ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json
```

`editing` onu başka bir yerden açar; o zaman yazının tamamı seçilidir, yenisine hazır. `multiline` ile Enter yeni bir satırdır, ⌘ ya da Ctrl ile Enter kaydeder; cam, yazıldıkça yazının yüksekliğini alır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `string` | `''` | Yazı. `onValueChange` kaydedilince çağrılır. |
| `onSave` | `(value: string) => unknown` | — | Yeni yazıyı kaydeder; değişiklik yoksa çağrılmaz. Bir Promise sonuçlanana kadar spinner gösterir, başarısız olanı eski yazıyı geri getirir. |
| `as` | `'h1' … 'h6' \| 'p' \| 'div' \| 'span'` | `'span'` | Yazının olduğu eleman. |
| `multiline` | `boolean` | `false` | Birden çok satıra yer. |
| `submitOnBlur` | `boolean` | `true` | Başka bir yere geçmenin kaydedip kaydetmediği. `false` eski yazıyı geri koyar. |
| `required` | `boolean` | `false` | Boş yazı alınmaz: alan sallanır ve kalır. |
| `maxLength` | `number` | — | Alabileceği en çok harf. |
| `placeholder` | `string` | `'Add text'` | Yazı yokken orada sessizce durur. |
| `editing / defaultEditing / onEditingChange` | `boolean` | `false` | Yazılıp yazılmadığı. |
| `disabled` | `boolean` | `false` | Yalnızca yazıdır: kalem yoktur ve basmak bir şey yapmaz. |
| `label` | `string` | `'Text'` | Yazının ne olduğu, alandaki ekran okuyucu için: `Pano adı`. |
| `editLabel` | `string` | `'Edit'` | Kalemin adı; yazıdan önce okunur. |
| `pendingLabel` | `string` | `'Saving'` | Kaydedilirken ekran okuyucunun söylediği. |
| `errorLabel` | `string \| (error) => string` | `'Could not save'` | Kaydetme başarısız olunca görünen mesaj ya da onu `onSave`in fırlattığından yapan bir fonksiyon. |
| `className` | `string` | — | Elemanın üzerinde: yazı tipi, boyutu, rengi, genişliği. |
| `…` | `HTML` | — | Diğer bütün yerel prop'lar elemana gider. |

## Erişilebilirlik

- Başlık başlık olarak kalır: yazısı seçilip kopyalanabilen düz yazıdır, yanında da bir buton durur: “Edit Weekend in Lisbon”.
- Tab kaleme ulaşır; Enter, Space ya da F2 alanı yazı seçili olarak açar; Enter ya da Escape'ten sonra odak yine kalemdedir.
- Bir diyalogda Escape diyalogdan değil, alandan çıkar.
- Kaydedilirken eleman `aria-busy`dir; başarısızlık mesajı hemen okunur.
- Hareketi azalt açıksa cam durduğu yerde belirir ve hiçbir şey sallanmaz. WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/editable-text
