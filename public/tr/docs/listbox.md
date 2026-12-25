# GlassListbox

> Hep göz önünde duran bir seçenek listesi: bir kenar çubuğunun klasörleri, iki bölmeli bir seçici. Seçili satırın üzerinde düz bir vurgu durur ve bir sonrakine kayar.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, InboxIcon, PencilEdit02Icon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const folders = [
  { value: 'inbox', label: 'Inbox', icon: <HugeiconsIcon icon={InboxIcon} />, trailing: 12, group: 'Mail' },
  { value: 'drafts', label: 'Drafts', icon: <HugeiconsIcon icon={PencilEdit02Icon} />, trailing: 3, group: 'Mail' },
  { value: 'sent', label: 'Sent', icon: <HugeiconsIcon icon={SentIcon} />, group: 'Mail' },
  { value: 'archive', label: 'Archive', icon: <HugeiconsIcon icon={ArchiveIcon} />, group: 'Mail' },
  { value: 'trash', label: 'Trash', icon: <HugeiconsIcon icon={Delete02Icon} />, group: 'Mail' },
  { value: 'family', label: 'Family', group: 'Labels' },
  { value: 'invoices', label: 'Invoices', trailing: 1, group: 'Labels' },
  { value: 'school', label: 'School', group: 'Labels' },
  { value: 'trips', label: 'Trips', trailing: 4, group: 'Labels' },
]

// Press another folder: the highlight slides over to it. From the keyboard, the arrow keys choose as
// they go, and typing "tr" goes to Trash. Scroll, and the name of the group stays in sight.
export default function Demo() {
  return <GlassListbox aria-label="Folders" options={folders} defaultValue="inbox" className="h-[306px] w-64" />
}
```

**Şunun için**

- Ekranın kalanında ne görüneceğini belirleyen bir seçim: bir klasör, bir bölüm, bir konuşma.
- Bir dosya listesindeki gibi birkaç satır seçip onlarla bir şey yapmak.

**Şunun için değil**

- Bir formda, katlanıp gizli kalabilecek bir seçim: Select kullan.
- İç içe şeyler: Tree View kullan.
- Seçim değil eylemler: Menu kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tuşlar, aralıklar, yazarak bir seçeneğe gitme, odak, form, ARIA) UI SDK'nın Listbox'ından gelir; bu yüzden Listbox `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const [folder, setFolder] = useState<string | null>('inbox')

<GlassListbox
  aria-label="Folders"
  options={[
    { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 },
    { value: 'drafts', label: 'Drafts', icon: <PencilIcon />, trailing: 3 },
    { value: 'sent', label: 'Sent', icon: <SentIcon /> },
  ]}
  value={folder}
  onValueChange={setFolder}
  className="h-80 w-64"
/>
```

Kaç satır olursa olsun tek bir cam panele yaslanır. Vurgu, seçtiğin satıra kayan, onu birkaç piksel geçip oturan tek bir düz elemandır; bir ok tuşu basılı tutulursa seçimin ardından acele eder. Aynı `group` seçenekleri onun adının altında durur ve onlar kayarken ad göz önünde kalır: listeye bir yükseklik ver, `h-80` ya da `max-h-80`.

## Örnekler

### Aynı anda birkaçı

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const columns = ['Arrival', 'Departure', 'Driver', 'Group size', 'Guide', 'Hotel', 'Language', 'Price', 'Status'].map((label) => ({ value: label, label }))

// Choose as in a file list: a press takes one, ⌘ or Ctrl adds, Shift takes all up to it (on a touch
// screen a tap adds). Then send them over to the other side.
export default function Demo() {
  const [shown, setShown] = useState(['Arrival', 'Guide', 'Status'])
  const [picked, setPicked] = useState<string[]>([])
  const inTable = picked.filter((c) => shown.includes(c))
  const outside = picked.filter((c) => !shown.includes(c))
  const pane = (label: string, own: typeof columns, chosen: string[]) => (
    <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-1">
      <span className="px-5 text-sm font-medium text-neutral-900 dark:text-white">{label}</span>
      <GlassListbox aria-label={label} multiple options={own} value={chosen} onValueChange={setPicked} className="h-52 sm:h-72" />
    </div>
  )
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3 sm:flex-row">
      {pane('Columns', columns.filter((c) => !shown.includes(c.value)), outside)}
      <div className="flex gap-2 sm:flex-col">
        <GlassButton aria-label="Show in the table" disabled={!outside.length} onClick={() => setShown([...shown, ...outside])} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowRight02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
        <GlassButton aria-label="Take out of the table" disabled={!inTable.length} onClick={() => setShown(shown.filter((c) => !inTable.includes(c)))} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowLeft02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
      </div>
      {pane('In the table', columns.filter((c) => shown.includes(c.value)), inTable)}
    </div>
  )
}
```

`multiple` ile bir dosya listesi gibi çalışır: bir basış yalnız onu alır, ⌘ ya da Ctrl ekler ve çıkarır, Shift oraya kadar hepsini alır; yan yana satırlar tek bir şekil olur. Dokunmatik ekranda her dokunuş ekler ve çıkarır. İşaretlenecek bir liste için `activation="manual"` bunu her basışta yapar, ok tuşları yalnızca gezer.

### Bir haritanın üzerinde

```tsx
'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const stops = [
  { value: 'pier', label: 'Pier 7', description: 'Every 15 min', trailing: '4 min', at: 'top-[12%] left-[92%]' },
  { value: 'market', label: 'Fish market', description: 'Every 15 min', trailing: '9 min', at: 'top-[calc(42%+6px)] left-[91%]' },
  { value: 'bridge', label: 'Old bridge', description: 'Every 30 min', trailing: '16 min', at: 'top-[78%] left-[calc(58%+6px)]' },
  { value: 'park', label: 'Botanic park', description: 'Weekends', trailing: '25 min', at: 'top-[90%] left-[24%]' },
]

// `variant="glass"` for a list that lies over something: a map, here in plain shapes. Choose a stop,
// and its mark on the map takes the colour.
export default function Demo() {
  const [stop, setStop] = useState<string | null>('market')
  return (
    <div className="relative isolate h-[26rem] w-full max-w-xl overflow-hidden rounded-3xl bg-sky-200 dark:bg-sky-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute -top-10 -left-10 h-64 w-72 rounded-[64px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-1/2 left-10 h-72 w-80 rounded-[72px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-0 left-[58%] h-full w-3 bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-[42%] left-0 h-3 w-full bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-16 left-20 size-24 rounded-full bg-orange-300 dark:bg-orange-800" />
        <span className="absolute top-72 left-32 h-10 w-40 rounded-2xl bg-rose-300 dark:bg-rose-900" />
        {stops.map(({ value, at }) => (
          <span key={value} className={`absolute size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-150 ${at} ${value === stop ? 'bg-[#1e6ef4]' : 'bg-neutral-500'}`} />
        ))}
      </div>
      <GlassListbox aria-label="Stops" variant="glass" options={stops} value={stop} onValueChange={setStop} className="absolute top-6 left-6 w-64" />
    </div>
  )
}
```

`variant="glass"` bir şeyin üzerinde duran liste içindir: sayfanın üzerinde açılan her şeyin yapıldığı camdan bir levha.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; trailing?; group?; disabled? }[]` | — | Seçenekler, sırasıyla. `trailing` satırın sonundaki sessiz yazıdır: bir sayı, bir tarih. |
| `multiple` | `boolean` | `false` | Birden çok seçilebilir: değer o zaman bir dizidir. |
| `value` | `string \| null, or string[]` | — | Seçili olan (kontrollü). `null`: hiçbir şey. |
| `defaultValue` | `string \| null, or string[]` | — | Liste seçimini kendi tutarken başta seçili olan. |
| `onValueChange` | `(value) => void` | — | Yeni değerle çağrılır. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: ok tuşları gezerken seçer, `multiple` ile bir basış yalnız onu alır. `manual`: yalnızca gezerler; Space, Enter ya da bir basış seçer, `multiple` ile ekler ya da çıkarır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px satırlar; ikinci satırla 44, 52 ya da 60. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Sayfaya yaslanan camdan bir panel ya da arkasındakinin üzerinde yüzen bir levha. |
| `marks` | `'fill' \| 'check'` | `'fill'` | Seçili satırın nasıl belli olduğu: zemini ya da açılan listelerdeki gibi sonundaki onay işareti. |
| `empty` | `ReactNode` | `'Nothing here'` | Hiç seçenek yokken görünür. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | İçinde gezilir ama değiştirilemez. |
| `required` | `boolean` | `false` | Değer olmadan form gönderilmez. |
| `name` | `string` | — | Değeri ya da her birini formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `className` | `string` | — | Panelin üzerinde: genişliği (varsayılan, içinde durduğu yerinki), yüksekliği, köşeleri. |
| `…` | `div props` | — | Diğer her yerel prop listeye gider: `aria-label`, `onDoubleClick`… |

## Erişilebilirlik

- WAI-ARIA listbox kalıbı: adlandırılmış gruplar içinde `option`lardan oluşan bir `listbox`. Ona `aria-label` ile ya da bir GlassField etiketiyle ad ver.
- Tek sekme durağı. Ok tuşları, Home, End, Page Up ve Page Down gezer; yazmak öyle başlayan seçeneğe gider, devre dışı olanlar atlanır. `multiple` ile Shift ve ok tuşu seçimi uzatır, ⌘A ya da Ctrl+A hepsini alır.
- `trailing` içindeki yalnızca okunur: bir satıra basılacak bir şey koyma.
- Hareketi azalt açıksa vurgu yol almaz. WebGL2 yoksa cam, düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/listbox
