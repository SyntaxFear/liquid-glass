# GlassEmojiPicker

> Bütün emojiler, bir butondan kabaran bir panelde: aradığını yaz ya da sayfaları çevir. Altısı da tek bir cam hapta, bir mesaja yanıt vermek için.

```tsx
'use client'

import { useState } from 'react'

import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button. Write a word (`party`, `cat`, `+1`) and go down with the
// arrow keys, or scroll: the kinds at the foot follow. The hand beside the search is the skin tone. What you
// take stands first the next time. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [emoji, setEmoji] = useState('🌱')
  return (
    <div className="relative isolate flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-78 max-w-full items-center gap-3">
        <GlassEmojiPicker size="lg" aria-label="Icon of the project" onEmojiSelect={setEmoji}>
          {emoji}
        </GlassEmojiPicker>
        <div className="text-neutral-900 dark:text-white">
          <p className="text-[17px] leading-6 font-semibold">Harbour garden</p>
          <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, Jonas and 9 others</p>
        </div>
      </div>
    </div>
  )
}
```

**Şunun için**

- Bir metinde, mesajda ya da yorumda bir emoji.
- Resmi olmayan bir şeye bir resim: bir proje, bir liste, bir kanal.
- Bir mesaja çabuk bir yanıt: `GlassReactionBar`.

**Şunun için değil**

- Bir puan: Rating kullan.
- Belirli birkaç resimden biri: Radio Group ya da Listbox kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/emoji-picker.json
```

> Panel (yeri, odağı, Escape, ARIA) UI SDK'nın Popover'ıdır; bu yüzden Emoji Picker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Arama ve ızgara kitin kendisinindir. Kurulum komutu paketleri, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir. Emojilerin adları onunla gelir, sıkıştırılmış yaklaşık 24 kB; emojilerin kendisi ziyaretçinin sistemindendir ve sistemin çizemediği gösterilmez.

## Kullanım

```tsx
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'

const [icon, setIcon] = useState('🌱')
const [mine, setMine] = useState<string | null>(null)

<GlassEmojiPicker aria-label="Icon of the project" onEmojiSelect={setIcon}>
  {icon}
</GlassEmojiPicker>

<GlassReactionBar value={mine} onValueChange={setMine} />
```

Sık alınanlar bir dahaki sefere başta durur. Bu ve ten rengi, `storageKey` altında ziyaretçinin tarayıcısında saklanır; `null` hiçbir şey saklamaz. Arama bir emojiyi İngilizce adıyla, insanların ona dediği adla (`tada`, `+1`), bir bayrağı da ülkesinin iki harfiyle bulur.

## Örnekler

### Tepkiler

```tsx
'use client'

import { useState } from 'react'

import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Move along the pill: the emoji under the pointer swells and the others make room, as in a dock. Under a
// finger, slide and lift it where you want. The + has all the others. The same one again takes it back.
export default function Demo() {
  const [mine, setMine] = useState<string | null>('❤️')
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-80 max-w-full flex-col items-start gap-3">
        <GlassReactionBar value={mine} onValueChange={setMine} />
        <GlassMessage reactions={mine ? [{ emoji: mine, mine: true }] : []}>We got the flat by the harbour. Keys on Friday, and there is room for all of you.</GlassMessage>
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

Altısı birlikte her zaman aynı uzunluktadır: imlecin altındaki büyür, ötekiler yer açar, cam kıpırdamaz. Parmağını üzerlerinde kaydır ve istediğinin üzerinde kaldır. +'dan gelen, son sıraya geçer.

### Yalnız panel

```tsx
'use client'

import { useState } from 'react'

import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'

// The pane alone, in the page. Take a few: they are written over it, one after the other.
export default function Demo() {
  const [taken, setTaken] = useState<string[]>([])
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <output className="h-8 text-2xl leading-8 text-neutral-900 dark:text-white">{taken.length ? taken.slice(-8).join(' ') : <span className="text-sm text-neutral-600 dark:text-neutral-400">Nothing taken yet</span>}</output>
      <GlassEmojiPanel onEmojiSelect={(emoji) => setTaken((before) => [...before, emoji])} />
    </div>
  )
}
```

GlassEmojiPanel aynı paneldir ve sayfada hep açık durur. Seçiciyi kendi butonuna, örneğin bir araç çubuğundakine koymak için `asChild` kullan; `closeOnSelect={false}` birden çok emoji için onu açık tutar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `onEmojiSelect` | `(emoji: string, { name }) => void` | — | Alınan emojiyle, seçilen ten renginde, ve İngilizce adıyla çağrılır. |
| `skinTone / defaultSkinTone / onSkinToneChange` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | `0` | Ten rengi: 0 sarı, 1'den 5'e en açıktan en koyuya. Senin kontrolünde ya da yalnızca başta. |
| `storageKey` | `string \| null` | `'glass-emoji'` | Tarayıcının alınanları ve ten rengini sakladığı yer; aynı anahtarı kullanan seçiciler paylaşır. |
| `frequent` | `string[]` | — | Yeterince emoji alınana kadar başta duranlar. |
| `labels` | `Partial<GlassEmojiLabels>` | — | Kendi getirdiği bütün sözcükler, başka dildeki bir sayfa için. Emojilerin adları ve arama sözcükleri İngilizcedir. |
| `children` | `ReactNode` | — | Butonun gösterdiği: örneğin seçilen emoji. Varsayılan gülen bir yüz. |
| `asChild` | `boolean` | `false` | Seçiciyi kendi butonuna koyar. Panel o zaman bir ipucu gibi gelir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Buton: 32, 40 ya da 48 px. |
| `closeOnSelect` | `boolean` | `true` | Bir emoji alınınca kapanır. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Panelin açık olup olmadığı: senin kontrolünde ya da yalnızca başta. |
| `side` | `'top' \| 'bottom'` | `'bottom'` | Butonun hangi yanında açıldığı; yer yoksa öbür yana geçer. |
| `finalFocus` | `UI SDK Popover` | — | Kapanırken odağın gittiği yer (bir öğe, bir seçici, bir işlev). Varsayılan buton. |
| `disabled` | `boolean` | `false` | Buton soluktur ve bir şey açmaz. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Butonun hangi camdan yapıldığı. |
| `tempo` | `'default' \| 'quick'` | — | `quick`: 250 ms'de açılır, 200'de kapanır. |
| `className` | `string` | — | Butonun, GlassEmojiPanel'de panelin üzerinde: boyutu, köşeleri, yeri. |
| `GlassReactionBar value / defaultValue / onValueChange` | `string \| null` | — | Seçilen emoji; aynısına yeniden basmak `null` verir. |
| `GlassReactionBar emojis` | `string[]` | `👍 ❤️ 😂 😮 😢 🙏` | Sunduğu emojiler. |
| `GlassReactionBar more` | `boolean` | `true` | Sondaki, seçiciyi açan +. |
| `GlassReactionBar size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | Button Group gibi 32, 40 ya da 48 px yüksek. |

## Erişilebilirlik

- Odak, ızgaralı bir `combobox` olan arama alanında kalır. Aşağı ok emojilere iner; oradan ok tuşları aralarında gezinir, Home ve End satırın uçlarına (⌘ ya da Ctrl ile ilkine ve sonuncusuna), Page Up ve Page Down görünen kadar gider, Enter birini alır.
- Her biri adıyla okunur ve bir aramanın kaç tane bulduğu duyurulur. İlk Escape aramayı boşaltır, ikincisi paneli kapatır ve odak butona döner.
- Sayfada yalnızca görünen satırlar vardır; ızgara kaç satır olduğunu ve hangisinde bulunduğunu söyler.
- Tepkiler tek sekme duraklı bir araç çubuğudur; her biri basılı olup olmadığını söyleyen bir butondur. Odaktaki, imlecin altındaki gibi büyür.
- Dokunmatik ekranda panel klavyesiz açılır: klavye için aramaya dokun.
- Hareketi azalt açıksa hiçbir şey büyümez ya da kaymaz. WebGL2 yoksa panel buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/emoji-picker
