# GlassSortableList

> Elle sıraya konan satırlar. Birini tutamacından al: diğerleri yer açarken o, camdan bir levha olarak yükselir; bırak, yerine oturur.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, Coffee01Icon, FerryBoatIcon, Restaurant01Icon, Sun03Icon, Train01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const day = [
  { value: 'cafe', label: 'Café on the square', icon: <HugeiconsIcon icon={Coffee01Icon} />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <HugeiconsIcon icon={Train01Icon} />, trailing: '25 min' },
  { value: 'tiles', label: 'Tile museum', icon: <HugeiconsIcon icon={Building03Icon} />, trailing: '1 h' },
  { value: 'market', label: 'Fish market', icon: <HugeiconsIcon icon={Restaurant01Icon} />, trailing: '45 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <HugeiconsIcon icon={FerryBoatIcon} />, trailing: '20 min' },
  { value: 'sunset', label: 'Sunset at the pier', icon: <HugeiconsIcon icon={Sun03Icon} />, trailing: '1 h' },
]

// Take a stop by its grip: it rises as a pane of glass, the others make room, and it settles where you
// let it go. On a phone, rest a finger on the grip first. From the keyboard: Tab to a grip, Space, the
// arrow keys, Space again; Escape puts it back.
export default function Demo() {
  const [stops, setStops] = useState(day)
  return <GlassSortableList aria-label="Stops of the day" items={stops} onItemsChange={setStops} className="max-w-80" />
}
```

**Şunun için**

- Sırası ziyaretçiye kalmış şeyler: bir günün durakları, önce ne yapılacağı, bir albümün fotoğrafları.
- Bir listeden diğerine geçen şeyler: hazırlanacaklar, çantadakiler.

**Şunun için değil**

- Tarih ya da fiyat gibi veriden gelen bir sıra: Data Table kullan.
- Aşamalardan geçen işler: bu listelerden yapılmış Kanban'ı kullan.
- İç içe şeyler: Tree View kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sortable-list.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Kullanım

```tsx
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const [stops, setStops] = useState([
  { value: 'cafe', label: 'Café on the square', icon: <CoffeeIcon />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <TramIcon />, trailing: '25 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <FerryIcon />, trailing: '20 min' },
])

<GlassSortableList
  aria-label="Stops of the day"
  items={stops}
  onItemsChange={(next, move) => {
    setStops(next)
    save(move.value, move.to.index)
  }}
  className="max-w-80"
/>
```

`onItemsChange` satır bırakıldığında bir kez çalışır; satırları yeni sırasıyla ve bunu yapan tek hareketi verir. Fare bir satırı tutamacından hemen kaldırır; parmak önce saniyenin beşte biri kadar üstünde durur, böylece listenin üstünden geçen bir kaydırma yine kaydırır. Kenara yaklaşınca liste kayar; sayfa da listenin tamamı görünene kadar. Sırayı başka yerden değiştirirsen satırlar yeni yerlerine yine kayarak gider. `defaultItems` ile sırayı liste kendisi tutar.

## Örnekler

### Her yerinden tutulan bir ızgara

```tsx
'use client'

import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const album = [
  { value: 'pier', label: 'Pier at dusk', sky: 'bg-orange-300', shape: 'inset-x-0 bottom-0 h-2/5 bg-indigo-900', mark: 'top-[34%] left-1/2 size-8 -translate-x-1/2 rounded-full bg-rose-500' },
  { value: 'tram', label: 'Tram', sky: 'bg-sky-200', shape: 'inset-x-0 bottom-0 h-1/4 bg-neutral-500', mark: 'bottom-[16%] left-1/2 h-10 w-14 -translate-x-1/2 rounded-[8px] bg-yellow-400' },
  { value: 'tiles', label: 'Blue tiles', sky: 'bg-blue-100', shape: 'inset-y-0 left-1/2 w-1/2 bg-blue-600', mark: 'inset-0 m-auto size-9 rotate-45 rounded-[4px] bg-blue-400' },
  { value: 'hill', label: 'Up the hill', sky: 'bg-cyan-200', shape: '-bottom-1/3 -left-1/4 size-32 rounded-full bg-emerald-600', mark: 'top-3 right-3 size-6 rounded-full bg-yellow-300' },
  { value: 'lemon', label: 'Lemons', sky: 'bg-lime-200', shape: 'top-4 left-4 h-9 w-12 rounded-[50%] bg-yellow-400', mark: 'right-4 bottom-4 h-9 w-12 rounded-[50%] bg-yellow-500' },
  { value: 'night', label: 'Last night', sky: 'bg-indigo-950', shape: 'inset-x-0 bottom-0 h-1/3 bg-indigo-800', mark: 'top-4 left-5 size-7 rounded-full bg-amber-100' },
]

// Without a handle the whole picture can be taken: drag one, and the others go round it, from line to
// line. On a phone, rest a finger on it first; a finger that moves at once scrolls. With the keyboard
// each picture is a stop of its own, and all four arrow keys move it.
export default function Demo() {
  const [pictures, setPictures] = useState(album)
  return (
    <GlassSortableList
      aria-label="Album"
      layout="grid"
      items={pictures}
      onItemsChange={setPictures}
      className="max-w-96"
      listClassName="grid-cols-3"
      renderItem={({ label, sky, shape, mark }) => (
        <figure className="p-1.5">
          <div aria-hidden className={`relative aspect-square overflow-hidden rounded-[8px] ${sky}`}>
            <span className={`absolute ${shape}`} />
            <span className={`absolute ${mark}`} />
          </div>
          <figcaption className="truncate px-1 pt-1.5 text-center text-xs leading-4 font-medium">{label}</figcaption>
        </figure>
      )}
    />
  )
}
```

`layout="grid"` satırdan satıra, `layout="horizontal"` yan yana dizilir; sen istemedikçe ikisinde de tutamaç yoktur ve satır, içindeki alanlar ve butonlar dışında her yerinden tutulur. Farenin önce 4 px gitmesi gerekir, böylece tıklama tıklama olarak kalır. `renderItem` satırın içindekini çizer; `itemClassName` satıra kendi köşelerini ve zeminini verir, satır kaldırılınca bunlar cama yer açar.

### Bir listeden diğerine

```tsx
'use client'

import { useState } from 'react'

import { GlassSortableGroup, GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const start = {
  left: [
    { value: 'passports', label: 'Passports' },
    { value: 'charger', label: 'Phone charger' },
    { value: 'coat', label: 'Rain coat' },
    { value: 'book', label: 'A long book' },
  ],
  packed: [
    { value: 'socks', label: 'Six pairs of socks' },
    { value: 'soap', label: 'Soap' },
  ],
}

// Take something from one list to the other: the panel it comes into grows for it and the one it leaves
// closes behind it. From the keyboard, once a row is lifted, ← and → take it across (↑ and ↓ where the
// lists stand one over the other).
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <div className="grid min-h-80 w-full max-w-lg content-start gap-6 sm:grid-cols-2 sm:gap-4">
      <GlassSortableGroup lists={lists} onListsChange={setLists}>
        {(['left', 'packed'] as const).map((name) => (
          <section key={name} className="flex flex-col gap-2">
            <h3 id={name} className="px-5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400">
              {name === 'left' ? 'To pack' : 'In the bag'}
            </h3>
            <GlassSortableList name={name} aria-labelledby={name} empty={name === 'left' ? 'All packed' : 'Nothing yet'} />
          </section>
        ))}
      </GlassSortableGroup>
    </div>
  )
}
```

GlassSortableGroup birkaç listenin satırlarını adlarıyla tutar; içindeki her liste kendininkileri `name` ile alır. Grup hiçbir şey çizmez: listeleri istediğin yere koy. Satır, işaretçinin üstünde olduğu ya da en yakın olduğu listeye gider. `onOverChange`, daha bırakılmadan nereye gideceğini söyler; onunla birlikte değişen bir sayı için.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `items` | `{ value; label; description?; icon?; trailing?; disabled? }[]` | — | Satırlar, sırasıyla (kontrollü). `renderItem` için kendi alanlarını ekleyebilirsin. |
| `defaultItems` | `item[]` | — | Sırayı liste kendisi tutarken baştaki satırlar. |
| `onItemsChange` | `(items, { value, from, to }) => void` | — | Bir satır yeni bir yerde bırakıldığında çağrılır. `from` ve `to`, taşınan satır sayılmadan `{ list, index }` olur. `items` olduğu gibi kalırsa satır geri süzülür. |
| `layout` | `'vertical' \| 'horizontal' \| 'grid'` | `'vertical'` | Satırların nasıl dizildiği. |
| `handle` | `'start' \| 'end' \| 'own' \| false` | `'end', or false` | Tutamacın yeri: dikey listede `end`, diğerlerinde `false`, o zaman satırın tamamı tutulur. `own`: çizdiğin şeyin içinde bir GlassSortableHandle durur. |
| `renderItem` | `(item, index) => ReactNode` | — | Satırın içinde ne olduğu; ikonunun, adının ve sonundakinin yerine. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px satırlar; ikinci satırla 44, 52 ya da 60. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | Camdan bir panelin üzerinde ya da altında hiçbir şey olmadan, kendi kartın veya panelin için. |
| `empty` | `ReactNode` | `'Nothing here'` | İçinde bir şey yokken görünür. Oraya yine de satır bırakılabilir. |
| `disabled` | `boolean` | `false` | Hiçbir şey kaldırılamaz ya da bırakılamaz; elde tutulan satır yerine döner. Tek bir satır, öğesinde `disabled` alır: o kaldırılamaz, diğerleri yanından geçer. |
| `handleLabel` | `string` | `'Move'` | Ekran okuyucunun tutamaç için, satırın adından önce söylediği. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | Ekran okuyucuya söylenenler: `help` bir cümle, diğerleri `{ label, position, total, list }` alan fonksiyonlar. Varsayılan İngilizce. |
| `tilt` | `number` | `0` | Kaldırılan satırın hızıyla ne kadar eğildiği, derece. |
| `className` | `string` | — | Panelin üzerinde: genişliği, köşeleri, yüksekliği (`max-h-80`: o zaman kayar). |
| `listClassName / itemClassName` | `string` | — | İçindeki listenin üzerinde (`gap-*`, `grid-cols-*`) ve her satırın üzerinde (`rounded-*`, `bg-*`, `border`). |
| `name` | `string` | — | Bir GlassSortableGroup içinde: grubun hangi listesi olduğu. O zaman `items`, `announce` ve `tilt` grubundur. |
| `…` | `ul props` | — | Diğer her yerel prop listeye gider: `aria-label`, `onScroll`… |
| `GlassSortableGroup lists / defaultLists` | `Record<string, item[]>` | — | Her listenin satırları, adıyla: senin kontrolünde ya da yalnızca başta. |
| `GlassSortableGroup onListsChange` | `(lists, { value, from, to }) => void` | — | Bir satır yeni bir yerde bırakıldığında, bütün listelerle çağrılır. |
| `GlassSortableGroup onOverChange` | `({ value, from, to } \| null) => void` | — | Satır eldeyken, şimdi nereye gideceğiyle çağrılır; bırakılınca `null` ile. |
| `GlassSortableGroup announce / tilt` | `as above` | — | İçindeki bütün listeler için. |
| `GlassSortableHandle` | `button props` | — | `handle="own"` ile kendin çizdiğin satır için tutamaç. İçine koyduğun, tutamacın simgesinin yerini alır. |

## Erişilebilirlik

- Her satırın bir butonu vardır: "Move" ve satırın adıyla adlandırılan tutamacı. Satırın tamamı işaretçiyle tutulduğunda buton klavye için yine oradadır, yalnızca halkası görünür.
- Space ya da Enter satırı kaldırır ve bırakır; ok tuşları, Home ve End taşır; Escape geri koyar. Bir grupta ok tuşları o yöndeki listeye geçer. Tab ile ayrılmak satırı bırakır.
- Kaldırma, yoldaki her yer ve bırakma okunur (`announce`).
- Herkes sürükleyemez ve dokunmatik ekranda ok tuşu yoktur: `items`'ı değiştirerek bir menüde "Yukarı taşı" ve "Aşağı taşı" da sun. Satırlar o zaman da kayar.
- Hareketi azalt açıksa kaldırılan satır büyümez, diğerleri hemen yer değiştirir. WebGL2 yoksa levha düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/sortable-list
