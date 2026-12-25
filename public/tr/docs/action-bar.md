# GlassActionBar

> Seçilenlerle neler yapılabileceği. Seçili bir şey oldukça pencerenin dibinde camdan bir hap durur: kaç tane oldukları, eylemler ve hepsini bırakan bir çarpı.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, FolderTransferIcon, Tag01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbarButton, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const LETTERS = [
  { id: 'keys', from: 'Nino Kapanadze', about: 'The keys are in the shop downstairs' },
  { id: 'boat', from: 'Mateus Rocha', about: 'Boat on Saturday, if the wind is kind' },
  { id: 'proof', from: 'Aiko Tanaka', about: 'Second proof of the poster' },
  { id: 'bill', from: 'Lena Fischer', about: 'Your part of the dinner' },
  { id: 'fort', from: 'Amara Okafor', about: 'The fort opens at eight, not nine' },
  { id: 'chair', from: 'Joaquín Vidal', about: 'Is the green chair still for sale?' },
  { id: 'choir', from: 'Ingrid Dahl', about: 'Choir moved to Thursday' },
  { id: 'plums', from: 'Tariq Aziz', about: 'Sour plums, three jars' },
]

// Tick another letter and the bar counts it. Let them go with the cross or Escape, then tick one again:
// the bar comes up from under the edge. It floats over the rows while there are more below, and
// scrolled to the end it stands under the last one. On a phone what has no room is behind the dots.
export default function Demo() {
  const [letters, setLetters] = useState(LETTERS)
  const [chosen, setChosen] = useState(['boat', 'proof'])
  const remove = () => {
    setLetters(letters.length === chosen.length ? LETTERS : letters.filter((letter) => !chosen.includes(letter.id)))
    setChosen([])
  }
  // A page, which goes by under the bar
  return (
    <>
      <div className={`h-96 w-full max-w-lg overflow-y-auto rounded-[20px] border border-black/10 bg-white pb-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white ${NO_BARS}`}>
        <ul aria-label="Letters">
          {letters.map(({ id, from, about }) => (
            <li key={id} className="border-b border-current/15 last:border-0">
              <label className="flex cursor-pointer items-center gap-4 px-5 py-3 transition-[background-color] duration-150 hover:bg-current/10 has-checked:bg-current/10">
                <CheckboxPlain checked={chosen.includes(id)} onChange={() => setChosen(chosen.includes(id) ? chosen.filter((one) => one !== id) : [...chosen, id])} />
                <span className="min-w-0">
                  <span className="block text-[15px] leading-5 font-medium text-neutral-900 dark:text-white">{from}</span>
                  <span className="block truncate text-sm text-neutral-600 dark:text-neutral-400">{about}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
        <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
          <GlassToolbarButton priority={1} label="Archive" icon={<HugeiconsIcon icon={ArchiveIcon} />} onSelect={remove} />
          <GlassToolbarMenu label="Move" icon={<HugeiconsIcon icon={FolderTransferIcon} />}>
            <GlassMenuItem onSelect={remove}>Travel</GlassMenuItem>
            <GlassMenuItem onSelect={remove}>Work</GlassMenuItem>
            <GlassMenuItem onSelect={remove}>Family</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarButton label="Add a label" icon={<HugeiconsIcon icon={Tag01Icon} />} onSelect={() => setChosen([])} />
          <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} destructive onSelect={remove} />
        </GlassActionBar>
      </div>
      <GlassScrollBar />
    </>
  )
}
```

**Şunun için**

- Birkaç şeyin seçilip birlikte taşındığı, gönderildiği ya da silindiği bir liste, ızgara ya da pano.
- Henüz kaydedilmemiş değişiklikler: kaç tane oldukları ve yanlarında Save.

**Şunun için değil**

- Bir tablo: Data Table'ın kendi çubuğu vardır.
- Hep orada olan araçlar: Toolbar kullan.
- Bir ekranın tek ana eylemi: Floating Action Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-bar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Checkbox ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/checkbox.json
```

> Geliş gidiş, sayı, Escape ve odak kitin kendisinindir. Eylemler Toolbar'ındır; onun tuşları, menüleri ve ipuçları UI SDK'dan gelir, bu yüzden Action Bar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

<main>
  <LetterList chosen={chosen} onChange={setChosen} />
  {/* Last in what scrolls, and always in the page: the count says when it is there. */}
  <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
    <GlassToolbarButton priority={1} label="Archive" icon={<ArchiveIcon />} onSelect={archive} />
    <GlassToolbarButton label="Delete" icon={<TrashIcon />} destructive onSelect={remove} />
  </GlassActionBar>
</main>
```

Sheet'in yayıyla kenarın altından çıkar ve 150 ms'de gider; yarı yolda geri çevrilirse bulunduğu yerden devam eder. Onu kayan şeyin, sayfanın ya da kendi kutusunun en sonuna yaz: listenin sonu görünmezken pencerenin dibinde yüzer, görününce son satırın altında durur. Orada değilken yer kaplamaz. Nereye yazılırsa yazılsın, altında ne olursa olsun pencerenin dibi için: `className="fixed inset-x-0"`.

## Örnekler

### Resimlerin üstünde, gruplarla

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FavouriteIcon, FolderAddIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { FOCUS, Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const PHOTOS = [
  { name: 'Harbour', sky: '#8ecdf0', land: '#1d5f8a' },
  { name: 'Dunes', sky: '#ffd9a0', land: '#d9803a' },
  { name: 'Vineyard', sky: '#cfe8b5', land: '#4d7a37' },
  { name: 'Evening', sky: '#f6a58a', land: '#5a3557' },
  { name: 'Lagoon', sky: '#b7ecdf', land: '#12846f' },
  { name: 'Snow', sky: '#dfe6ee', land: '#8b9db3' },
  { name: 'Quarry', sky: '#f3d3c2', land: '#a14a34' },
  { name: 'Night', sky: '#27324f', land: '#0f1626' },
  { name: 'Meadow', sky: '#c9efff', land: '#5fa84a' },
]

// Press a few pictures. The bar is glass, so they show through as they go by under it. Sharing is the
// last to fold (`priority`): on a phone the rest is behind the three dots, each with its word. Two of
// the actions are off while more than one picture is chosen.
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['Dunes'])
  const many = chosen.length > 1
  // A page, which goes by under the bar
  return (
    <>
      <div className={`h-96 w-full max-w-xl overflow-y-auto rounded-[20px] border border-black/10 bg-white p-3 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <div role="group" aria-label="Pictures" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {PHOTOS.map(({ name, sky, land }) => {
            const on = chosen.includes(name)
            // A picture that is pressed, and no button on it. Chosen, it has its edge inside: the ring outside is the keyboard's
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                aria-label={name}
                onClick={() => setChosen(on ? chosen.filter((one) => one !== name) : [...chosen, name])}
                className={`relative flex aspect-[4/3] cursor-pointer items-end overflow-hidden rounded-2xl ${FOCUS} after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:inset-ring-[#0088ff] after:transition-shadow after:duration-150 aria-pressed:after:inset-ring-3`}
                style={{ background: sky }}
              >
                <span className="block h-2/5 w-full rounded-t-[100%]" style={{ background: land }} />
                <span className={`absolute end-2 top-2 grid size-6 place-items-center rounded-full bg-[#0088ff] text-white transition-opacity duration-150 ease-out ${on ? '' : 'opacity-0'}`}>
                  <Glyph name="check" className="size-3.5" />
                </span>
              </button>
            )
          })}
        </div>
        <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
          <GlassToolbarButton priority={2} label="Share" icon={<HugeiconsIcon icon={Share08Icon} />} />
          <GlassToolbarMenu priority={1} label="Add to an album" icon={<HugeiconsIcon icon={FolderAddIcon} />}>
            <GlassMenuItem>Georgia in May</GlassMenuItem>
            <GlassMenuItem>Favourites</GlassMenuItem>
            <GlassMenuItem>New album…</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarGroup label="Picture">
            <GlassToolbarButton label="Use as the cover" icon={<HugeiconsIcon icon={FavouriteIcon} />} disabled={many} />
            <GlassToolbarButton label="Copy" icon={<HugeiconsIcon icon={Copy01Icon} />} disabled={many} />
            <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} destructive onSelect={() => setChosen([])} />
          </GlassToolbarGroup>
        </GlassActionBar>
      </div>
      <GlassScrollBar />
    </>
  )
}
```

Eylemler Toolbar'ın parçalarıdır: butonlar, menüler, gruplar. Yeri olmayanlar, en düşük `priority`'den başlayarak üç noktanın arkasına katlanır; sayı ve çarpı hep kalır.

### Kaydedilmemiş değişiklikler

```tsx
'use client'

import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

const SETTINGS = [
  { id: 'arrivals', name: 'Arrivals', about: 'When somebody lands or checks in' },
  { id: 'costs', name: 'Costs', about: 'When a payment is added or split' },
  { id: 'plans', name: 'Plans', about: 'When a day of the trip changes' },
  { id: 'digest', name: 'Weekly letter', about: 'Everything at once, on Sunday evening' },
]
const SAVED = { arrivals: true, costs: true, plans: false, digest: false } as Record<string, boolean>

// Turn something on or off: the bar counts what is not saved yet, in your words (`selectedLabel`), and
// it has no cross, because these are kept or put back, not let go. Turn it back and the bar goes.
export default function Demo() {
  const [saved, setSaved] = useState(SAVED)
  const [now, setNow] = useState<typeof SAVED>({ ...SAVED, plans: true })
  const changed = SETTINGS.filter(({ id }) => now[id] !== saved[id]).length
  return (
    <div className="flex min-h-96 w-full max-w-md flex-col">
      <GlassPanel>
        {SETTINGS.map(({ id, name, about }) => (
          <GlassField key={id} orientation="horizontal" name={id} className="border-b border-current/15 px-5 py-3 last:border-0">
            <GlassFieldLabel>{name}</GlassFieldLabel>
            <GlassFieldHint>{about}</GlassFieldHint>
            <Switch label="" checked={now[id]} onChange={(on) => setNow({ ...now, [id]: on })} />
          </GlassField>
        ))}
      </GlassPanel>
      <GlassActionBar count={changed} selectedLabel={(n) => (n === 1 ? '1 change' : `${n} changes`)} size="md">
        <GlassToolbarButton label="Put back" onSelect={() => setNow(saved)} />
        <GlassToolbarButton priority={1} label="Save" onSelect={() => setSaved(now)} />
      </GlassActionBar>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card, Field ve Switch.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/field.json https://liquidglasskit.vercel.app/r/switch.json
```

`selectedLabel` sayıyı senin sözcüklerinle yazar; rakamı bir sonrakine yuvarlanır. `onClear` verilmezse çarpı yoktur ve Escape bir şey yapmaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `count` | `number` | — | Kaç tanesinin seçili olduğu. |
| `children` | `ReactNode` | — | Yapılabilecekler: Toolbar'ın parçaları. Sayfasına bak. |
| `onClear` | `() => void` | — | Hepsini bırakır: verilirse çubuğun bir çarpısı olur ve Escape aynısını yapar. |
| `open` | `boolean` | — | Orada olup olmadığı. Varsayılan: `count` 0 olmadıkça. |
| `selectedLabel` | `(count: number) => string` | `'3 selected'` | Sayısı için söylediği. |
| `clearLabel` | `string` | `'Clear the selection'` | Ekran okuyucunun çarpı için söylediği ve ipucunda yazan söz. |
| `moreLabel` | `string` | `'More actions'` | Üç nokta için aynısı. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | 32, 40 ya da 48 px yükseklik. `lg` iken eylemler 40 px'tir: başparmağa yeter. |
| `disabled` | `boolean` | `false` | Hiçbir eylem kullanılamaz; örneğin biri sürerken. |
| `tone` | `'blue' \| 'neutral' \| 'green' \| 'orange' \| 'red'` | `'blue'` | İçindeki açık bir toggle'ın rengi. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: menüleri 250 ms'de açılır. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Yerinin üzerinde: kenardan başka bir uzaklık (`bottom-24`, bir sekme çubuğunun üstü) ya da `fixed inset-x-0`. |

## Erişilebilirlik

- Sayı değiştikçe duyurulur ve çubuğa ad verir; çubuk tek bir toolbar'dır: tek sekme durağı, eylemler arasında ok tuşları. Çubuk gelirken odak yerinde kalır.
- Escape seçimi bırakır; başka bir şeye aitse bırakmaz: açık bir menü, sayfanın üstündeki bir iletişim kutusu, içine yazılan bir alan. Bir iletişim kutusunun içinde ilk Escape seçimi bırakır, sonraki kutuyu kapatır.
- Odak içindeyken giderse odak geldiği yere, orası silindiyse çevresinde kalan ilk kontrole döner.
- Hareketi azalt açıksa durduğu yerde belirir; WebGL2 yoksa düz, buzlu bir haptır.

Source: https://liquidglasskit.vercel.app/tr/docs/action-bar
