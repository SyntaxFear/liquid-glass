# GlassTreeView

> İç içe şeyler: bir projenin klasörleri, bir taslağın bölümleri. Klasörler, dönen bir okun altında yüksekliğiyle açılır; düz bir vurgu seçtiğin satıra kayar.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Folder01Icon, FolderOpenIcon, Image01Icon, Pdf01Icon } from '@hugeicons/core-free-icons'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const folder = { icon: <HugeiconsIcon icon={Folder01Icon} />, openIcon: <HugeiconsIcon icon={FolderOpenIcon} /> }
const pdf = <HugeiconsIcon icon={Pdf01Icon} />
const image = <HugeiconsIcon icon={Image01Icon} />
const text = <HugeiconsIcon icon={File01Icon} />

const files = [
  {
    value: 'lisbon',
    label: 'Lisbon',
    ...folder,
    children: [
      {
        value: 'tickets',
        label: 'Tickets',
        ...folder,
        children: [
          { value: 'outbound', label: 'Outbound.pdf', icon: pdf },
          { value: 'return', label: 'Return.pdf', icon: pdf },
        ],
      },
      {
        value: 'photos',
        label: 'Photos',
        ...folder,
        trailing: 3,
        children: [
          { value: 'tram', label: 'Tram 28.jpg', icon: image },
          { value: 'pier', label: 'Pier at dusk.jpg', icon: image },
          { value: 'tiles', label: 'Blue tiles.jpg', icon: image },
        ],
      },
      { value: 'packing', label: 'Packing list.md', icon: text },
    ],
  },
  {
    value: 'porto',
    label: 'Porto',
    ...folder,
    children: [
      { value: 'cellars', label: 'Cellars to visit.md', icon: text },
      { value: 'bridge', label: 'Bridge.jpg', icon: image },
    ],
  },
  { value: 'budget', label: 'Budget.md', icon: text },
]

// Press a folder: its chevron turns, what is in it comes out from under it, and the highlight slides
// over. From the keyboard, ↑ and ↓ go from row to row, → opens a folder and ← shuts it, and typing
// "bu" goes to Budget.
export default function Demo() {
  return <GlassTreeView aria-label="Trips" items={files} defaultExpanded={['lisbon', 'tickets']} defaultValue="outbound" className="h-88 w-64" />
}
```

**Şunun için**

- Klasörlerdeki dosyalar, bir kitabın bölümleri, bir şirketin ekipleri: başkalarını içinde tutan şeyler.
- Bütün grupları bir kerede işaretleyip birkaçını geri çıkarmak.

**Şunun için değil**

- Yalnızca tek düzey: Listbox kullan.
- Her birinde birkaç değer olan satırlar: Table kullan.
- Başlığının altına katlanan metin: Accordion kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tree-view.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tuşlar, yazarak bir öğeye gitme, neyin açık, seçili ve yarı işaretli olduğu, yükleme, odak, ARIA) UI SDK'nın Tree'sinden gelir; bu yüzden Tree View `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const [file, setFile] = useState<string | null>('budget')

<GlassTreeView
  aria-label="Files"
  items={[
    {
      value: 'trip',
      label: 'Trip to Lisbon',
      icon: <FolderIcon />,
      openIcon: <FolderOpenIcon />,
      children: [
        { value: 'packing', label: 'Packing list', icon: <FileIcon /> },
        { value: 'budget', label: 'Budget', icon: <FileIcon />, trailing: 3 },
      ],
    },
  ]}
  defaultExpanded={['trip']}
  value={file}
  onValueChange={setFile}
  className="h-80 w-64"
/>
```

`children`'ı olan öğe bir klasördür; boş bir liste boş bir klasördür. Klasöre basmak onu seçer ve açar, oku ise yalnızca açar. `multiple` ile, Listbox gibi, bir dosya listesidir: bir basış yalnız onu alır, ⌘ ya da Ctrl ekler ve çıkarır, Shift oraya kadar hepsini alır.

## Örnekler

### Taşı ve yeniden adlandır

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTreeView, moveTreeItem, renameTreeItem } from '@/components/liquid-glass/glass-tree-view'

const outline = [
  {
    value: 'opening',
    label: 'Opening',
    children: [
      { value: 'harbour', label: 'The harbour at five' },
      { value: 'letter', label: 'A letter nobody signed' },
    ],
  },
  {
    value: 'crossing',
    label: 'The crossing',
    children: [
      { value: 'storm', label: 'Storm' },
      { value: 'radio', label: 'What the radio said' },
    ],
  },
  { value: 'ending', label: 'Ending', children: [] },
  { value: 'cut', label: 'Scenes cut for now' },
]

// Drag a row (on a phone, hold it first): the line says where it would land, and further left it goes a
// level out; over the middle of a folder it goes into it. From the keyboard, Alt and Shift with the arrow
// keys move it, and F2 writes a new name. The button does it too, for those who have no F2.
export default function Demo() {
  const [items, setItems] = useState(outline)
  const [scene, setScene] = useState<string | null>('letter')
  const [renaming, setRenaming] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassTreeView
        aria-label="Outline"
        items={items}
        value={scene}
        onValueChange={setScene}
        defaultExpanded={['opening', 'crossing']}
        onMove={(value, to) => setItems(moveTreeItem(items, value, to))}
        onRename={(value, label) => setItems(renameTreeItem(items, value, label))}
        renaming={renaming}
        onRenamingChange={setRenaming}
        className="h-80"
      />
      <GlassButton size="sm" disabled={!scene} onClick={() => setRenaming(scene)}>
        Rename
      </GlassButton>
    </div>
  )
}
```

`onMove` ile bir satır sürüklenebilir; dokunmatik ekranda önce basılı tutulur. Bir çizgi nereye ineceğini, bir halka bir klasörün içine gireceğini söyler; kapalı bir klasör, üzerinde beklersen açılır. Öğeler senin kalır: `moveTreeItem` ve `renameTreeItem` onları değişmiş olarak geri verir. Her seferinde bir satır, içindeki her şeyle taşınır.

### İşaretlenecek kutular

```tsx
'use client'

import { useState } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const rooms = [
  {
    value: 'kitchen',
    label: 'Kitchen',
    children: [
      { value: 'walls', label: 'Paint the walls', trailing: '6 h' },
      { value: 'tiles', label: 'New tiles', trailing: '2 days' },
      { value: 'sink', label: 'Change the sink', trailing: '3 h' },
    ],
  },
  {
    value: 'bathroom',
    label: 'Bathroom',
    children: [
      { value: 'mirror', label: 'Hang the mirror', trailing: '1 h' },
      { value: 'shower', label: 'Seal the shower', trailing: '2 h' },
    ],
  },
  { value: 'balcony', label: 'Oil the balcony floor', trailing: '4 h' },
]

// `checkboxes` puts a box before each row. A press on a folder's box ticks all that is in it, and it is
// half on while only some of it is. The value lists what is ticked and holds nothing else: here, the jobs.
export default function Demo() {
  const [jobs, setJobs] = useState(['walls', 'sink', 'balcony'])
  return (
    <div className="flex w-full max-w-72 flex-col gap-3">
      <GlassTreeView aria-label="Jobs" multiple checkboxes items={rooms} value={jobs} onValueChange={setJobs} defaultExpanded={['kitchen', 'bathroom']} />
      <p aria-live="polite" className="px-5 text-[13px] text-neutral-600 dark:text-neutral-400">
        {jobs.length ? `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} for this month` : 'Nothing for this month'}
      </p>
    </div>
  )
}
```

`checkboxes` ile birlikte `multiple`: klasörün kutusu içindeki her şeyi işaretler, yalnızca bir kısmı işaretliyken yarı açıktır. Değer, işaretli olan ve içinde başka öğe bulunmayanları listeler.

### Açıldıkça getirilen

```tsx
'use client'

import { useRef } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const offices = [
  { value: 'lagos', label: 'Lagos', trailing: 'Two teams', children: [] },
  { value: 'osaka', label: 'Osaka', trailing: 'One team', children: [] },
  { value: 'tbilisi', label: 'Tbilisi', trailing: 'New', children: [] },
]
const people: Record<string, string[]> = { lagos: ['Design', 'Support'], osaka: ['Hardware'], tbilisi: [], Design: ['Amara Okafor', 'Tunde Bello'], Support: ['Ngozi Eze'], Hardware: ['Haruto Sato', 'Yui Mori'] }

// What is in a folder is fetched the first time it opens (here it takes a second): press Lagos, then
// Design. Osaka fails once: it says so, and the next press tries again. In Tbilisi there is nobody yet.
export default function Demo() {
  const failed = useRef(false)
  const load = async (value: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (value === 'osaka' && !failed.current) {
      failed.current = true
      throw new Error('Offline')
    }
    return people[value].map((label) => ({ value: label, label, ...(people[label] && { children: [] }) }))
  }
  return <GlassTreeView aria-label="Offices" items={offices} loadChildren={load} empty="Nobody yet" size="md" className="h-88 w-72" />
}
```

`loadChildren`, boş bir klasör ilk açıldığında çalışır. Öğelerini geri ver, ağaç onları tutar; ya da kendin `items` içine koy (taşınabiliyor ya da yeniden adlandırılabiliyorlarsa böyle yap). Başarısız olursa satır bunu söyler ve sonraki basış yeniden dener.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `items` | `{ value; label; icon?; openIcon?; trailing?; children?; disabled? }[]` | — | Öğeler, sırasıyla, her biri içindekilerle. `openIcon`, klasör açıkken ikonun yerini alır; `trailing` satırın sonundaki sessiz yazıdır. |
| `multiple` | `boolean` | `false` | Birden çok seçilebilir: değer o zaman bir dizidir. |
| `checkboxes` | `boolean` | `false` | `multiple` ile: her öğenin önünde işaretlenecek bir kutu. |
| `value` | `string \| null, or string[]` | — | Seçili olan (kontrollü). `null`: hiçbir şey. |
| `defaultValue` | `string \| null, or string[]` | — | Ağaç seçimini kendi tutarken başta seçili olan. |
| `onValueChange` | `(value) => void` | — | Yeni değerle çağrılır. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: ok tuşları gezerken seçer, `multiple` ile bir basış yalnız onu alır. `manual`: yalnızca gezerler; Space, Enter ya da bir basış seçer, `multiple` ile ekler ya da çıkarır. |
| `expanded / defaultExpanded / onExpandedChange` | `string[] / string[] / (expanded) => void` | — | Açık olan klasörler: senin kontrolünde ya da yalnızca başta. |
| `loadChildren` | `(value, { signal }) => Promise<items \| void>` | — | Boş bir klasörün içindekileri, ilk açılışında getirir. Bu sırada yeniden kapatılırsa `signal` iptal eder. |
| `onMove` | `(value, { parent, index }) => void` | — | Satırların taşınmasını sağlar; birinin nereye gideceğiyle çağrılır: hangi klasöre (`null`: hiçbirine) ve oradaki sırasına. |
| `onRename` | `(value, label) => void` | — | Öğelerin F2 ile yeniden adlandırılmasını sağlar, yeni adla çağrılır. |
| `renaming / onRenamingChange` | `string \| null / (value) => void` | — | Adı yazılmakta olan öğe; kendi menünden ya da butonundan başlatmak için. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | 32, 40 ya da 48 px satırlar. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Sayfaya yaslanan camdan bir panel ya da arkasındakinin üzerinde yüzen bir levha. |
| `empty` | `ReactNode` | `'Nothing here'` | İçinde bir şey olmayan açık bir klasörde ve öğesi olmayan bir ağaçta görünür. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `controller` | `TreeController` | — | `createTreeController()`: başka yerden `expandAll`, `collapseAll`, `reveal(value)`… |
| `renameLabel / errorLabel` | `string` | `'Name' / 'Not loaded'` | Adın yazıldığı alanın erişilebilir adı ve getirilemeyen bir klasörün yanındaki söz. |
| `moveLabel` | `(label, { parent, position, total }) => string` | `'Storm, 2 of 5 in The crossing'` | Bir öğe taşındığında ekran okuyucunun duyduğu. |
| `announcement` | `({ type, value, label }) => string \| null` | — | Bir klasör açıldığında, kapandığında, yüklendiğinde ya da yüklenemediğinde ekran okuyucunun duyduğu: varsayılan olarak birkaç İngilizce sözcük. |
| `className` | `string` | — | Panelin üzerinde: genişliği (varsayılan, içinde durduğu yerinki), yüksekliği, köşeleri. |
| `…` | `div props` | — | Diğer her yerel prop ağaca gider: `aria-label`, `onDoubleClick`… |

## Erişilebilirlik

- WAI-ARIA tree kalıbı: her öğe düzeyini, sırasını, açık ve seçili ya da işaretli olup olmadığını söyler. Ağaca `aria-label` ile ad ver.
- Tek sekme durağı. Yukarı ve aşağı satır satır gezer, sağ bir klasörü açar, sonra içine girer, sol kapatır ya da dışına çıkar; Home, End, ilk harfleri yazmak ve yanındakilerin hepsini açmak için `*`. Space bir kutuyu işaretler.
- Sürüklenebilen her şey Alt ve Shift ile ok tuşlarıyla da taşınır: yukarı ve aşağı kendi düzeyinde ve ötesine, sol klasörün dışına, sağ üstündekinin içine. F2 yeniden adlandırır; Enter adı tutar, Escape tutmaz.
- Dokunmatik ekranda F2 yoktur ve herkes sürükleyemez: ikisini de `renaming` ve `moveTreeItem` ile bir menüde de sun.
- Hareketi azalt açıksa klasörler hemen açılır, hiçbir satır ya da vurgu yol almaz. WebGL2 yoksa cam, düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/tree-view
