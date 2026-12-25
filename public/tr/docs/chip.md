# GlassChip

> Bir şeyi işaretleyen ya da bir listeyi daraltan, kapsül içinde kısa bir sözcük. Filtreleyen birine bas: bir onay işareti çizilirken maviyle dolar; birini kaldır, ardındakiler yerine kayar.

```tsx
'use client'

import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const stays = [
  { name: 'Harbour House', has: ['By the water', 'Breakfast', 'Parking'] },
  { name: 'Pine Lodge', has: ['Dogs welcome', 'Parking', 'Fireplace'] },
  { name: 'The Old Mill', has: ['By the water', 'Dogs welcome', 'Breakfast', 'Fireplace'] },
  { name: 'Studio Nine', has: ['Breakfast', 'Late check-in'] },
  { name: 'Cliff Cabin', has: ['By the water', 'Dogs welcome', 'Late check-in', 'Parking'] },
]
const filters = ['By the water', 'Dogs welcome', 'Breakfast', 'Parking', 'Fireplace', 'Late check-in']

// Press a few: each fills with blue as its check draws in, and the stays below are the ones that
// have them all. The word steps aside for the check, so the chip keeps its width and the row never
// breaks anew. From the keyboard the row is one stop: Tab, then the arrow keys and Space.
export default function Demo() {
  const [chosen, setChosen] = useState(['By the water'])
  const found = stays.filter((stay) => chosen.every((filter) => stay.has.includes(filter)))
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <GlassChipGroup aria-label="Filter the stays" size="lg">
        {filters.map((filter) => (
          <GlassChip key={filter} pressed={chosen.includes(filter)} onPressedChange={(on) => setChosen((was) => (on ? [...was, filter] : was.filter((other) => other !== filter)))}>
            {filter}
          </GlassChip>
        ))}
      </GlassChipGroup>
      <div className="min-h-16 text-sm leading-5" aria-live="polite">
        <p className="font-medium text-neutral-900 dark:text-white">
          {found.length} of {stays.length} stays
        </p>
        <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">{found.map((stay) => stay.name).join(', ') || 'None has all of these.'}</p>
      </div>
    </div>
  )
}
```

**Şunun için**

- Listedeki bir şeyin durumu: Ödendi, Bekliyor, Taslak.
- Aynı anda birkaçı açık olabilen, yan yana duran filtreler.
- Seçilmiş ya da yazılmış olanlar; her birinin kaldırma yolu var.

**Şunun için değil**

- Basınca bir şey olması: Button kullan.
- Göze çarpması gereken bir haber: metni akan Badge'i kullan.
- Biri hep seçili olan birkaç görünümden biri: Tabs kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

## Kullanım

```tsx
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

<GlassChip tone="green" dot>Paid</GlassChip>

<GlassChipGroup aria-label="Filter the stays">
  <GlassChip defaultPressed>By the water</GlassChip>
  <GlassChip pressed={dogs} onPressedChange={setDogs}>Dogs welcome</GlassChip>
</GlassChipGroup>

<GlassChipGroup aria-label="Invited">
  {people.map((name) => (
    <GlassChip key={name} onRemove={() => take(name)}>{name}</GlassChip>
  ))}
</GlassChipGroup>
```

Bir chip ona verdiğin şeydir: `pressed`, `defaultPressed` ya da `onPressedChange` onu basılı kalan bir butona çevirir, `onRemove` ona kendisini kaldıran bir buton ekler; hiçbiri yoksa yalnızca işaretler. Onay işareti Checkbox'taki gibi 250 ms içinde çizilir: sözcüğün açtığı yerde ya da noktanın veya ikonun yerinde.

## Örnekler

### Kaldırılanlar

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const people = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Mateo Silva', 'Priya Nair', 'Omar Haddad']

// Take someone off the list: the chip shrinks away and the ones after it slide into its place,
// from the next line too. Press several fast, or use Delete from the keyboard. Reset puts them back.
export default function Demo() {
  const [invited, setInvited] = useState(people)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-neutral-900 dark:text-white">Invited, {invited.length}</p>
        <GlassButton size="sm" onClick={() => setInvited(people)} disabled={invited.length === people.length}>
          Reset
        </GlassButton>
      </div>
      <GlassChipGroup aria-label="Invited" className="min-h-[100px] content-start">
        {invited.map((name) => (
          <GlassChip key={name} icon={<GlassAvatar size="xs" name={name} aria-hidden />} onRemove={() => setInvited((was) => was.filter((other) => other !== name))}>
            {name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/button.json
```

Chip'i listenden hemen çıkar; gerisini grup yapar. Chip 150 ms içinde küçülerek gider, ardındakiler alt satırdan bile yerine kayar; onu kim kaldırırsa kaldırsın: kendi butonu, klavyede Delete ya da senin "Hepsini temizle" butonun. GlassChipGroup dışında doğrudan yok olur.

### Yalnızca işaretleyen chip'ler

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassChip } from '@/components/liquid-glass/glass-chip'

const orders = [
  { id: '#2041', chip: <GlassChip tone="green" dot>Paid</GlassChip> },
  { id: '#2042', chip: <GlassChip tone="orange" icon={<HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />}>Waiting</GlassChip> },
  { id: '#2043', chip: <GlassChip tone="red" dot>Refused</GlassChip> },
  { id: '#2044', chip: <GlassChip tone="blue" dot>Sent</GlassChip> },
  { id: '#2045', chip: <GlassChip icon={<HugeiconsIcon icon={Tag01Icon} strokeWidth={2} />}>Draft</GlassChip> },
]

// Chips that only mark: a tone, with a dot or an icon so the colour is not all that tells them
// apart. Under them, the three sizes.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        {orders.map(({ id, chip }) => (
          <li key={id} className="flex items-center justify-between text-sm text-neutral-900 tabular-nums dark:text-white">
            Order {id}
            {chip}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassChip key={size} size={size} tone="blue">
            {{ sm: '24 px', md: '28 px', lg: '32 px' }[size]}
          </GlassChip>
        ))}
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

Tonlar, Apple'ın sistem renklerinden sakin bir zemin ve okunacak kadar koyu yazıdır. Tona bir nokta ya da ikon da ver ya da bunu söyleyen bir sözcük seç: rengi tek başına herkes göremez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | İşaretleyen bir chip'in rengi. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 24, 28 ya da 32 px yükseklik. Grupta, kendi boyutu yoksa grubunki. |
| `dot` | `boolean` | `false` | Sözcükten önce tonun renginde bir nokta. |
| `icon` | `ReactNode` | — | Sözcükten önce bir ikon ya da bir Avatar (`xs`; `lg` chip'te `sm`). |
| `pressed / defaultPressed` | `boolean` | — | Filtreleyen bir chip'in açık olup olmadığı: sen yönetirsin ya da yalnızca başlangıcını verirsin. |
| `onPressedChange` | `(pressed: boolean) => void` | — | Basılınca yeni durumla çalışır. |
| `onRemove` | `() => void` | — | Ona kendisini kaldıran bir buton ekler; o butona, Delete'e ya da Backspace'e basılınca çalışır. |
| `removeLabel` | `string` | `'Remove'` | Ekran okuyucunun o buton için, chip'in kendi sözcüklerinden önce söylediği. Sayfanın dilinde yaz. |
| `tabStop` | `boolean` | `true` | Tab'ın kaldırma butonuna ulaşıp ulaşmadığı. Chip'leri için kendi tuşları olan bir alanda `false`. |
| `disabled` | `boolean` | `false` | Basılamaz ve kaldırılamaz. |
| `className` | `string` | — | Kendi köşelerin ya da rengin (`rounded-lg`, `bg-*`). Açık olan bir chip hep mavidir. |
| `GlassChipGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | İçindeki chip'lerin boyutu. Aralarındaki boşluğu `className`'indeki `gap-*` belirler, varsayılan 8 px. |

## Erişilebilirlik

- Filtreleyen bir chip, `aria-pressed` taşıyan yerel bir butondur: Space ve Enter çevirir. Kaldıran buton neyi kaldırdığını söyler: "Remove Lisbon". 16 px görünür, 24 px basılır.
- Grup tek bir Tab durağıdır; chip'lerine basılabiliyorsa ekran okuyucu için bir araç çubuğudur: ok tuşları, Home ve End içinde gezdirir. Ona bir `aria-label` ver.
- Odaktaki chip kaldırılınca odak onun yerine gelene geçer.
- Hareketi azalt açıksa chip'ler oldukları yerde değişir, gelir ve gider.

Source: https://liquidglasskit.vercel.app/tr/docs/chip
