# GlassScrollArea

> Kayan ve her tarayıcıda aynı görünen bir kutu: hareket ederken gelen, işaretçinin altında kalınlaşan ince bir tutamak ve yalnızca devamı olan yerde solan kenarlar.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const guests = [
  { name: 'Aiko Tanaka', room: 'Room 4', at: '14:20' },
  { name: 'Tariq Aziz', room: 'Room 7', at: '15:00' },
  { name: 'Lena Fischer', room: 'Room 2', at: '15:45' },
  { name: 'Mei Chen', room: 'Room 11', at: '16:05' },
  { name: 'Mateo Rojas', room: 'Room 9', at: '17:30' },
  { name: 'Nino Beridze', room: 'Room 1', at: '18:10' },
  { name: 'Kwame Mensah', room: 'Room 6', at: '19:00' },
  { name: 'Elif Demir', room: 'Room 3', at: '20:25' },
  { name: 'Jonas Berg', room: 'Room 12', at: '21:40' },
  { name: 'Priya Nair', room: 'Room 8', at: '23:15' },
]

// Scroll it, or press Tab and use the arrow keys. The names fade out at the foot while there are more of
// them, and at the head once some have gone by; at either end that side is clear. The thumb is there
// while the pointer is, and grows under it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm text-sm leading-5">
      <h3 id="arrivals" className="px-5 pt-4 pb-2 text-[17px] leading-6 font-semibold">
        Arriving today
      </h3>
      <GlassScrollArea aria-labelledby="arrivals" className="h-72 rounded-b-[20px]" contentClassName="px-5 pb-3">
        <ul>
          {guests.map(({ name, room, at }) => (
            <li key={name} className="flex h-14 items-center gap-3">
              <GlassAvatar name={name} aria-hidden />
              <span>
                <span className="block font-medium">{name}</span>
                <span className="block opacity-70">{room}</span>
              </span>
              <span className="ms-auto tabular-nums opacity-70">{at}</span>
            </li>
          ))}
        </ul>
      </GlassScrollArea>
    </GlassPanel>
  )
}
```

**Şunun için**

- Sayfada kendi yeri olan ve o yerden uzun bir liste ya da metin.
- Yandan taşıp devam eden bir kart ya da etiket şeridi, `orientation="horizontal"` ile.
- Bir panelin, bir sütunun ya da kendi penceresinin içindekiler.

**Şunun için değil**

- Bir tablo: Table'da solma da kaydırma da zaten var.
- Teker teker bakılacak resimler: Lightbox kullan.
- Sayfanın kendisi: onun kaydırmasını tarayıcıya bırak.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-area.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar ve Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/card.json
```

> Davranış (tutamak ve yolu, ne zaman göründükleri, sekme durağı, bir sohbetin sonunu izlemek) UI SDK'nın Scroll Area'sından gelir; bu yüzden Scroll Area `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

<GlassScrollArea aria-label="Guests" className="h-72" contentClassName="p-4">
  {guests.map((guest) => <Guest key={guest.id} {...guest} />)}
</GlassScrollArea>

<GlassScrollArea orientation="horizontal" arrows snap="start" aria-label="Rooms" contentClassName="gap-3">
  {rooms.map((room) => <Room key={room.id} {...room} />)}
</GlassScrollArea>
```

Kaydırma tarayıcının kendisinindir: tekerlek, parmak, tuşlar, atalet. Bir şeridin üstündeki tekerlek sayfayı kaydırmayı sürdürür. `className` kutudur: boyutu ve köşeleri; `contentClassName` kayan şeydir: iç boşluğu ve aralığı. Solma bir maskedir, arkasındaki sayfanın rengine ihtiyaç duymaz; kaydırmanın ilk pikselleriyle açılır ve tarayıcının görünür kıldığı şey onun dışında durur.

## Kendi kutun

Zaten kayan bir kutu aynı tutamağı hemen arkasına yazılan `GlassScrollBar` ile alır; `NO_BARS` tarayıcınınkini gizler. Kitin bütün listelerinde, menülerinde, panellerinde ve metin alanlarında o var. Yana kayan bir kutu için `axis="x"`.

```tsx
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

<div className={`max-h-72 overflow-y-auto ${NO_BARS}`}>…</div>
<GlassScrollBar />
```

## Örnekler

### Butonlu bir şerit

```tsx
'use client'

import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

/** A flat picture where you would have a photo: a window, and what is seen from it. */
const view = (wall: string, sky: string, far: string, near: string, sun: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 120 80"><path fill="${wall}" d="M0 0h120v80H0z"/><path fill="${sky}" d="M28 12h64v48H28z"/><circle cx="74" cy="26" r="6" fill="${sun}"/><path fill="${far}" d="m28 46 14-13 12 9 14-15 24 21v12H28z"/><path fill="${near}" d="M28 52h64v8H28z"/><path fill="#fff" d="M26 10h68v3H26zm0 49h68v4H26zm0-49h3v52h-3zm65 0h3v52h-3zM58.500 12h3v48h-3z"/></svg>`,
  )}`

const rooms = [
  { name: 'Harbour room', price: '€120', src: view('#e9d8c4', '#a9d6e5', '#7fa3a8', '#2f6f8f', '#fff4d2') },
  { name: 'Room at the back', price: '€95', src: view('#d5dfcf', '#dcebd8', '#8fb08a', '#56805c', '#fff4d2') },
  { name: 'Under the roof', price: '€110', src: view('#e6c9bd', '#f6b38b', '#b0607a', '#6b3f63', '#fff1c9') },
  { name: 'The corner', price: '€140', src: view('#cfd8e6', '#bcd3f0', '#8a9cc4', '#4d5f8f', '#ffffff') },
  { name: 'Garden room', price: '€105', src: view('#e8e0c6', '#cfe8dc', '#9dbd7c', '#5d7f3f', '#fff4d2') },
  { name: 'Old kitchen', price: '€130', src: view('#dccfe0', '#4b3b73', '#7b5a9c', '#31264f', '#ffe2a8') },
]

// Swipe it, or press the buttons: each press moves on by what is seen, and with `snap` a card comes to
// rest at the start. A button is there only while there is more on its side. A wheel over the strip
// goes on scrolling the page.
export default function Demo() {
  return (
    <div className="w-full max-w-xl text-sm leading-5 text-neutral-900 dark:text-white">
      <h3 id="rooms" className="mb-3 text-[17px] leading-6 font-semibold">
        Rooms from 12 June
      </h3>
      <GlassScrollArea orientation="horizontal" arrows snap="start" aria-labelledby="rooms" contentClassName="gap-3">
        {rooms.map(({ name, price, src }) => (
          <figure key={name} className="w-44">
            <img src={src} alt={`The view from the window of ${name}`} className="aspect-[3/2] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 px-1">
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{price} a night</span>
            </figcaption>
          </figure>
        ))}
      </GlassScrollArea>
    </div>
  )
}
```

`arrows` ile devamı olan her uçta, tutamağın yerine yuvarlak bir cam buton durur: yana kaymayan tekerlekli bir fare için. Her basış görünen kadar ilerler. Dokunmatik ekranda buton yoktur: parmak kaydırır. `snap` bir children'ı başta ya da ortada durdurur.

### Devamının nasıl söylendiği

```tsx
import { GlassScrollArea, type GlassScrollAreaProps } from '@/components/liquid-glass/glass-scroll-area'

const edges: GlassScrollAreaProps['edges'][] = ['fade', 'blur', 'line']
const rules = [
  'Breakfast is from seven to ten, on the roof when the wind allows it.',
  'The front door is locked at midnight. Your room key opens it.',
  'Towels for the beach are in the basket by the stairs.',
  'Please keep the window shut while the heating is on.',
  'The ferry to the islands leaves at ten past nine, from the second pier.',
  'Leave the key at the desk when you go. If nobody is there, the green box is for keys.',
]

// The same text three times: scroll each, and watch its head and its foot. On a phone `blur` only fades.
export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 text-sm leading-5 text-neutral-900 sm:grid-cols-3 dark:text-white">
      {edges.map((edge) => (
        <div key={edge}>
          <h3 id={`edge-${edge}`} className="mb-2 px-4 font-semibold">
            {edge}
          </h3>
          <GlassScrollArea edges={edge} aria-labelledby={`edge-${edge}`} className="h-44" contentClassName="flex flex-col gap-3 px-4">
            {rules.map((rule) => (
              <p key={rule}>{rule}</p>
            ))}
          </GlassScrollArea>
        </div>
      ))}
    </div>
  )
}
```

`fade` hemen her yerde doğrudur. `blur` son satırları camın altına giriyormuş gibi netlikten de çıkarır; telefonda yalnızca solar. `line`, ilk satır geçince gelen ince bir çizgidir: başlıkla altlık arasındaki bir kutu için.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Hangi yöne kaydığı. Yana kayan şey bir satırdır. |
| `edges` | `'fade' \| 'blur' \| 'line' \| 'none'` | `'fade'` | Devamı olan bir kenarın nasıl göründüğü. |
| `aria-label / aria-labelledby` | `string` | — | Kutuya ekran okuyucu için ad verir. |
| `snap` | `'start' \| 'center'` | — | children'lardan birinin üstünde durur. Aynı boyuttaki şeyler için. |
| `arrows` | `boolean` | `false` | Yatay bir şeridin her ucunda, tutamağın yerine bir buton. |
| `previousLabel / nextLabel` | `string` | `'Previous' / 'Next'` | Butonların erişilebilir adları. Sayfanın dilinde yaz. |
| `type` | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `'hover'` | Tutamağın ne zaman göründüğü: kayarken ya da işaretçi kutunun üstündeyken, yalnızca kayarken, devamı olduğu sürece ya da her zaman. |
| `stickToEnd` | `boolean` | `false` | İçerik büyürken sonda kalır, bir sohbet gibi; ta ki biri yukarı kaydırana dek. |
| `controller` | `ScrollAreaController` | — | `createScrollAreaController()` ile: onu her yerden başına ya da sonuna kaydırır. |
| `className` | `string` | — | Kutunun üzerinde: boyutu (`h-72`, `max-h-80`) ve köşeleri. |
| `contentClassName` | `string` | — | Kayan şeyin üzerinde: iç boşluğu (`p-4`), bir şeridin aralığı (`gap-3`). |
| `onScroll` | `(event) => void` | — | Kaydıkça çalışır; `event.currentTarget` kayan elemandır. |

## Erişilebilirlik

- İçinde Tab ile ulaşılacak bir şey yoksa kutunun kendisine ulaşılır; ok tuşları, Home ve End onu kaydırır. `aria-label` ya da `aria-labelledby` ile ad ver: o zaman bir bölge olur.
- Tutamak göz ve işaretçi içindir: ekran okuyucuya söylenmez. Ona basmak odağı almaz; kendi başına bir durak olmayan şerit butonlarına basmak da almaz.
- Hareketi azalt açıksa buton hemen oraya gider. WebGL2 yoksa butonlar düz, buzlu butonlardır.

Source: https://liquidglasskit.vercel.app/tr/docs/scroll-area
