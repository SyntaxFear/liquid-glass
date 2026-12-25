# GlassEmptyState

> Burada henüz bir şey olmadığını ve ne yapılabileceğini söyler: hafifçe süzülen buzlu camdan bir diskte bir işaret, birkaç sözcük ve oraya ilk şeyi koyan bir buton.

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

// What a page shows before there is anything on it: what will stand here, and the button that puts the
// first one there. The disc of glass floats, three px in six seconds: enough to say the page is alive.
export default function Demo() {
  return (
    <GlassEmptyState
      title="No trips yet"
      actions={
        <>
          <GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>
          <GlassEmptyStateAction variant="quiet">Import a booking</GlassEmptyStateAction>
        </>
      }
    >
      The ones you plan stand here, the next one first, with their tickets and the people who come along.
    </GlassEmptyState>
  )
}
```

**Şunun için**

- İçinde henüz hiçbir şey olmayan bir sayfa, liste ya da tablo.
- Hiçbir şey bulamayan bir arama, yüklenmeyen bir liste, bağlantısı olmayan bir sayfa.
- Bitmiş bir liste, bu iyi bir haberse.

**Şunun için değil**

- Yolda olan bir şey: Skeleton ya da Spinner kullan.
- Var olan şeylerin yanındaki bir hata: Alert kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/empty-state.json
```

## Kullanım

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

<GlassEmptyState
  title="No trips yet"
  actions={
    <>
      <GlassEmptyStateAction onClick={plan}>Plan a trip</GlassEmptyStateAction>
      <GlassEmptyStateAction variant="quiet" asChild><a href="/import">Import a booking</a></GlassEmptyStateAction>
    </>
  }
>
  The ones you plan stand here, the next one first.
</GlassEmptyState>

// In a table, a card or an open list:
<GlassEmptyState size="sm" kind="search" title="Nothing matches" />
```

Yalnızca bir şey olmadığını değil, burada ne duracağını söyle ve onu başlatan tek bir buton ver. Sözcükler hep senindir: bileşen hiç getirmez. Disk altı saniyede üç px süzülür ve onu yalnızca tarayıcı hareket ettirir: cam bunun için yeniden çizilmez. Butonlar, bütünün boyutunda birer Button'dır; bu yüzden Button'ın üzerine kurulduğu `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar.

## Örnekler

### Beş neden

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassEmptyState, GlassEmptyStateAction, type GlassEmptyStateKind } from '@/components/liquid-glass/glass-empty-state'

const kinds = [
  { value: 'empty', label: 'Empty', title: 'No messages', text: 'When somebody writes to you, it is here.', action: 'Write one' },
  { value: 'search', label: 'Search', title: 'No stays in Omalo in January', text: 'The road is closed until May. Try another valley, or later dates.', action: 'Change the dates' },
  { value: 'error', label: 'Error', title: 'The list did not load', text: 'Something went wrong on our side. Your bookings are safe.', action: 'Try again' },
  { value: 'offline', label: 'Offline', title: 'You are offline', text: 'The tickets you have opened before are still in your bag.', action: 'Open the bag' },
  { value: 'done', label: 'Done', title: 'Everything is packed', text: 'Nothing is left on the list. The taxi comes at 6:40.', action: 'Show the list' },
] as const

// Five reasons to have nothing, each with its own mark and its own way of being said to a screen
// reader: a search that finds nothing is a status, an error interrupts.
export default function Demo() {
  const [kind, setKind] = useState<GlassEmptyStateKind>('search')
  const { title, text, action } = kinds.find(({ value }) => value === kind)!
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <GlassTabs size="sm" options={kinds.map(({ value, label }) => ({ value, label }))} value={kind} onValueChange={setKind} aria-label="Why there is nothing" />
      <GlassEmptyState key={kind} kind={kind} title={title} actions={<GlassEmptyStateAction variant="quiet">{action}</GlassEmptyStateAction>}>
        {text}
      </GlassEmptyState>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

### Bir listede

```tsx
'use client'

import { useState } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const people = ['Ana Beridze', 'Mateo Silva', 'Ngozi Adeyemi', 'Yuki Tanaka']

// In a list: `size="sm"` is plain, takes the colour of the text around it and is no wider than it has
// to be. Write something that nobody is called, then clear it from there.
export default function Demo() {
  const [text, setText] = useState('Omar')
  const found = people.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-neutral-900 dark:text-white">
      <GlassInput value={text} onValueChange={setText} placeholder="Find a guest" aria-label="Find a guest" className="w-full" />
      <GlassPanel className="flex h-49 flex-col px-4 text-sm">
        {found.length ? (
          <ul>
            {found.map((name) => (
              <li key={name} className="flex h-12 items-center border-b border-current/15 font-medium last:border-0">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <GlassEmptyState size="sm" kind="search" className="flex-1" title={`Nobody is called ${text}`} actions={<GlassEmptyStateAction variant="quiet" onClick={() => setText('')}>Show everybody</GlassEmptyStateAction>}>
            Only the guests of this trip are here.
          </GlassEmptyState>
        )}
      </GlassPanel>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card ve Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/input.json
```

`size="sm"` bir şeyin içinde durur: bir kart, bir tablo, açılmış bir liste. Kendi camı yoktur, çevresindeki yazının rengini alır ve butonları yumuşak haplardır; bu yüzden camın üstünde de durabilir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `kind` | `'empty' \| 'search' \| 'error' \| 'offline' \| 'done'` | `'empty'` | Neden bir şey olmadığı. İşareti ve ekran okuyucunun onu nasıl duyduğunu getirir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Bir kartın, tablonun ya da listenin içinde; sayfanın bir bölümünde; ya da bütün sayfada. Disk 40, 64 ya da 80 px'tir. |
| `title` | `ReactNode` | — | Neyin olmadığı, birkaç sözcükle. Bir başlıksa ona bir başlık elemanı (`<h2>`) ver. |
| `children` | `ReactNode` | — | Bir iki satır daha: neden ya da burada ne duracağı. |
| `actions` | `ReactNode` | — | Ne yapılabileceği: bir `GlassEmptyStateAction` ve yanında `quiet` bir tane. |
| `icon` | `ReactNode` | — | Diskte, türün işareti yerine kendi ikonun. |
| `art` | `ReactNode` | — | Diskin yerine kendi resmin. |
| `className` | `string` | — | Tamamının üzerinde: iç boşluğu (`py-*`), yüksekliği. |
| `GlassEmptyStateAction variant` | `'solid' \| 'quiet'` | `'solid'` | Mavi olan ana buton ya da başka bir yol. |
| `GlassEmptyStateAction asChild` | `boolean` | `false` | Butonu bir `<button>` yerine kendi bağlantına koyar. Diğer her prop butonundur. |

## Erişilebilirlik

- `search`, `offline` ve `done` birer `status`, `error` bir `alert`, `empty` ise sayfanın düz metnidir. Senin verdiğin `role` geçerli olur.
- İşaret yalnızca göz içindir: başlık onu sözcüklerle söyler.
- Hareketi azalt açıksa disk durur; WebGL2 yoksa düz, buzlu bir disktir.

Source: https://liquidglasskit.vercel.app/tr/docs/empty-state
