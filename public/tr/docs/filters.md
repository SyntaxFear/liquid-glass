# GlassFilters

> Bir listeyi daraltan koşullar; art arda kurulur ve cümle gibi okunan bir satır olur: “Durum Açık ve Toplam 50 $ üstü”. Bir parçasını değiştirmek için ona bas.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Coins01Icon, Flag01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'

import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField, type GlassFilterMatch } from '@/components/liquid-glass/glass-filters'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const orders: Order[] = Array.from({ length: 34 }, (_, i) => ({
  id: String(4134 - i),
  customer: customers[(i * 7) % customers.length],
  placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
  status: (['Paid', 'Paid', 'Due', 'Paid', 'Late'] as const)[(i * 3) % 5],
  total: 24 + ((i * 137) % 860),
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true, cell: ({ customer }) => <span className="font-medium">{customer}</span> },
  { accessor: 'placed', header: 'Placed', sortable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer', icon: <HugeiconsIcon icon={UserIcon} /> },
  {
    id: 'status',
    label: 'Status',
    icon: <HugeiconsIcon icon={Flag01Icon} />,
    type: 'options',
    options: [
      { value: 'Paid', label: 'Paid' },
      { value: 'Due', label: 'Due' },
      { value: 'Late', label: 'Late' },
    ],
  },
  { id: 'placed', label: 'Placed', icon: <HugeiconsIcon icon={Calendar03Icon} />, type: 'date' },
  { id: 'total', label: 'Total', icon: <HugeiconsIcon icon={Coins01Icon} />, type: 'number', format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
]

// Press “is” or “Due, Late” in the chip to change it, or add another condition with + Filter: the rows
// follow as you write. The “and” between two of them turns to “or”. The rows are filtered here, with
// `applyFilters`, and handed to a Data Table.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'status', operator: 'is', value: ['Due', 'Late'] }])
  const [match, setMatch] = useState<GlassFilterMatch>('all')
  const shown = useMemo(() => applyFilters(orders, filters, fields, match), [filters, match])
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl flex-col gap-4">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={orders.length} />
      <GlassDataTable aria-label="Orders" columns={columns} data={shown} pageSize={7} defaultSort={[{ id: 'placed', desc: true }]} empty={<GlassEmptyState size="sm" title="No order is like that" />} />
    </div>
  )
}
```

**Şunun için**

- Çok alanı olan ve hangisinin sorulacağı baştan bilinmeyen bir liste.
- Birbirine ait olan ve saklanabilen koşullar: bir görünüm, listenin şu anki hâline bir bağlantı.

**Şunun için değil**

- Belli iki üç seçenek: basılı ya da basılı olmayan Chip kullan.
- Her sütunda aranacak tek bir sözcük: Data Table'ın süzme alanı yeter.
- Hep orada duran koca bir ayar formu: bir Sheet içinde Field kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/filters.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Data Table ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json
```

> Açılanlar (yerleri, odakları, Escape ve ARIA) ve sayı alanı UI SDK'nın Popover, Menu ve Number Input'undan gelir; bu yüzden Filters `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] },
  { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
  { id: 'placed', label: 'Placed', type: 'date' },
]

const [filters, setFilters] = useState<GlassFilter[]>([])
const shown = useMemo(() => applyFilters(orders, filters, fields), [orders, filters])

<GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
<GlassDataTable columns={columns} data={shown} aria-label="Orders" />
```

Bir alan seçince chip'i hemen gelir, paneli de üstünde açıktır. Yazdığın ilk harften itibaren geçerlidir; panel daha açıkken satırlar ona uyar. Henüz değeri olmayan bir koşul sana bildirilmez, değersiz bırakılan da gider. Enter, Escape ya da dışarıya basmak paneli kapatır.

Bir chip'te işleç bir menü, değer ise paneli açar. İşleç değişince değer, uyduğu yerde kalır; yeni işleç başka bir değer ister de panel onsuz kapanırsa koşul eski hâline döner. İki chip'in arasındaki sözcük, hepsi için “and”i “or” yapar: `match`i `applyFilters`e son argüman olarak ver.

## Örnekler

### Görünümler

```tsx
'use client'

import { useState } from 'react'

import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Task = { name: string; owner: string; hours: number; done: boolean }

const tasks: Task[] = [
  { name: 'Book the ferry to Naxos', owner: 'Mateo', hours: 1, done: true },
  { name: 'Compare the four hostels', owner: 'Amara', hours: 3, done: false },
  { name: 'Renew two passports', owner: 'Yuki', hours: 6, done: false },
  { name: 'Ask Lena about the boat', owner: 'Amara', hours: 1, done: false },
  { name: 'Pack the first aid kit', owner: 'Mateo', hours: 2, done: false },
]

const fields: GlassFilterField<Task>[] = [
  { id: 'name', label: 'Task' },
  { id: 'owner', label: 'Owner', type: 'options', options: ['Amara', 'Mateo', 'Yuki'].map((name) => ({ value: name, label: name })) },
  { id: 'hours', label: 'Hours', type: 'number', format: { style: 'unit', unit: 'hour' } },
  { id: 'done', label: 'Done', type: 'boolean' },
]

const views = {
  all: [],
  open: [{ field: 'done', operator: 'is', value: false }],
  amara: [
    { field: 'owner', operator: 'is', value: ['Amara'] },
    { field: 'hours', operator: 'under', value: 3 },
  ],
} satisfies Record<string, GlassFilter[]>
const names = Object.keys(views) as (keyof typeof views)[]

// A view is a list of conditions, kept as plain data: press one and its chips come. Change a chip, and
// no view is chosen any more, until the conditions are those of one again.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>(views.open)
  const shown = applyFilters(tasks, filters, fields)
  const view = names.find((name) => JSON.stringify(views[name]) === JSON.stringify(filters)) ?? null
  return (
    <div className="flex min-h-[26rem] w-full max-w-lg flex-col items-start gap-4">
      <GlassTabs
        aria-label="View"
        value={view}
        onValueChange={(name) => setFilters(views[name])}
        options={[
          { value: 'all', label: 'All' },
          { value: 'open', label: 'Open' },
          { value: 'amara', label: 'Amara, short' },
        ]}
      />
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} />
      <GlassPanel className="w-full px-4 text-[15px]">
        {shown.length === 0 && <GlassEmptyState size="sm" kind="search" title="No task fits" />}
        <ul className="divide-y divide-current/15">
          {shown.map(({ name, owner, hours, done }) => (
            <li key={name} className="flex min-h-11 items-center justify-between gap-4 py-2">
              <span className={done ? 'line-through opacity-70' : ''}>{name}</span>
              <span className="shrink-0 text-sm tabular-nums opacity-70">
                {owner}, {hours} h
              </span>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </div>
  )
}
```

Değer düz veridir; bir görünüm yalnızca bir koşul listesidir ve JSON olarak ya da sayfanın adresinde saklanabilir. Her çizimde yeni nesneler vermek sorun olmaz: bir chip, söylediğinden tanınır.

### Bir alan neler söyleyebilir

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

type Guest = { name: string; from: string; arrives: string; nights: number }

const guests: Guest[] = [
  { name: 'Ana Beridze', from: 'Tbilisi', arrives: '2026-12-27', nights: 3 },
  { name: 'Kofi Mensah', from: 'Accra', arrives: '2026-12-28', nights: 7 },
  { name: 'Priya Nair', from: 'Kochi', arrives: '2026-12-30', nights: 2 },
  { name: 'Omar Haddad', from: 'Amman', arrives: '2027-01-02', nights: 5 },
]
const cities = ['Accra', 'Amman', 'Bogotá', 'Kochi', 'Lagos', 'Lisbon', 'Osaka', 'Porto', 'Tbilisi', 'Zürich']

const fields: GlassFilterField<Guest>[] = [
  // Options with pictures.
  { id: 'name', label: 'Guest', type: 'options', options: guests.map(({ name }) => ({ value: name, label: name, icon: <GlassAvatar size="xs" name={name} aria-hidden /> })) },
  // More than eight: there is a search field over them.
  { id: 'from', label: 'From', type: 'options', operators: ['is', 'is-not'], options: cities.map((city) => ({ value: city, label: city })) },
  // A value that no field of the row has.
  { id: 'leaves', label: 'Leaves', type: 'date', operators: ['before', 'after', 'between'], accessor: ({ arrives, nights }) => new Date(Date.parse(arrives) + nights * 864e5) },
  // One way to compare: it is a word in the chip, and there is no menu for it.
  { id: 'nights', label: 'Stays', type: 'number', operators: ['over'], format: { style: 'unit', unit: 'day', unitDisplay: 'long' } },
]

// Each field says how it is compared. Press + Filter and take “From”: past eight options there is a
// search field. “Leaves” is counted from two fields of the row. Under it is what you are given: keep
// it, put it in the address of the page, or send it to your server.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'leaves', operator: 'after', value: '2026-12-31' }])
  const shown = applyFilters(guests, filters, fields)
  return (
    <div className="flex min-h-[28rem] w-full max-w-lg flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={guests.length} />
      <p className="text-[15px] leading-6">{shown.map(({ name }) => name).join(', ') || 'Nobody'}</p>
      <GlassCodeBlock size="sm" lang="json" label="What you are given" code={filters.map((filter) => JSON.stringify(filter)).join('\n') || '[]'} />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Code Block.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/code-block.json
```

`operators` bir alanın nasıl karşılaştırılacağını söyler, ilki en başta; yalnızca bir tane varsa chip'te bir sözcüktür ve menüsü yoktur. `accessor`, satırda alanı olmayan bir şeyi karşılaştırır. Seçenekler ikon ve avatar alır; sekizi geçince üstlerinde bir arama alanı durur.

Sunucunda süzeceksen `applyFilters`i bırak ve değeri gönder. Değerde yazı bir metin, sayı bir sayı, gün `"2026-12-24"`, seçenekler değerlerinin listesi, `between` iki ucudur; `empty` ve `not-empty` ise `null` taşır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `fields` | `GlassFilterField<Row>[]` | — | Neye bakılabileceği (aşağıda). |
| `value / defaultValue / onValueChange` | `{ field, operator, value }[]` | `[]` | Koşullar. Her değişiklikte, tamam olanlar sana bildirilir. |
| `match / defaultMatch / onMatchChange` | `'all' \| 'any'` | `'all'` | Bir satırın bütün koşulları mı, birini mi karşılaması gerektiği. |
| `results` | `number` | — | Kaç satır kaldığı. Satırın sonunda durur ve değiştikçe okunur. |
| `total` | `number` | — | Kaç satırın içinden. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 28, 32 ya da 40 px yükseklik: buton, chip'ler ve sözcükler. |
| `disabled` | `boolean` | `false` | İçindeki hiçbir şeye basılamaz. |
| `labels` | `Partial<GlassFiltersLabels>` | — | Kendi sözleri, senin dilinde: `add`, `filters`, `clear`, `remove`, `and`, `or`, `all`, `any`, `yes`, `no`, `value`, `from`, `to`, `search`, `none`, `results` ve her işleç için birer söz: `operators`. |
| `locale` | `string` | — | Sayıların ve tarihlerin yazıldığı dil. Varsayılan olarak sayfanınki. |
| `className` | `string` | — | Bütünün üzerinde: genişliği; varsayılan olarak durduğu yerinki. |
| `field id` | `string` | — | Bir koşulun ona verdiği ad ve satırda baktığı alanın adı. |
| `field label` | `string` | — | Menüdeki ve chip'teki adı. |
| `field type` | `'text' \| 'number' \| 'options' \| 'date' \| 'boolean'` | `'text'` | Panelin ne tuttuğu ve nasıl karşılaştırılabileceği. |
| `field icon` | `ReactNode` | — | Adın önünde. |
| `field accessor` | `(row) => unknown` | — | Satırın o addaki alanı değilse, `applyFilters`in karşılaştırdığı şey. Bir liste, değerlerinden biri uyunca geçer. |
| `field operators` | `GlassFilterOperator[]` | — | Karşılaştırma yolları: `contains`, `not-contains`, `starts-with`, `is`, `is-not`, `over`, `under`, `before`, `after`, `between`, `empty`, `not-empty`. Varsayılan olarak türe uyanların hepsi. |
| `field options` | `GlassListboxOption[]` | — | `options` ile: bir ya da birkaçı seçilebilenler. |
| `field format / step` | `Intl.NumberFormatOptions / number` | `— / 1` | `number` ile: nasıl yazıldığı ve ok tuşunun ne eklediği. Yazılan, adıma yuvarlanır: fiyatlar için `0.01` ver. |
| `field min / max` | `string` | — | `date` ile: seçilebilecek ilk ve son gün. |
| `applyFilters` | `(rows, value, fields, match?) => rows` | — | Geçen satırlar, kendi sıralarıyla. Büyük harf ve aksan fark etmez; koşul yoksa aynı dizi geri gelir. |

## Erişilebilirlik

- Satır bir araç çubuğudur: Tab ile tek durak; ok tuşları, Home ve End buton, chip parçaları ve aralarındaki sözcükler boyunca gider.
- Bir parçanın üstünde Delete ve Backspace koşulunu kaldırır; odak onun yerine gelene geçer.
- Panel, alanının adını taşıyan bir diyalogdur. İçindeki değer seçili açılır ve odağı çıktığı parçaya geri verir; vazgeçilen yeni koşul odağı + Filter'a verir.
- Ekran okuyucu kaç satır kaldığını, “and” ya da “or”dan sonra da sözcüğün bütün koşullar için ne demek olduğunu duyar.
- Hareketi azalt açıksa hiçbir şey yer değiştirmez: paneller bir anda gelir ve gider. WebGL2 yoksa düz ve buzludurlar.

Source: https://liquidglasskit.vercel.app/tr/docs/filters
