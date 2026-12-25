# GlassKanban

> Sütunlarda kartlar: yapılacaklar, yolda olanlar, bitenler. Bir kartı al, sen taşıdıkça eğilen camdan bir levha olarak panodan ayrılsın; üstünde olduğu sütun ona yer açar.

```tsx
'use client'

import { useState } from 'react'

import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const columns = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const start = [
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people, two bikes', column: 'todo' },
  { value: 'tents', label: 'Borrow the big tent', description: 'Kofi has one', column: 'todo' },
  { value: 'route', label: 'Draw the route', description: 'Not more than 20 km a day', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', description: 'Priya does not eat fish', column: 'doing' },
  { value: 'cabin', label: 'Ask about the cabin', column: 'doing' },
  { value: 'days', label: 'Agree on the days', description: '12 to 16 June', column: 'done' },
]

// Take a card and carry it over: it comes off the board as glass, leans as it goes, and the column it
// is over makes room and counts it already. A third card under Doing turns that count orange. From the
// keyboard: Tab to a card, Space, the arrow keys, Space. The arrow in a header folds its column.
export default function Demo() {
  const [cards, setCards] = useState(start)
  return (
    // The board runs from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="w-full">
      <GlassKanban aria-label="Trip to the island" columns={columns} cards={cards} onCardsChange={setCards} className="h-[24rem]" listClassName="px-6 sm:px-8" />
    </div>
  )
}
```

**Şunun için**

- Aşamalardan geçen ve her aşamada ne kadar olduğunun önemli olduğu işler: görevler, siparişler, başvurular.
- Birkaç kişinin birlikte bakıp elle değiştirdiği bir plan.

**Şunun için değil**

- Sıraya konacak tek liste ya da aralarında bir şeyler geçen iki liste: Sortable List kullan.
- Her birinin birçok değeri olan, sıralanıp süzülecek pek çok şey: Data Table kullan.
- Tek bir işin adımları: Stepper kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kanban.json
```

## Kullanım

```tsx
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const [cards, setCards] = useState([
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', column: 'doing' },
])

<GlassKanban
  aria-label="Trip to the island"
  columns={[
    { value: 'todo', label: 'To do' },
    { value: 'doing', label: 'Doing', limit: 2 },
    { value: 'done', label: 'Done' },
  ]}
  cards={cards}
  onCardsChange={setCards}
  onMove={(card, to) => save(card, to.column, to.index)}
/>
```

Bir kart hangi sütunda olduğunu söyler; `cards` sırası, her sütundaki sıradır. `onCardsChange` bir taşımadan sonra kartları geri verir, `onMove` ise sunucun için yalnızca taşınanı. Yükseklik vermezsen pano 30rem'dir ve her sütun içinde kayar. Sütunlar 280 px'tir; sığmayan yana doğru kayar ve telefon kadar dar bir yerde pano sütun sütun ilerler, kenarında bir kart tutulurken de.

## Örnekler

### Kendi kartların

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const rooms = [
  { value: 'later', label: 'For tomorrow' },
  { value: 'new', label: 'New' },
  { value: 'kitchen', label: 'In the kitchen', limit: 3 },
  { value: 'ready', label: 'Ready' },
]
const start = [
  { value: '418', label: 'Order 418', column: 'new', what: 'Two margheritas, one salad', who: 'Yuki Tanaka', due: '12:40' },
  { value: '419', label: 'Order 419', column: 'new', what: 'Lasagne for six', who: 'Omar Haddad', due: '13:15', note: 'No nuts' },
  { value: '415', label: 'Order 415', column: 'kitchen', what: 'Four soups of the day', who: 'Ana Beridze', due: '12:25', late: true },
  { value: '416', label: 'Order 416', column: 'kitchen', what: 'One calzone', who: 'Kofi Mensah', due: '12:30' },
  { value: '412', label: 'Order 412', column: 'ready', what: 'Tiramisu, eight pieces', who: 'Mateo Silva', due: '12:10' },
  { value: '421', label: 'Order 421', column: 'later', what: 'Bread and olives', who: 'Priya Nair', due: '9:00' },
]

// Cards of your own (`renderCard`), a button in every header (`onAdd`) and columns that can be moved: take
// one by its header. “For tomorrow” is folded: hold a card over it and it opens, or press its arrow.
export default function Demo() {
  const [orders, setOrders] = useState<((typeof start)[number] & { note?: string; late?: boolean })[]>(start)
  const next = 1 + Math.max(...orders.map(({ value }) => Number(value)))
  return (
    <div data-bleed className="w-full">
      <GlassKanban
        aria-label="Orders at noon"
        defaultColumns={rooms}
        defaultCollapsed={['later']}
        cards={orders}
        onCardsChange={setOrders}
        onAdd={(column) => setOrders([...orders, { value: String(next), label: `Order ${next}`, column, what: 'Soup and bread', who: 'Leilani Kahale', due: '13:30' }])}
        addLabel="Add an order to"
        renderCard={({ label, what, who, due, note, late }) => (
          <div className="flex flex-col gap-2 p-3.5 text-sm leading-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{label}</span>
              <span className={`text-[13px] tabular-nums ${late ? 'font-medium text-red-700 dark:text-red-300' : 'text-neutral-600 dark:text-neutral-400'}`}>{due}</span>
            </div>
            <p>{what}</p>
            <div className="flex h-6 items-center gap-2 text-[13px]">
              <GlassAvatar size="xs" name={who} aria-hidden />
              <span className="min-w-0 truncate text-neutral-600 dark:text-neutral-400">{who}</span>
              {note && (
                <GlassChip size="sm" tone="orange" className="ms-auto">
                  {note}
                </GlassChip>
              )}
            </div>
          </div>
        )}
        className="h-[27rem]"
        listClassName="px-6 sm:px-8"
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`renderCard` kartın üstündekini çizer. `onAdd` ile her başlıkta yeni bir kart isteyen bir buton olur; `defaultColumns` (ya da `onColumnsChange`) ile bir sütun başlığından tutulup taşınabilir. Katlanmış bir sütun, adı ve sayısıyla bir şerittir; üstünde bir kartı bir an tutarsan açılır. `limit` kimseyi durdurmaz: sayı elindeki kartla birlikte değişir ve sınırı geçince turuncu olur.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `columns` | `{ value; label; limit? }[]` | — | Sütunlar, sırasıyla. `limit`, birinin kaç kart tutması gerektiğidir. |
| `defaultColumns / onColumnsChange` | `column[] / (columns) => void` | — | İkisi de sütunların taşınmasını sağlar: sıralarını pano tutar ya da sen tutarsın. |
| `cards` | `{ value; label; column; description?; icon?; trailing?; disabled? }[]` | — | Kartlar (kontrollü). `renderCard` için kendi alanlarını ekleyebilirsin. |
| `defaultCards` | `card[]` | — | Kartları pano kendisi tutarken baştakiler. |
| `onCardsChange` | `(cards) => void` | — | Bir taşımadan sonra kartlarla çağrılır. Olduğu gibi bırakırsan kart geri süzülür. |
| `onMove` | `(value, to, from) => void` | — | Taşınan tek kartla çağrılır; `to` ve `from`, o sayılmadan `{ column, index }` olur. |
| `renderCard` | `(card) => ReactNode` | — | Kartın üstünde ne olduğu; ikonunun, adının ve ikinci satırının yerine. Kenar boşluğunu kendi getirir (`p-3.5`). |
| `onAdd` | `(column) => void` | — | Her sütuna yeni kart için bir buton verir. |
| `collapsed / defaultCollapsed / onCollapsedChange` | `string[] / string[] / (collapsed) => void` | — | Katlanmış sütunlar: senin kontrolünde ya da yalnızca başta. |
| `empty` | `ReactNode` | `'No cards'` | Kartı olmayan bir sütunda görünür. |
| `disabled` | `boolean` | `false` | Hiçbir şey taşınamaz. |
| `handleLabel / addLabel / foldLabel / unfoldLabel` | `string` | `'Move' / 'Add a card to' / 'Fold' / 'Unfold'` | Ekran okuyucunun her buton için, kartın ya da sütunun adından önce söylediği. |
| `countLabel` | `(count, limit?) => string` | `'3 of 2 cards'` | Ekran okuyucunun bir sütunun sayısı için söylediği. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | Bir şey taşınırken ekran okuyucuya söylenenler, Sortable List'teki gibi. |
| `className` | `string` | — | Panonun üzerinde: yüksekliği (varsayılan `h-[30rem]`; bir sütunda `flex-1` ile kalan yer), genişliği. |
| `listClassName` | `string` | — | Sütun sırasının üzerinde: iki ucundaki, birlikte kayan boşluk (`px-6`), altında kaydırma çubuğuna kalan yer (`pb-*`, varsayılan 16 px) ve araları. |
| `…` | `ul props` | — | Diğer her yerel prop sütun sırasına gider: `aria-label`… |

## Erişilebilirlik

- Liste içinde listeler, her birinin adıyla; bir sütunun sayısı, sınırıyla birlikte cümle olarak okunur.
- Tab karttan karta gider. Space birini kaldırır, yukarı ve aşağı sütununda taşır, sol ve sağ yandakine götürür, Space bırakır, Escape geri koyar; her yer okunur. Taşınabilen bir sütunun başlığında da aynı buton vardır.
- Herkes sürükleyemez ve dokunmatik ekranda ok tuşu yoktur: kartın üstündeki bir menüde, `column`'unu değiştirerek sütunları da sun.
- Hareketi azalt açıksa kart büyümez ve eğilmez, diğerleri hemen yer açar. WebGL2 yoksa kaldırılan kart düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/kanban
