# GlassDataTable

> Çalışan bir tablo: sırala, içinde bir şey ara, sayfalarını çevir, satır seç ve onlarla bir şey yap. Sütunların ne olduğunu söyle ve satırları ver.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, MailSend02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const start: Order[] = Array.from({ length: 34 }, (_, i) => ({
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
  { accessor: 'id', header: 'Order', sortable: true, hideable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    hideable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

// Press a column's name: the rows slide to their new places, and a second press turns the order round.
// With Shift a second column is added. Choose a few rows (Shift takes all between) and what can be done
// with them comes up under the table. The filter finds words in any column that shows: try “mei paid”.
export default function Demo() {
  const [orders, setOrders] = useState(start)
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Orders"
        columns={columns}
        data={orders}
        filterable
        selectable
        pageSize={7}
        defaultSort={[{ id: 'placed', desc: true }]}
        selectionActions={(selected, clear) => (
          <>
            <GlassButtonGroupItem reveal="Remind" className="sm:[--glass-open:1]" onClick={clear}>
              <HugeiconsIcon icon={MailSend02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              reveal="Delete"
              className="sm:[--glass-open:1]"
              onClick={() => {
                setOrders(orders.filter(({ id }) => !selected.includes(id)))
                clear()
              }}
            >
              <HugeiconsIcon icon={Delete02Icon} />
            </GlassButtonGroupItem>
          </>
        )}
      />
    </div>
  )
}
```

**Şunun için**

- İnsanların üzerinde çalıştığı bir liste: siparişler, konuklar, dosyalar, ekip üyeleri.
- Bu sayfada ya da sunucunda, sığmayacak kadar çok satır.

**Şunun için değil**

- Yalnızca okunan birkaç satır: Table kullan.
- Bir listeden tek bir şey seçmek: Listbox ya da Combobox kullan.
- Parça parça kurulan koşullar: üstüne Filters koy.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Chip ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

> Süzme alanı, sütun menüsü ve sayfalar UI SDK üzerine kurulu Input, Menu ve Pagination'dır; bu yüzden Data Table `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir. Hiçbir tablo kütüphanesi kullanılmaz.

## Kullanım

```tsx
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (order) => day(order.placed) },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (order) => money(order.total) },
]

<GlassDataTable
  aria-label="Orders"
  columns={columns}
  data={orders}
  filterable
  selectable
  selectionActions={(ids, clear) => (
    <GlassButtonGroupItem onClick={() => archive(ids).then(clear)}>Archive</GlassButtonGroupItem>
  )}
  pageSize={10}
/>
```

Sen fazlasını isteyene dek Table kadar sadedir; her şey tek bir prop'tur. Bir sütunun adına basmak ona göre sıralar, ikinci basış sırayı çevirir, üçüncüsü bırakır; Shift ile sütun, satırların zaten sıralandığı sütunlara eklenir. Sayılar ve tarihler büyüklüğe, yazılar `locale` alfabesine göre dizilir; boş olan her iki yönde de sonda durur. Yer değiştiren satırlar oraya 250 ms'de kayar.

İlk seçilen satırla birlikte, satır sayısının durduğu yere camdan bir çubuk gelir; bu yüzden onun için hiçbir şey kıpırdamaz. Uzun bir tablonun sonu görünmezken pencerenin altında, satırların üstünde süzülür. Başlıktaki onay kutusu görünen satırları seçer. Seçilen, başka sayfalarda ve süzgeç altında da seçili kalır.

## Örnekler

### Açılan satırlar, çekilen sütunlar

```tsx
'use client'

import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Trip = { id: string; trip: string; guide: string; days: number; price: number; about: string; meet: string }

const trips: Trip[] = [
  { id: 'kazbek', trip: 'Kazbek on foot', guide: 'Nino Beridze', days: 3, price: 340, about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.', meet: '07:30, Didube station' },
  { id: 'kakheti', trip: 'Wine in Kakheti', guide: 'Sandro Kiknadze', days: 2, price: 190, about: 'Three family cellars, a lunch at one of them, and a night in Sighnaghi over the Alazani valley.', meet: '09:00, Isani metro' },
  { id: 'svaneti', trip: 'Svaneti towers', guide: 'Mariam Pirveli', days: 5, price: 620, about: 'Mestia, the Chalaadi glacier and the towers of Ushguli, by minibus and on foot.', meet: '06:45, Tbilisi central station' },
  { id: 'coast', trip: 'Black Sea coast', guide: 'Levan Abashidze', days: 4, price: 410, about: 'Batumi, the botanical garden and the beaches to the south of it, with a day to do nothing.', meet: '08:00, Tbilisi central station' },
  { id: 'vardzia', trip: 'Caves of Vardzia', guide: 'Nino Beridze', days: 1, price: 85, about: 'The cave city and the fortress of Rabati, there and back in a long day.', meet: '07:00, Rustaveli 12' },
]

const columns: GlassDataTableColumn<Trip>[] = [
  { accessor: 'trip', header: 'Trip', sortable: true, cell: ({ trip }) => <span className="font-medium">{trip}</span> },
  { accessor: 'guide', header: 'Guide', sortable: true },
  { accessor: 'days', header: 'Days', sortable: true, align: 'end' },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price}` },
]

// Every row has more to say (`detail`): its arrow opens it, and what is under it makes room. Pull the
// line at the end of a column's name to make the column wider (`resizable`); from the keyboard, reach
// the line with Tab and use the arrow keys. A double click gives it its first width back.
export default function Demo() {
  return (
    <div className="flex min-h-[25rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Trips"
        columns={columns}
        data={trips}
        resizable
        detail={({ about, meet }) => (
          <div className="flex max-w-md flex-col gap-1 ps-7 text-current/70">
            <p className="text-pretty">{about}</p>
            <p>Meet at {meet}</p>
          </div>
        )}
      />
    </div>
  )
}
```

`detail`, bir satırın açıldığında gösterdiği şeydir. `resizable` ile sütun adının sonundaki çizgi onu genişletir ya da daraltır; ilk dokunuştan sonra her sütun genişliğini korur, son sütun yer açar. Çift tıklama bir sütuna ilk genişliğini geri verir.

### Sunucundan gelen satırlar

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassDataTable, type GlassDataTableColumn, type GlassDataTableSort } from '@/components/liquid-glass/glass-data-table'

type Station = { id: string; station: string; country: string; height: number; high: number }

const places = [
  ['Mestia', 'Georgia', 1500], ['Gudauri', 'Georgia', 2196], ['Zermatt', 'Switzerland', 1608], ['Cusco', 'Peru', 3399], ['Leh', 'India', 3500], ['Bergen', 'Norway', 12],
  ['Oaxaca', 'Mexico', 1555], ['Nairobi', 'Kenya', 1795], ['Kyoto', 'Japan', 50], ['Lisbon', 'Portugal', 45], ['Batumi', 'Georgia', 10], ['Reykjavík', 'Iceland', 25],
  ['Quito', 'Ecuador', 2850], ['Zakopane', 'Poland', 838], ['Lagos', 'Nigeria', 41], ['Tromsø', 'Norway', 10],
] as const
const stations: Station[] = places.map(([station, country, height], i) => ({ id: station, station, country, height, high: 31 - Math.round(height / 180) - (i % 4) * 2 }))

type Ask = { sort: GlassDataTableSort[]; filter: string; page: number }
const SIZE = 5

/** What a server does: it looks, sorts and cuts, and takes a while. */
const ask = ({ sort: [by], filter, page }: Ask) =>
  new Promise<{ rows: Station[]; total: number }>((answer) => {
    const found = stations.filter(({ station, country }) => `${station} ${country}`.toLowerCase().includes(filter.trim().toLowerCase()))
    if (by) found.sort((a, b) => (a[by.id as keyof Station] < b[by.id as keyof Station] ? -1 : 1) * (by.desc ? -1 : 1))
    setTimeout(() => answer({ rows: found.slice((page - 1) * SIZE, page * SIZE), total: found.length }), 900)
  })

const columns: GlassDataTableColumn<Station>[] = [
  { accessor: 'station', header: 'Station', sortable: true, cell: ({ station }) => <span className="font-medium">{station}</span> },
  { accessor: 'country', header: 'Country', sortable: true },
  { accessor: 'height', header: 'Height', sortable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'high', header: 'High', sortable: true, align: 'end', cell: ({ high }) => `${high} °C` },
]

// With `manual` the table asks and your server answers: here after nearly a second. Skeletons stand in
// for the first rows; later the rows that are there step back until the new ones have come. On a
// phone every row is a card (`stack`), and the line over them sorts.
export default function Demo() {
  const [query, setQuery] = useState<Ask>({ sort: [], filter: '', page: 1 })
  const [answer, setAnswer] = useState<{ to: Ask; rows: Station[]; total: number } | null>(null)
  useEffect(() => {
    let late = false
    ask(query).then((result) => late || setAnswer({ to: query, ...result }))
    return () => {
      late = true
    }
  }, [query])
  return (
    <div className="flex min-h-[23rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Weather stations"
        columns={columns}
        data={answer?.rows ?? []}
        total={answer?.total}
        loading={answer?.to !== query}
        manual
        filterable
        stack
        pageSize={SIZE}
        sort={query.sort}
        onSortChange={(sort) => setQuery((before) => ({ ...before, sort }))}
        filter={query.filter}
        onFilterChange={(filter) => setQuery((before) => ({ ...before, filter }))}
        page={query.page}
        onPageChange={(page) => setQuery((before) => ({ ...before, page }))}
      />
    </div>
  )
}
```

`manual` ile burada hiçbir şey sıralanmaz, süzülmez ya da kesilmez. Sunucuna `onSortChange`, `onFilterChange` ve `onPageChange` içinden sor; tabloya bir sayfalık satır, `total` ve `loading` ver. Yeni bir sıra ya da yeni bir süzgeç kendiliğinden 1. sayfayı ister.

### Yüz satır

```tsx
'use client'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Bean = { id: string; lot: string; farm: string; country: string; height: number; picked: string; bags: number; score: number; price: number }

const farms = ['La Palma', 'Gedeb', 'Finca Luna', 'Kiambu Hill', 'Santa Rosa', 'Aricha', 'Monte Verde']
const countries = ['Colombia', 'Ethiopia', 'Guatemala', 'Kenya', 'Peru', 'Rwanda']
const months = ['Jan', 'Feb', 'Mar', 'Oct', 'Nov', 'Dec']
const beans: Bean[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i),
  lot: `Lot ${200 + ((i * 37) % 100)}`,
  farm: farms[(i * 3) % farms.length],
  country: countries[(i * 5) % countries.length],
  height: 1100 + ((i * 71) % 1000),
  picked: months[(i * 7) % months.length],
  bags: 4 + ((i * 13) % 60),
  score: 80 + ((i * 11) % 100) / 10,
  price: 4 + ((i * 17) % 90) / 10,
}))

const columns: GlassDataTableColumn<Bean>[] = [
  { accessor: 'lot', header: 'Lot', sortable: true, cell: ({ lot }) => <span className="font-medium">{lot}</span> },
  { accessor: 'farm', header: 'Farm', sortable: true, hideable: true },
  { accessor: 'country', header: 'Country', sortable: true, hideable: true },
  { accessor: 'height', header: 'Height', sortable: true, hideable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'picked', header: 'Picked', sortable: (a, b) => months.indexOf(a.picked) - months.indexOf(b.picked), hideable: true },
  { accessor: 'bags', header: 'Bags', sortable: true, hideable: true, align: 'end' },
  { accessor: 'score', header: 'Score', sortable: true, hideable: true, align: 'end', cell: ({ score }) => score.toFixed(1) },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price.toFixed(2)}` },
]

// A hundred rows in a box of its own height (`max-h-*`): the header and the first column stay while the
// rest goes by under them. The months sort by the harvest, not by the alphabet: `sortable` takes an
// order of your own.
export default function Demo() {
  return (
    <GlassDataTable
      aria-label="Coffee lots"
      columns={columns}
      data={beans}
      stickyHeader
      stickyColumn
      density="compact"
      filterable
      selectable
      selectionActions={(_, clear) => <GlassButtonGroupItem onClick={clear}>Order samples</GlassButtonGroupItem>}
      className="max-h-[28rem] max-w-2xl"
    />
  )
}
```

Burada bütünün bir yüksekliği var; satırlar içinde, başlığın altından ve ilk sütunun yanından kayar. Hiçbir satırda cam yoktur: onay kutuları Checkbox'ın düz kopyalarıdır ve sıra değişince yalnızca görünen satırlar hareket eder. Binlerce satır için bir `pageSize` ver: bir sayfanın her satırı belgededir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `columns` | `GlassDataTableColumn<Row>[]` | — | Sırayla sütunlar (aşağıda). Diziyi çizimler arasında aynı tut: bileşenin dışında ya da `useMemo` içinde. |
| `data` | `Row[]` | — | Satırlar. |
| `rowId` | `(row, index) => string` | `row.id` | Bir satırı diğerlerinden kalıcı olarak ayıran şey. `id` yoksa `data` içindeki yeri. |
| `sort / defaultSort / onSortChange` | `{ id: string; desc: boolean }[]` | — | Satırların neye göre sıralandığı; en önemlisi başta. |
| `filterable` | `boolean` | `false` | Tablonun üstünde bir alan: yalnızca, görünen bir sütunda her sözcüğü geçen satırlar kalır. `cell`in çizdiğine değil, değerlere bakar. |
| `filter / defaultFilter / onFilterChange` | `string` | — | İçinde yazan. |
| `selectable` | `boolean` | `false` | Her satırın başında ve başlıkta bir onay kutusu. Shift, son basılandan buraya kadar her satırı alır. |
| `selected / defaultSelected / onSelectedChange` | `string[]` | — | Seçili satırların id'leri. |
| `selectionActions` | `(ids, clear) => ReactNode` | — | Onlarla ne yapılabileceği: çubuktaki `GlassButtonGroupItem`ler. Telefonda onlara `reveal` ile bir ikon ver. |
| `pageSize` | `number` | — | Bir sayfadaki satır sayısı. Yoksa hepsi tek sayfadadır. |
| `page / defaultPage / onPageChange` | `number` | `1` | Görünen sayfa. Yeni bir sıra ya da süzgeç 1'e döner. |
| `hiddenColumns / defaultHiddenColumns / onHiddenColumnsChange` | `string[]` | — | Gizli sütunların id'leri. |
| `detail` | `(row) => ReactNode` | — | Bir satırın altında açılan şey. Her satıra bir düğme verir. |
| `resizable` | `boolean` | `false` | Sütunlar kenarlarından genişletilip daraltılabilir. |
| `onColumnResize` | `(id, width) => void` | — | Biri değişince, px olarak yeni genişliğiyle çağrılır. |
| `loading` | `boolean` | `false` | Satırlar yolda: henüz yoksa iskeletler durur, varsa geri çekilirler. |
| `empty` | `ReactNode` | — | Hiç satır yokken görünür: `size="sm"` bir `GlassEmptyState`. |
| `manual` | `boolean` | `false` | Satırlar sunucundan sıralanmış, süzülmüş ve tek sayfaya kesilmiş gelir. |
| `total` | `number` | — | `manual` ile: bütün sayfalardaki satır sayısı. |
| `toolbar` | `ReactNode` | — | Süzgeç ile sütun menüsü arasında kendi kontrollerin. Süzgece 160 px'ten az yer bırakırlarsa o kendi satırına geçer. |
| `labels` | `Partial<GlassDataTableLabels>` | — | Tablonun kendi sözleri, senin dilinde: `filter`, `clearFilter`, `columns`, `selectAll`, `select`, `selected`, `clearSelection`, `detail`, `resize`, `loading`, `empty`, `noMatch`, `summary`, `pages`, `page`, `pageOf`, `previous`, `next`. |
| `locale` | `string` | — | Yazıları alfabesine göre sıralayan dil. Varsayılan olarak sayfanınki. |
| `className` | `string` | — | Bütünün üzerinde: genişliği ve satırların içinde kaydığı yüksekliği (`max-h-120`). |
| `…` | `GlassTable` | — | `density`, `stickyHeader`, `stickyColumn`, `stack` (başlık o zaman sıralayan bir satır olarak kalır), `variant` ve `<table>`'ın `aria-label` gibi yerel prop'ları. |
| `column accessor` | `keyof Row \| (row) => unknown` | — | Hücrelerinin tuttuğu değer. Sıralama ve süzgeç buna bakar. |
| `column header` | `string` | — | Adı: sütunun üstünde, menüde ve kartta değerin yanında. |
| `column cell` | `(row) => ReactNode` | — | Bir hücrenin onu nasıl gösterdiği. Varsayılan olarak değer, yazı olarak; `Date` ise UTC'deki günüyle. |
| `column sortable` | `boolean \| (a, b) => number` | `false` | Satırlar ona göre sıralanabilir: değere göre ya da senin verdiğin sırayla. |
| `column align` | `'start' \| 'center' \| 'end'` | `'start'` | `end` rakamlar içindir: basamaklar alt alta gelir. |
| `column width` | `number` | — | Başta kaç px geniş olduğu. |
| `column hideable` | `boolean` | `false` | Sütun menüsünden gizlenebilir; tek bir sütun bile gizlenebiliyorsa menü oradadır. |
| `column id` | `string` | — | `sort` ve `hiddenColumns` içindeki adı. Varsayılan olarak accessor'ın adı ya da başlık. |

## Erişilebilirlik

- Gerçek bir tablodur. Sütun adı bir düğmedir; `aria-sort` satırların hangisine göre sıralı olduğunu söyler. Shift ile Enter ve Space de sütun ekler.
- Her onay kutusu ve satır açan her düğme, ilk hücrenin söylediğiyle satırının adını taşır.
- Ekran okuyucu kaç satırın seçildiğini ve süzgecin kaçını bıraktığını duyar. Çubuk giderken içindeki odak başlıktaki onay kutusuna geçer.
- Sütun kenarı bir ayırıcıdır: ok tuşları 10 px, Shift ile 50 px kaydırır; Escape çekilmekte olanı geri koyar.
- Hareketi azalt açıksa satırlar hemen yer değiştirir ve çubuk yalnızca solar; WebGL2 yoksa cam parçalar düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/data-table
