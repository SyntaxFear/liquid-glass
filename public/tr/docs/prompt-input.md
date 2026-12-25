# GlassPromptInput

> Bir asistanla konuşulan kutu: yazılanla ve onunla giden dosyalarla büyüyen tek bir cam gövde. Araçları metnin altında durur; yanıt gelirken gönder butonu Durdur olur.

```tsx
'use client'

import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlobeIcon, Idea01Icon } from '@hugeicons/core-free-icons'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

const models = [
  { value: 'fast', label: 'Fast', description: 'For most questions' },
  { value: 'careful', label: 'Careful', description: 'Thinks longer, checks itself' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write: Enter sends, Shift+Enter begins a line, and the glass grows with the text. The answer takes three
// seconds here, and until then the button is Stop. Files can be chosen, pasted, or dropped on the box, and the
// name of the model opens the others. Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [asked, setAsked] = useState('')
  const [answering, setAnswering] = useState(false)
  const [search, setSearch] = useState(true)
  useEffect(() => {
    if (!answering) return
    const timer = setTimeout(() => setAnswering(false), 3000)
    return () => clearTimeout(timer)
  }, [answering])
  return (
    <div className="relative isolate grid min-h-[24rem] w-full max-w-xl grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto_1fr] gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col justify-end">{asked && <GlassMessage from="me">{asked.length > 200 ? `${asked.slice(0, 200)}…` : asked}</GlassMessage>}</div>
      <GlassPromptInput
        placeholder="Ask about your trip"
        accept="image/*,.pdf"
        maxFiles={5}
        voice
        running={answering}
        onStop={() => setAnswering(false)}
        onSend={({ text, files }) => {
          setAsked(text || files.map(({ file }) => file.name).join(', '))
          setAnswering(true)
        }}
      >
        <GlassPromptTool icon={<HugeiconsIcon icon={GlobeIcon} />} pressed={search} onPressedChange={setSearch}>
          Search
        </GlassPromptTool>
        <GlassPromptTool icon={<HugeiconsIcon icon={Idea01Icon} />} defaultPressed={false}>
          Think
        </GlassPromptTool>
        <GlassPromptModel models={models} />
      </GlassPromptInput>
    </div>
  )
}
```

**Şunun için**

- Dosyaları, araçları ya da model seçimi olan bir asistanın mesaj kutusu.
- İnsanlardan söz edilen (`mentions`) ya da komut verilen (`commands`) bir sohbet.

**Şunun için değil**

- Çevresinde hiçbir şey olmayan düz bir mesaj: `submitShortcut="enter"` ile Textarea kullan.
- Bir formdaki uzun metin: Textarea ya da Rich Text Editor kullan.
- Bir şey aramak ya da uygulamanın bir komutunu çalıştırmak: Search ya da Command kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/prompt-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Message ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

> Parçalarının davranışı (alan; seçilen, bırakılan ve yapıştırılan dosyalar; imleçteki listeler; menü) UI SDK'nın Textarea, File Input, Trigger Menu ve Menu'sünden gelir; bu yüzden Prompt Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

<GlassPromptInput
  placeholder="Ask anything"
  accept="image/*,.pdf"
  upload={upload}
  voice
  running={answering}
  onStop={stop}
  onSend={({ text, files }) => ask(text, files.map((one) => one.result))}
>
  <GlassPromptTool icon={<GlobeIcon />} pressed={search} onPressedChange={setSearch}>Search</GlassPromptTool>
  <GlassPromptModel models={models} value={model} onValueChange={setModel} />
</GlassPromptInput>
```

Enter gönderir, Shift+Enter yeni satır açar. Dokunmatik klavyede Shift+Enter yoktur; orada Enter yeni satırdır, buton gönderir. Gönderilen, kutudan hemen çıkar; `onSend`'den bir Promise döndür, kutu o sonuçlanana kadar meşgul olur, başarısız olursa metin ve dosyalar geri gelir. Bu sırada yazmaya devam edilebilir.

`accept` dosyalara izin verir: artıyla seçilen, kutunun üstüne bırakılan ya da içine yapıştırılan. File Upload'daki gibi yazılan `upload` ile her biri gelir gelmez yola çıkar, göndermek hepsi varana kadar bekler. `voice` söyleneni tarayıcının kendi duymasıyla yazar; bu Chrome ve Safari'de vardır, Firefox'ta yoktur: kaydı sözcüklere çeviren bir işlev ver, hepsinde çalışır.

## Örnekler

### Sorulabilecekler

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'

const suggestions = [
  { label: 'Three days in Svaneti', text: 'Plan three days in Svaneti for two people who like to walk, but not all day.' },
  { label: 'What to pack for October', text: 'What should I pack for the mountains in October?' },
  { label: 'Dinner for eight', text: 'Find a place in Tbilisi with a table for eight on Friday at ' },
]

// What one might ask, over the box for as long as it is empty. A press writes the whole of it, so that it can
// still be changed, and the chips fold away; empty the box and they are back.
export default function Demo() {
  const [asked, setAsked] = useState('')
  return (
    <div className="flex min-h-[20rem] w-full max-w-xl flex-col items-start justify-center gap-5 text-neutral-900 dark:text-white">
      <p className="px-1 text-[22px] leading-7 font-semibold text-balance">{asked ? 'And after that?' : 'Good evening, Yuki. Where to?'}</p>
      <GlassPromptInput placeholder="Ask about your trip" suggestions={suggestions} onSend={({ text }) => setAsked(text)} />
    </div>
  )
}
```

`suggestions`, kutu boşken üstünde duran çiplerdir. Basınca metinleri kutuya yazılır, böylece hâlâ değiştirilebilir. `GlassPromptSuggestions` aynı sıranın tek başına, başka bir yer için olanıdır.

### Komutlar ve söz etmeler

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput, type GlassPromptCommand } from '@/components/liquid-glass/glass-prompt-input'

const people = [
  { value: 'ana', label: 'Ana Beridze', description: 'Mountain guide' },
  { value: 'kofi', label: 'Kofi Mensah', description: 'Cook' },
  { value: 'yuki', label: 'Yuki Tanaka', description: 'Photographer' },
]

// Type a slash at the start for what it can do, or an @ anywhere for who is coming: the list swells out of the
// box and narrows as you go on. The arrow keys and Enter choose, Escape leaves the letter as it is. /plan is
// written, /clear runs at once. What is sent says who was mentioned.
export default function Demo() {
  const [sent, setSent] = useState('')
  const commands: GlassPromptCommand[] = [
    { value: 'plan', label: '/plan', description: 'Make a plan, day by day' },
    { value: 'pack', label: '/pack', description: 'What to take along' },
    { value: 'clear', label: '/clear', description: 'Begin anew', onSelect: () => setSent('') },
  ]
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col justify-end gap-3">
      <p role="status" className="px-2 text-sm text-neutral-600 dark:text-neutral-400">
        {sent}
      </p>
      <GlassPromptInput placeholder="Type / or @" commands={commands} mentions={people} onSend={({ text, mentions }) => setSent(`${text}${mentions.length ? ` (to ${mentions.join(' and ')})` : ''}`)} />
    </div>
  )
}
```

En baştaki bir eğik çizgi `commands`'ı, bir boşluktan sonraki @ `mentions`'ı açar. Bir komut metne yazılır ya da `onSelect` ile hemen bir şey yapar. Söz edilenler onları getiren bir işlev olabilir; `onSend`, metinde hâlâ duran herkesin `value`'sunu alır.

### Her konuşmaya bir taslak

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const talks = ['Kazbek', 'Budget', 'Kofi']

// Write something and go to another conversation: each has a draft of its own, kept in this browser under its
// `storageKey`. Come back, or load the page again, and it is still there; sent, it is gone.
export default function Demo() {
  const [talk, setTalk] = useState('Kazbek')
  return (
    <div className="flex min-h-[16rem] w-full max-w-md flex-col items-center justify-end gap-6">
      <GlassTabs aria-label="Conversation" options={talks.map((name) => ({ value: name, label: name }))} value={talk} onValueChange={setTalk} />
      <GlassPromptInput placeholder={`Write in ${talk}`} storageKey={`liquid-glass-draft:${talk}`} />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

`storageKey` ile henüz gönderilmeyen metin bu tarayıcıda saklanır. Başka bir anahtar başka bir taslaktır. Dosyalar saklanmaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `onSend` | `({ text, files, mentions }) => unknown` | — | Gönderilenle çalışır; `files` `{ file, result }` biçimindedir. Bir Promise, sonuçlanana kadar kutuyu meşgul tutar. |
| `running` | `boolean` | — | Bir yanıt yolda: hiçbir şey gönderilmez, buton Durdur olur. Varsayılan: `onSend`'in Promise'i sürerken. |
| `onStop` | `() => void` | — | Durdur'a basılınca çalışır. Verilmezse buton yalnızca meşgul görünür. |
| `children` | `ReactNode` | — | Metnin altındaki sırada duranlar: araçlar, bir model, kendi GlassInputGroupButton'ın. |
| `value / defaultValue / onValueChange` | `string / string / (text) => void` | — | Metin, sen tutuyorsan; başladığı metin; ve her değişiklik. |
| `controller` | `InputController` | — | `createInputController()` ile: metni her yerden okur, yazar ve odaklar. |
| `accept` | `string` | — | Hangi dosyaların eklenebileceği, bir input'taki gibi: `image/*,.pdf` ya da hepsi için `*`. Verilmezse dosya eklenemez. |
| `maxFiles / maxSize` | `number` | — | Kaç dosya ve her birinin en çok kaç bayt olabileceği. Dışarıda kalan, nedeniyle birlikte kutuda söylenir. |
| `upload` | `(file, { signal, onProgress }) => Promise<Result>` | — | Bir dosyayı gelir gelmez gönderir. Döndürdüğü şey dosyanın `result`'ıdır. |
| `commands` | `GlassPromptCommand[]` | — | Baştaki eğik çizginin sundukları: `value`, `label` ve gerekirse yazılacak bir `text` ya da çalışacak bir `onSelect` ile seçenekler. |
| `mentions` | `GlassFieldOption[] \| (query, signal) => Promise` | — | Bir @'ın sundukları ya da onları getiren bir işlev. |
| `voice` | `boolean \| (recording) => string \| Promise<string>` | `false` | Bir mikrofon: varsa tarayıcının kendi duyması ya da senin bir hizmetin. |
| `suggestions` | `(string \| { label, text, icon })[]` | — | Kutu boşken üstünde duran çipler. |
| `storageKey` | `string` | — | Henüz gönderilmeyeni bu tarayıcıda, bu adla saklar. |
| `rows / maxRows` | `number` | `1 / 8` | Boşken yeri olan satırlar ve büyüdüğü en çok satır. |
| `side` | `'top' \| 'bottom'` | `'top'` | Listelerin nereye açıldığı; yer yoksa öteki yana geçerler. |
| `disabled` | `boolean` | `false` | Hiçbir şey yazılamaz ve gönderilemez. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `labels` | `Partial<GlassPromptInputLabels>` | — | Sözcükleri, sayfanın dilinde: `message`, `attach`, `send`, `stop`, `drop`, `uploading`, `failed`, `retry`, `remove`, `rejected`, `loading`, `loadingFailed`, `suggestions` (bir listenin sunduğu öneri sayısından ekran okuyucunun duyacağı söz) ve `voice` altında Voice Input'unkiler. |
| `className / boxClassName` | `string` | — | Bütününün üzerinde: genişliği, yeri; camın üzerinde: köşeleri. |
| `…` | `textarea props` | — | Diğer her prop yerel textarea'ya gider: `ref`, `placeholder`, `aria-label`, `autoFocus`, `maxLength`… |
| `GlassPromptTool icon` | `ReactNode` | — | İşareti. 30rem'den dar bir kutuda tek başına durur, sözcüğü ekran okuyucu söyler. |
| `GlassPromptTool pressed / defaultPressed / onPressedChange` | `boolean / boolean / (pressed) => void` | — | Açık olup olmadığı. Üçü de yoksa senin `onClick`'in için bir butondur. |
| `GlassPromptModel models` | `{ value, label, description, disabled }[]` | — | Aralarından seçilecek modeller. |
| `GlassPromptModel value / defaultValue / onValueChange` | `string` | — | Yanıtlayan model. Varsayılan olarak ilkiyle başlar. |
| `GlassPromptModel label` | `string` | `'Model'` | Ekran okuyucunun adından önce söylediği. |
| `GlassPromptSuggestions suggestions / onSelect` | `as above / (text) => void` | — | Tek başına çipler ve birine basınca ne olduğu. |
| `GlassPromptSuggestions size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | 24, 28 ya da 32 px'lik çipler. |

## Erişilebilirlik

- Yerel bir `<textarea>`; adını `aria-label`'ından ya da placeholder'ından alır. Japonca, Çince ya da Korecede bir sözcüğü bitiren Enter sözcüğündür.
- Açık bir listede ok tuşları seçer, Enter ya da Tab alır, Escape listeyi kapatır ve yazılanı bırakır. Eşleşen yoksa liste kapanır, Enter gönderir.
- Sıradaki her kontrole Tab ile ulaşılır. Gönder ve Durdur tek bir butondur; değişirken odağı korur.
- Dışarıda kalan bir dosya ve gelmeyen bir liste bir kez sesli söylenir.
- Hareketi azalt açıksa kutu yeni boyutunu hemen alır; WebGL2 yoksa düz, buzlu bir kutudur.

Source: https://liquidglasskit.vercel.app/tr/docs/prompt-input
