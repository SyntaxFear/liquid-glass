# GlassContextMenu

> İşaretçinin altındaki şeyin menüsü. Sağ tuşla bas ya da basılı tut: cam tam o noktadan büyüyerek Menu'nün kendi listesine dönüşür.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FolderInputIcon, PencilEdit01Icon, Share08Icon } from '@hugeicons/core-free-icons'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'

// Press the right button anywhere on the card (on a touch screen, press and hold): the glass grows out
// of that very point, down, or up where there is no room, and the card is washed while its menu is out.
// Press another point and it comes again from there. With the keyboard: Tab, then Shift+F10.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-full items-center justify-center">
      <GlassContextMenu>
        <GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Kazbegi, day 3" className="h-60 w-full max-w-md overflow-hidden rounded-[28px] bg-sky-200 dark:bg-sky-950">
          {/* A picture in flat shapes: the sky, two mountains, the hut on the hill. */}
          <svg aria-hidden viewBox="0 0 448 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
            <circle cx="350" cy="62" r="24" className="fill-amber-300 dark:fill-amber-100" />
            <path d="M-20 240 130 66l64 72 42-40 150 142z" className="fill-slate-500 dark:fill-slate-600" />
            <path d="m130 66 38 43-22 14-16-12-20 16-13-10z" className="fill-white dark:fill-slate-200" />
            <path d="M-20 196c100-34 200-36 300-2s150 20 190 8v60H-20z" className="fill-emerald-700 dark:fill-emerald-900" />
            <path d="M300 176h28v26h-28zm-5 0 19-17 19 17z" className="fill-orange-700 dark:fill-orange-400" />
          </svg>
          <p className="absolute bottom-4 left-5 bg-emerald-700 text-[15px] font-medium text-white dark:bg-emerald-900">Kazbegi, day 3</p>
        </GlassContextMenuTrigger>
        <GlassContextMenuContent>
          <GlassMenuItem>
            <HugeiconsIcon icon={PencilEdit01Icon} />
            Rename
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Copy01Icon} />
            Copy
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Georgia</GlassMenuItem>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>New album…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassContextMenuContent>
      </GlassContextMenu>
    </div>
  )
}
```

**Şunun için**

- Orada olduğunu bilenler için, bir şeyin yapabildiklerine ikinci bir yol: bir dosya, bir satır, bir kart, haritadaki bir nokta.
- Her satırda üç noktalı bir düğmenin kalabalık yaratacağı sık listeler.

**Şunun için değil**

- Bir eyleme giden tek yol olarak: orada olduğunu kimse görmez. Satıra bir Menu de ver.
- Tarayıcının kendi menüsünün daha iyi olduğu yerde: bağlantılar, kaydedilecek görseller, kopyalanacak metin.
- İşaretçi nerede olursa olsun uygulamanın yapabildiği her şey: Command ya da Menubar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/context-menu.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (sağ tuş, uzun basış, Shift+F10, yerleşim, tuşlar, odak, ARIA) UI SDK'nın Menu'sünden gelir; bu yüzden Context Menu `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'

<GlassContextMenu>
  <GlassContextMenuTrigger asChild>
    <button onClick={openFile}>Itinerary.pdf</button>
  </GlassContextMenuTrigger>
  <GlassContextMenuContent aria-label="Itinerary.pdf">
    <GlassMenuItem onSelect={openFile}>Open</GlassMenuItem>
    <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
  </GlassContextMenuContent>
</GlassContextMenu>
```

Bu, başka bir yerden çağrılan Menu'dür. Cam, basılan noktada hiçten başlar, aşağıya (altta yer yoksa yukarıya) fırlar ve Menu'yü butonundan çıkaran aynı yayla menüye dönüşür; kapanırken o noktaya geri küçülür. Menü açıkken başka bir noktaya basarsan bu kez oradan gelir. İçinde duranlar Menu'nün kendi parçalarıdır: öğeler, onay kutuları, seçenekler, gruplar, alt menüler ve kısayollar. Menü açıkken, ilgili olduğu şeyin üstünde hafif bir gölgelik durur.

## Örnekler

### Her satıra bir menü

```tsx
'use client'

import { useState } from 'react'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const days = [
  { id: 'mon', name: 'Fly to Tbilisi', note: 'Lands at 16:40', by: 'Plane' },
  { id: 'tue', name: 'Old town, sulphur baths', note: 'Booked for 18:00', by: 'On foot' },
  { id: 'wed', name: 'Up to Kazbegi', note: 'Three hours', by: 'Car' },
]

// Every row has its own menu: `asChild` puts the trigger on the row, and a press marks the day done.
// Mark a day done and the menu stays, as an option in it does; the row under it keeps its wash until the
// menu has gone. On the last row there is no room below, and the glass grows upwards.
export default function Demo() {
  const [done, setDone] = useState<string[]>(['tue'])
  const [by, setBy] = useState<Record<string, string>>(Object.fromEntries(days.map((day) => [day.id, day.by])))
  const mark = (id: string, on: boolean) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))
  return (
    <GlassPanel className="w-full max-w-md overflow-clip">
      <GlassItemGroup variant="bare" aria-label="Days">
        {days.map(({ id, name, note }) => (
          <GlassContextMenu key={id}>
            <GlassContextMenuTrigger asChild>
              <GlassItem title={name} description={`${note}, ${by[id].toLowerCase()}`} meta={done.includes(id) && <Glyph name="check" />} onClick={() => mark(id, !done.includes(id))} />
            </GlassContextMenuTrigger>
            <GlassContextMenuContent aria-label={name}>
              <GlassMenuCheckboxItem value="done" checked={done.includes(id)} onCheckedChange={(on) => mark(id, on)}>
                Done
              </GlassMenuCheckboxItem>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Getting there</GlassMenuLabel>
                <GlassMenuRadioGroup value={by[id]} onValueChange={(way) => setBy((last) => ({ ...last, [id]: way }))}>
                  <GlassMenuRadioItem value="Plane">Plane</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="Car">Car</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="On foot">On foot</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuItem>Move to another day</GlassMenuItem>
            </GlassContextMenuContent>
          </GlassContextMenu>
        ))}
      </GlassItemGroup>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Item.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

`asChild` ile tetikleyici kendi elemanındır, burada satırın kendisi; böylece klavye menüyü, satırın içinde odağı taşıyan düğmeden bulur. Her birine ayrı bir menü vermekte sakınca yok: kapalıyken sayfada ne camı ne listesi vardır. İçindeki bir seçenek menüyü açık tutar; bir eylem kapatır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassContextMenu tempo` | `'default' \| 'quick'` | `'default'` | `quick`: 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `GlassContextMenu …` | `UI SDK Menu` | — | `open`, `onOpenChange`, `onAction`, `loop`, `delay`, `modal`, `controller`… |
| `GlassContextMenuTrigger asChild` | `boolean` | `false` | Çevresindeki bir `div` yerine kendi elemanına koyar: bir satır, bir kart, bir bağlantı. |
| `GlassContextMenuTrigger disabled` | `boolean` | `false` | Orada tarayıcının kendi menüsü açılır. |
| `GlassContextMenuTrigger className` | `string` | — | Alanın üzerinde. Köşeleri, üstündeki gölgeliğin de köşeleridir. |
| `GlassContextMenuContent aria-label` | `string` | `'Context menu'` | Menüye ekran okuyucu için ad verir: en iyisi, ilgili olduğu şeyin adıdır. |
| `GlassContextMenuContent sideOffset` | `number` | `4` | Nokta ile menü arasındaki boşluk, px olarak. |
| `GlassContextMenuContent className` | `string` | — | Menünün üzerinde: genişliği (`min-w-56`). |
| `GlassMenuItem …` | `Menu` | — | İçinde duran her şey Menu'nündür: onun sayfasına bak. |

## Erişilebilirlik

- Shift+F10 ya da menü tuşu, odağın bulunduğu şeyde, odak ilk öğede olacak şekilde açar. Onu odak alan bir şeye koy (bir düğmede ya da bağlantıda `asChild`) ya da alana `tabIndex={0}` ve bir ad ver. Mac'te böyle bir tuş yoktur: menüdekiler başka bir yerde de bulunmalı.
- İçeride tuşlar Menu'nünkilerdir: oklar, Home ve End, harfle atlama, Enter ya da Boşluk, Escape. Odak bulunduğu yere döner.
- Parmak basılı tutar. Bu sırada altındaki metin seçilmez.
- Klavyeyle açılınca ve hareketi azalt açıksa anında gelir ve gider. WebGL2 yoksa düz, buzlu bir listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/context-menu
