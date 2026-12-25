# GlassCommand

> Bütün uygulama klavyenin altında. ⌘K ile, imleci alanında hazır bir cam yukarıdan iner; yazdıkların komutları ayıklar, cam da geriye kalan kadar uzun olur.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, Calendar03Icon, FileExportIcon, LanguageCircleIcon, Moon02Icon, Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} />, keywords: ['create'], shortcut: 'mod+shift+l' },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} />, keywords: ['share', 'friend'], shortcut: 'mod+i' },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} />, keywords: ['flights', 'hotels'] },
  { value: 'export', label: 'Export the plan', group: 'Trips', icon: <HugeiconsIcon icon={FileExportIcon} />, keywords: ['pdf', 'print'], shortcut: 'mod+shift+e' },
  {
    value: 'theme',
    label: 'Change theme',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Moon02Icon} />,
    placeholder: 'Pick a theme',
    keywords: ['dark', 'light'],
    items: [
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'Same as the system' },
    ],
  },
  {
    value: 'week',
    label: 'Start the week on',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Calendar03Icon} />,
    placeholder: 'Pick a day',
    items: [
      { value: 'monday', label: 'Monday' },
      { value: 'saturday', label: 'Saturday' },
      { value: 'sunday', label: 'Sunday' },
    ],
  },
  {
    value: 'language',
    label: 'Language',
    group: 'Settings',
    icon: <HugeiconsIcon icon={LanguageCircleIcon} />,
    placeholder: 'Pick a language',
    items: [
      { value: 'en', label: 'English' },
      { value: 'ka', label: 'Georgian', description: 'ქართული' },
      { value: 'tr', label: 'Turkish', description: 'Türkçe' },
    ],
  },
]

// Type "ex" or "ntr": the letters that match stand out, and the pane follows what is left of the list.
// ↑ and ↓ move, Enter runs the command. Choose Change theme and its page slides in; Backspace in the
// empty field goes back.
export default function Demo() {
  return (
    <div className="flex h-[30rem] w-full items-start justify-center">
      <GlassCommand items={items} className="w-full max-w-md" />
    </div>
  )
}
```

**Şunun için**

- Araç çubuğuna sığandan çok eylemi olan, insanların her gün döndüğü bir uygulama.
- Klavyeden ayrılmadan bir yere gitmek, bir ayarı değiştirmek, bir kişi seçmek.
- Komutların sayfanın içinde durduğu bir başlangıç sayfası ya da panel: iletişim kutusu olmadan `GlassCommand`.

**Şunun için değil**

- Sayfadaki tek bir alanla içerik (dosya, kişi, sayfa) aramak: Search kullan.
- Bir form için değer seçmek: Combobox kullan.
- Bir eyleme giden tek yol olarak. Paletin yaptığı, sayfada başka bir yerde de bulunmalı.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/command.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tuşlar, sıralama, sayfalar, odak, ARIA) UI SDK'nın Command ve Dialog'undan gelir; bu yüzden Command `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

<GlassCommandDialog
  items={[
    { value: 'trip', label: 'New trip', group: 'Trips', icon: <Plus />, shortcut: 'mod+shift+l', onSelect: createTrip },
    {
      value: 'theme',
      label: 'Change theme',
      group: 'Settings',
      items: [
        { value: 'light', label: 'Light', onSelect: () => setTheme('light') },
        { value: 'dark', label: 'Dark', onSelect: () => setTheme('dark') },
      ],
    },
  ]}
>
  <GlassDialogTrigger>Search <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger>
</GlassCommandDialog>
```

Cam, Dialog'unkidir ve Dialog'un yayıyla 32 px yukarıdan yerine iner; alanının altındaki çizgi ekranın üçte birine denk gelir. Telefonda ise klavyeden uzakta, en üstte durur. Yüksekliği listeyi izler. Yazdığın, bir adın harfleriyle sırayla eşleşir, araya başka harfler girebilir ("ntr", New trip'i bulur) ve eşleşen harfler öne çıkar; ikinci satır, grup ve `keywords` ise yazıldıkları gibi eşleşir. Escape her seferinde bir adım geri gider: metin, sayfa, cam.

## Örnekler

### Sayfanın üstünde, ⌘K ile

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, FileExportIcon, Search01Icon, Ticket01Icon, UserAdd01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCommandDialog, type GlassCommandItem } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} /> },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} /> },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
  { value: 'split', label: 'Split the costs', description: 'Between everyone on the trip', group: 'Money', icon: <HugeiconsIcon icon={Wallet01Icon} /> },
  { value: 'export', label: 'Export the plan', description: 'Takes a moment', group: 'Money', icon: <HugeiconsIcon icon={FileExportIcon} />, onSelect: () => wait(1500) },
]

// Press ⌘K (Ctrl K elsewhere), or the button: the pane falls in with the caret in its field. Run a
// command and it goes; open it again and that command stands on top, under Recent. "Export the plan"
// returns a Promise: its row is busy until it settles, and the pane waits for it.
export default function Demo() {
  const [recent, setRecent] = useState<string[]>([])
  return (
    <div className="flex h-60 items-center justify-center">
      <GlassCommandDialog
        items={items}
        recent={recent}
        onAction={(item) => setRecent((last) => [item.value, ...last.filter((value) => value !== item.value)].slice(0, 2))}
      >
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={Search01Icon} />} iconPosition="start">
          Search commands <GlassKbd keys="mod+k" size="sm" className="ms-2" />
        </GlassDialogTrigger>
      </GlassCommandDialog>
    </div>
  )
}
```

Aynı tuşlar onu açar ve kapatır; `GlassCommandDialog`'un içine koyduğun şey de açar, çünkü telefonda ⌘K yoktur. `onAction`'ın getirdiği değerleri sakla ve `recent` olarak geri ver: o komutlar bir dahaki sefere en üstte durur. Promise döndüren bir komut, sonuçlanana kadar meşgul hâlde kalır; cam ondan sonra gider. Bir komutun `shortcut`'ı, cam kapalıyken de onu çalıştırır; sayfası olan bir komutunki ise paleti o sayfada açar.

### Getirilen bir sayfa

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const people = ['Amara Okafor', 'Diego Fuentes', 'Hana Suzuki', 'Leyla Demir', 'Nino Beridze', 'Omar Haddad', 'Sofia Lindgren', 'Tariq Aziz']

// Stands in for your server: it answers after half a second, and fails when the text is "error".
const findPeople = (query: string, signal: AbortSignal) =>
  new Promise<GlassCommandItem[]>((resolve, reject) => {
    const id = setTimeout(() => {
      if (query === 'error') return reject(new Error('No connection'))
      resolve(people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, icon: <GlassAvatar name={name} size="xs" aria-hidden /> })))
    }, 500)
    signal.addEventListener('abort', () => clearTimeout(id))
  })

const items: GlassCommandItem[] = [
  { value: 'invite', label: 'Invite to the trip', icon: <HugeiconsIcon icon={UserAdd01Icon} />, placeholder: 'Search people', loadItems: findPeople },
  { value: 'bookings', label: 'Show bookings', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
]

// Choose Invite to the trip: its page opens at once and the people on it are fetched, then again for
// what you type. Until the answer is there the pane keeps its height, and what still matches stays.
// Type "error" to see it fail; Retry, or Enter, asks again.
export default function Demo() {
  const [last, setLast] = useState('Nobody invited yet')
  return (
    <div className="flex h-[30rem] w-full max-w-md flex-col gap-4">
      <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">{last}</p>
      <GlassCommand items={items} defaultPages={['invite']} onAction={(item) => setLast(item.value === 'bookings' ? 'Two flights and a hotel' : `${item.label} is invited`)} />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`items` taşıyan bir komut, kayarak gelen kendi sayfasını açar; boş alanda Backspace, Escape ya da sayfanın adını taşıyan düğme geri, önceden yazılana döner. `loadItems(query, signal)` ile sayfa açılırken ve yazdıkça getirilir; metin değişince `signal` iptal edilir, onu `fetch`'e ver. Yanıt gelene kadar cam yüksekliğini korur ve son yanıttan hâlâ eşleşenler kalır. Paletin kendisindeki `loadItems`, ilk sayfada yazılan için kendi komutlarının ardına yenilerini ekler.

## Kendi kodundan

Bir denetleyici onu dışarıdan yönetir: bir sayfa açar, alanı boşaltır, vurgulananı çalıştırır.

```tsx
import { GlassCommand, createCommandController } from '@/components/liquid-glass/glass-command'

const palette = createCommandController()

<GlassCommand items={items} controller={palette} className="w-96" />
<button onClick={() => palette.push('theme')}>Theme…</button>
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `items` | `GlassCommandItem[]` | — | Komutlar, sırasıyla. Aynı `group` değerini taşıyan, yan yana duranlar onun adının altında toplanır. |
| `GlassCommandItem value / label` | `string / string` | — | Komutu tanıtan değer (hiçbir sayfada iki komut aynısını taşımaz) ve görünen adı. |
| `GlassCommandItem description / icon / keywords` | `string / ReactNode / string[]` | — | İkinci, daha sakin bir satır; bir ikon ya da `sm` bir Avatar; bulunmasını sağlayan başka sözcükler. |
| `GlassCommandItem group` | `string` | — | Altında durduğu başlık. |
| `GlassCommandItem shortcut` | `string` | — | Onu çalıştıran tuşlar, `mod+shift+l` gibi; sonunda Kbd olarak yazar. |
| `GlassCommandItem onSelect` | `() => unknown` | — | Komutu çalıştırır. Promise, sonuçlanana kadar onu meşgul tutar; başarısız olursa palet açık kalır. Bir dialog'da sormak için Promise döndürme: `() => void ask()`. |
| `GlassCommandItem items / loadItems` | `GlassCommandItem[] / (query, signal) => Promise<GlassCommandItem[]>` | — | Kendi sayfası: komutları ya da onları getiren bir fonksiyon. |
| `GlassCommandItem placeholder` | `string` | — | Sayfasındaki boş alanda yazan. |
| `GlassCommandItem disabled` | `boolean` | `false` | Soluk; tuşlar üstünden atlar. |
| `loadItems` | `(query: string, signal: AbortSignal) => Promise<GlassCommandItem[]>` | — | İlk sayfada yazılan için, kendi komutlarının ardından gelen komutlar. |
| `recent` | `string[]` | — | Son çalıştırılan komutların değerleri, en yenisi önce: bir şey yazılmamışken en üstte dururlar. |
| `recentLabel` | `string` | `'Recent'` | Üstlerindeki başlık. |
| `onAction` | `(item: GlassCommandItem) => unknown` | — | Komutun kendi `onSelect`'inden sonra, komutla birlikte çalışır. Promise onu da meşgul tutar. |
| `label` | `string` | `'Commands'` | Paletin ve alanının erişilebilir adı. |
| `placeholder` | `string` | `'Search commands'` | Boş alanda yazan. |
| `query / defaultQuery / onQueryChange` | `string / string / (query: string) => void` | — | Yazılan metin: ya sen tutarsın ya da yalnızca başlangıcını verirsin. |
| `pages / defaultPages / onPagesChange` | `string[] / string[] / (pages: string[]) => void` | — | Açık olan sayfalar, her biri komutunun `value` değeriyle. |
| `empty` | `ReactNode` | `'No results'` | Hiçbir şey eşleşmediğinde görünür. |
| `announcement` | `(change) => string \| null` | — | Liste değişirken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri (`3 results`). |
| `loadingLabel` | `string` | `'Loading'` | Komutlar getirilirken dönen çizgilerin yanında yazar. |
| `errorLabel` | `string` | `'Could not load'` | Getirme başarısız olunca yazan. |
| `retryLabel` | `string` | `'Retry'` | Yeniden soran düğme. Enter da aynısını yapar. |
| `footer` | `ReactNode` | — | Listenin altında tuşların yerine duran; hiçbir şey için `null`. Tuşlar dokunmatik ekranda gösterilmez. |
| `keyLabels` | `{ move?; run?; back?; close? }` | — | Tuşların yanındaki sözcükler, kendi dilinde: `Move`, `Run`, `Back`, `Close`. |
| `controller` | `CommandController` | — | `createCommandController()`: dışarıdan `push`, `pop`, `setQuery`, `run`, `focus`. |
| `className` | `string` | — | Camın üzerinde: genişliği (en çok 36rem) ve köşeleri. |
| `GlassCommandDialog shortcut` | `string \| null` | `'mod+k'` | Onu her yerden açıp kapatan tuşlar; hiçbiri için `null`. |
| `GlassCommandDialog children` | `ReactNode` | — | Tuşların yanında onu açan: bir `GlassDialogTrigger`. |
| `GlassCommandDialog open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Kendin aç ya da kendi durumunu tutsun. |
| `GlassCommandDialog dim` | `number` | `0.3` | Arkasındaki sayfanın ne kadar karardığı, 0–1. |
| `…` | `div props` | — | Diğer her yerel prop, alanı ve listeyi saran elemana gider. |

## Erişilebilirlik

- Hep açık duran bir `listbox`'ın üstünde bir `combobox`: ↑, ↓, Page Up ve Page Down vurguyu gezdirirken imleç alanda kalır, Enter çalıştırır. Devre dışı komutlar atlanır.
- Kaç komut kaldığı ve hiçbir şeyin eşleşmediği, yazma duraklayınca duyurulur. Kısayol `aria-keyshortcuts` ile söylenir; tuş kapakları yalnızca çizimdir.
- İletişim kutusunda arkadaki sayfa etkisizdir; odak alanda başlar ve bulunduğu yere geri döner.
- Hareketi azalt açıksa cam yalnızca belirir, sayfalar kaymaz ve yükseklik anında değişir. WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/command
