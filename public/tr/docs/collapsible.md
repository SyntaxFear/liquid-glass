# GlassCollapsible

> Sayfanın gösterilip gizlenebilen tek bir parçası. Satırına bas, altındaki kendi yüksekliği kadar açılır; bir daha bas, gider. Uzun bir metin birkaç satırdan sonra kesilebilir; gerisi için bir butonu olur.

```tsx
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const costs = [
  { what: '3 nights at €120', price: '€360' },
  { what: 'Cleaning', price: '€45' },
  { what: 'City tax, 2 guests', price: '€15' },
]

// Press the row: the chevron turns and what the price is made of folds away; press it again, and the
// panel grows by what is in it, no more. The browser's own find (⌘F) opens it too: look for
// "Cleaning" while it is shut.
export default function Demo() {
  return (
    <div className="h-72 w-full max-w-sm">
      <GlassPanel className="p-1.5 text-sm leading-5">
        <div className="px-3.5 pt-2 pb-3">
          <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
          <p className="mt-0.5 opacity-70">12 to 15 June, 2 guests</p>
        </div>
        <GlassCollapsible defaultOpen>
          <GlassCollapsibleTrigger className="tabular-nums">€420 in all</GlassCollapsibleTrigger>
          <GlassCollapsibleContent>
            <dl className="flex flex-col gap-2 tabular-nums">
              {costs.map(({ what, price }) => (
                <div key={what} className="flex justify-between gap-4">
                  <dt className="opacity-70">{what}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </GlassCollapsibleContent>
        </GlassCollapsible>
        <GlassSeparator className="mx-3.5 my-2" />
        <p className="px-3.5 pt-1 pb-2 opacity-70">Free to cancel until 5 June.</p>
      </GlassPanel>
    </div>
  )
}
```

**Şunun için**

- Kimilerinin istediği, çoğunun istemediği ayrıntılar: bir fiyatın neyden oluştuğu, az kişinin değiştirdiği ayarlar.
- İlk birkaçıyla başlayan bir listenin gerisi.
- Başka şeylerin arasındaki uzun bir metin, bir yorum ya da açıklama gibi: `GlassReadMore`.

**Şunun için değil**

- Birbirine ait birkaç tane, sorular ve yanıtlar gibi: Accordion kullan, o camdan bir takımdır.
- İç içe, istenen derinlikte şeyler: Tree View kullan.
- Herkesin okuması gereken şey: sayfada bırak.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/collapsible.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card ve Separator.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/separator.json
```

> Davranış (neyin açık olduğu, tuşlar, ARIA ve sayfada bulma) UI SDK'nın Collapsible'ından gelir; bu yüzden Collapsible `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'

<GlassCollapsible>
  <GlassCollapsibleTrigger>€420 in all</GlassCollapsibleTrigger>
  <GlassCollapsibleContent>3 nights at €120, cleaning €45, city tax €15.</GlassCollapsibleContent>
</GlassCollapsible>

<GlassReadMore lines={4} className="text-sm leading-6">{review}</GlassReadMore>
```

250 ms'de açılır, 200 ms'de katlanır; eğrisi Alert ile Tree View'unkidir ve kapanmadan önce sözcükleri solmuş olur. Yoldayken yeniden basılırsa olduğu yerden döner. Düzdür ve çevresindeki yazının rengini alır; bu yüzden sayfada, bir panelde ve camın üstünde yerindedir. Gizliyken de sayfadadır: tarayıcının kendi bul özelliği, aranan sözcük içindeyse onu açar.

## Örnekler

### Devamını oku

```tsx
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

const reviews = [
  {
    name: 'Tariq Aziz',
    stay: 'Stayed in May',
    text: 'We came for two nights and stayed for five. The rooms look over the harbour, and from six in the morning you can watch the boats come in with the night’s catch. Breakfast is on the roof when the wind allows it: bread from the corner, white cheese, and tomatoes that taste of something. The stairs are steep and there is no lift, so pack light or ask Ines at the desk, who will carry more than you can. If you sleep lightly, take a room at the back.',
  },
  { name: 'Mei Chen', stay: 'Stayed in April', text: 'Quiet, clean, and five minutes from the ferry. We would come back.' },
]

// The first review is cut after three lines, the last of them fading out; the button opens it to its
// whole length, and puts it away again. The second is short, so it has no button.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-md flex-col gap-7 text-neutral-900 dark:text-white">
      {reviews.map(({ name, stay, text }) => (
        <li key={name} className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm leading-5">
            <GlassAvatar name={name} aria-hidden />
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-neutral-600 dark:text-neutral-400">{stay}</p>
            </div>
          </div>
          <GlassReadMore lines={3} className="text-[15px] leading-6">
            {text}
          </GlassReadMore>
        </li>
      ))}
    </ul>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`GlassReadMore` bir metni `lines` satır sonra keser ve sonuncuyu soldurur. Satırlar kendi yazısının satırlarıdır; bu yüzden yazının boyutunu ona ver. Bunu en çok bir satır aşan bir metin olduğu gibi gösterilir. Tab ya da tarayıcının bul özelliği kesilen kısımdaki bir şeye gelirse hepsi açılır.

### Kendi butonunla

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FerryBoatIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'

const boats = [
  { at: '09:10', to: 'Büyükada' },
  { at: '10:40', to: 'Heybeliada' },
  { at: '12:05', to: 'Büyükada' },
  { at: '14:30', to: 'Burgazada' },
  { at: '17:15', to: 'Kınalıada' },
]

const Boat = ({ at, to }: { at: string; to: string }) => (
  <li className="flex h-11 items-center gap-3 px-3.5">
    <HugeiconsIcon icon={FerryBoatIcon} size={18} className="opacity-60" />
    <span className="font-medium">{to}</span>
    <span className="ms-auto text-neutral-600 tabular-nums dark:text-neutral-400">{at}</span>
  </li>
)

// The trigger can be a button of yours (`asChild`), and stand after what it shows. `open` is kept here,
// so that the button can say what it does next. The glass goes with the edge that pushes it down.
export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <GlassCollapsible open={open} onOpenChange={setOpen} className="flex h-72 w-full max-w-sm flex-col text-sm text-neutral-900 dark:text-white">
      <ul>{boats.slice(0, 2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      <GlassCollapsibleContent className="p-0">
        <ul>{boats.slice(2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      </GlassCollapsibleContent>
      <GlassCollapsibleTrigger asChild>
        <GlassButton size="sm" className="mt-3 self-center">
          {open ? 'Fewer boats' : 'All of today'}
        </GlassButton>
      </GlassCollapsibleTrigger>
    </GlassCollapsible>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`asChild` tetikleyiciyi kendi elemanına koyar; o, gösterdiği şeyden sonra da durabilir. Açıkken `data-open` taşır. Aşağı itilen cam, onu iten kenarla birlikte gider.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassCollapsible open / defaultOpen / onOpenChange` | `boolean / boolean / (open, details) => void` | — | Senin tuttuğun açıklık durumu ya da başlangıçtaki hâli; ve değişiklik, nedeniyle birlikte. |
| `GlassCollapsible disabled` | `boolean` | `false` | Satır bir şey yapmaz ve sözcükleri soluktur. Yine de ulaşılabilir. |
| `GlassCollapsible …` | `UI SDK Collapsible` | — | `onOpenChangeComplete` ve onu her yerden açan `controller` (`createCollapsibleController()` ile). |
| `GlassCollapsibleTrigger asChild` | `boolean` | `false` | Onu, oklu satır yerine kendi elemanına koyar. |
| `GlassCollapsibleContent className` | `string` | — | İçteki kutunun üzerinde: her `p-*`, sözcükleri satırınkilerle hizalayan boşluğun yerine geçer. |
| `GlassCollapsibleContent hiddenUntilFound` | `boolean` | `true` | Gizliyken tarayıcının bul özelliği için sayfada kalır. `false` ile sayfadan çıkar. |
| `GlassReadMore lines` | `number` | `3` | Gerisi istenmeden önce görünen satır sayısı. |
| `GlassReadMore open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Hepsinin görünüp görünmediği; senin ya da kendi tuttuğu. |
| `GlassReadMore moreLabel / lessLabel` | `string` | `'Read more' / 'Show less'` | Butonunun ne dediği. Sayfanın dilinde yaz. |
| `GlassReadMore className` | `string` | — | Tamamının üzerinde: satırların sayıldığı yazı boyutu ve genişliği. |

## Erişilebilirlik

- Satır, `aria-expanded` taşıyan ve gösterdiği şeye işaret eden bir butondur: Enter ve Space açar. 44 px yüksektir, bir parmağa yeter.
- Gizli olana Tab ile ulaşılmaz. Odak içindeyse satıra geri döner.
- Ekran okuyucu `GlassReadMore` içindeki metnin tamamını okur, kesilmiş olsa da.
- Hareketi azalt açıksa hemen oradadır ve yalnızca solar. Camı yoktur; WebGL2 yoksa da aynıdır.

Source: https://liquidglasskit.vercel.app/tr/docs/collapsible
