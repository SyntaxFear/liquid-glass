# GlassNumberTicker

> Kendi kendine hareket eden bir sayı. Görünüre gelirken her basamağı kendi tamburunda dönerek yukarı sayar; ya da gün, saat, dakika ve saniye hücrelerinde bir güne doğru geri sayar.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

// It counts up as it comes into view: each digit rolls on a drum of its own to its place, one after the
// other from the start, and lands there on a spring. Nothing beside it moves, since it has the room of its
// final width from the first. A new `key` has it count again.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <p className="text-neutral-900 dark:text-white">
        <GlassNumberTicker key={turn} value={12480} suffix={<span className="ms-2 text-2xl font-medium tracking-normal text-neutral-600 dark:text-neutral-400">nights</span>} className="text-6xl font-semibold tracking-tight" />
        <span className="mt-2 block text-sm text-neutral-600 dark:text-neutral-400">slept in the mountains, one hut at a time</span>
      </p>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
```

**Şunun için**

- Bir tanıtım sayfasında gurur duyulan bir sayı.
- Bir açılışa, bir yayına ya da bir teklifin sonuna kalan süre (`until`).

**Şunun için değil**

- İnsanların birlikte çalıştığı bir sayı: Stat kullan; onu hemen gösterir.
- Biri bir şey yaptığı için değişen bir sayı: bunun yapıldığı tamburlar olan GlassCounter'ı kullan.
- Bir sayfada birkaçtan fazlası: artık bakılmaz olurlar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-ticker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

## Kullanım

```tsx
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

<GlassNumberTicker value={12480} suffix=" nights" className="text-6xl font-semibold" />
<GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent' }} />

// Down to a time, by the visitor's own clock:
<GlassNumberTicker until="2027-06-01T09:00" onEnd={openBooking} />
```

Yarısı görününce bir kez sayar. Her basamak doğrudan yerine gider, ilki önce yola çıkar, tamamı `duration` içinde biter. Son genişliğinin yeri baştan ayrılmıştır; boyutu, kalınlığı ve rengi çevresindeki yazınınkidir. Sonradan gelen yeni bir `value`, durduğu yerden döner; yeni bir `key` onu baştan saydırır. UI SDK'nın paketlerini gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`): sayfanın dili onlarla okunur; kurulum komutu ekler.

## Örnekler

### Bir zamana doğru

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const DAY = 86_400_000

// Down to a time: the digits of each cell roll back as the seconds go. Press the button for one that is
// ten seconds away, and see what `onEnd` does. Under it the same on one pane of glass, over a picture.
export default function Demo() {
  const [until, setUntil] = useState(() => Date.now() + 12 * DAY + 5 * 3_600_000 + 150_000)
  const [soon, setSoon] = useState(() => Date.now() + 4 * 3_600_000 + 90_000)
  const [open, setOpen] = useState(false)
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <p role="status" className="text-sm font-medium text-neutral-900 dark:text-white">
          {open ? 'Booking is open' : 'Booking for the summer opens in'}
        </p>
        <GlassNumberTicker until={until} onEnd={() => setOpen(true)} />
        <GlassButton
          size="sm"
          onClick={() => {
            setOpen(false)
            setUntil(Date.now() + 10_000)
          }}
        >
          Ten seconds
        </GlassButton>
      </div>
      <div className="relative flex h-56 w-full max-w-md items-end justify-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-4">
        <div aria-hidden className="absolute top-6 left-10 size-14 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" />
        <div aria-hidden className="absolute -bottom-40 -left-12 size-72 rounded-full bg-[#0f766e]" />
        <GlassNumberTicker variant="glass" until={soon} units={['hours', 'minutes', 'seconds']} onEnd={() => setSoon(Date.now() + 4 * 3_600_000)} aria-label="Until the night train leaves" />
      </div>
    </div>
  )
}
```

Birimler sayfanın diliyle yazılır. `units` hangi hücrelerin olduğunu söyler; fazlasını ilki alır: `days` yoksa 52 saat. `variant="glass"` hepsini tek bir GlassCard'a koyar. `onEnd` zaman gelince, geçmiş bir zaman içinse hemen çalışır; böylece geç açılan bir sayfa da doğru olur.

Cache Components açık bir Next.js projesinde bu örneği bir `<Suspense>` içine koy: çizilirken saati okur (`Date.now()`). Sabit bir `until` için gerekmez.

### Para, paylar ve birimler

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const number = 'block text-[28px] leading-9 font-semibold tracking-tight text-neutral-900 dark:text-white'

// Each is written as it will be at the end: the unit, the sign and the point stand still, and only digits
// roll. The last one counts down, from the hours it took to the hours it takes.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <dl key={turn} className="grid w-full grid-cols-2 gap-x-8 gap-y-6 text-sm text-neutral-600 dark:text-neutral-400">
        {[
          { name: 'Shared with partners', ticker: <GlassNumberTicker value={1284000} compact format={{ style: 'currency', currency: 'EUR' }} /> },
          { name: 'Would come again', ticker: <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent', minimumFractionDigits: 1 }} /> },
          { name: 'Rating of guides', ticker: <GlassNumberTicker value={4.92} suffix=" of 5" /> },
          { name: 'To plan a trip', ticker: <GlassNumberTicker value={12} from={48} format={{ style: 'unit', unit: 'hour', unitDisplay: 'long' }} /> },
        ].map(({ name, ticker }) => (
          <div key={name} className="flex flex-col-reverse">
            <dt>{name}</dt>
            <dd className={number}>{ticker}</dd>
          </div>
        ))}
      </dl>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
```

`format`, `Intl.NumberFormat` seçeneklerini ya da bir fonksiyon alır; `compact` €1.3M yazar. `prefix` ve `suffix` sayının yanında hareketsiz durur.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number` | — | Saydığı sayı. |
| `from` | `number` | `0` | Başladığı yer; `value`'dan büyükse geriye sayar ve fazla basamaklarının yerini yola çıkarken bırakır. |
| `duration` | `number` | `1800` | İlk basamağın yola çıkışından sonuncunun durmasına kadar geçen süre (ms); en az bir saniye kadar. |
| `format` | `NumberFormatOptions \| (value) => string` | — | Sayının nasıl yazıldığı. |
| `compact` | `boolean` | `false` | Kısa: 12,480 için 12.5K. |
| `prefix / suffix` | `ReactNode` | — | Sayının önünde ve ardında, hareketsiz. |
| `until` | `Date \| number \| string` | — | `value` yerine: geri saydığı zaman. Saat dilimi olmayan bir dize, ziyaretçinin kendi saatine göredir. |
| `units` | `('days' \| 'hours' \| 'minutes' \| 'seconds')[]` | — | `until` ile: hangi hücrelerin olduğu. Varsayılan olarak dördü de. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | `until` ile: 56, 64 ya da 80 px genişliğinde hücreler; uzun bir ad için daha geniş. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `until` ile: her hücreye küçük bir plaka ya da hepsi tek bir cam kartta. |
| `onEnd` | `() => void` | — | Tamburlar durduğunda ya da zaman geldiğinde bir kez çalışır. |
| `locale` | `string` | — | Sayının ve birimlerin dili. Varsayılan olarak sayfanınki. |
| `className` | `string` | — | Sayının boyutu, kalınlığı ve rengi; yeri. |

## Erişilebilirlik

- Ekran okuyucu son sayıyı bir kez duyar: tamburlar ondan gizlidir.
- `until` ile bir `timer`'dır: ulaşıldığında kalan süreyi okur, her saniyeyi duyurmaz. Ona bir `aria-label` ver ve sonunda ne olduğunu bir `role="status"` içinde söyle.
- Hareketi azalt açıksa sayı hemen oradadır. WebGL2 yoksa kart düz, buzlu bir paneldir.
- 0-9 dışındaki rakamlar (Farsça, Bengalce) tambursuz, oldukları gibi yazılır.

Source: https://liquidglasskit.vercel.app/tr/docs/number-ticker
