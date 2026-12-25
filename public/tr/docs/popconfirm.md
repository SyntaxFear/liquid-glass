# GlassPopconfirm

> "Bu satır silinsin mi?" sorusu, tam butona basılan yerde. Buton iki yanıtlı küçük bir soruya dönüşerek yayılır, yanıt verilince geri toplanır.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MailSend01Icon } from '@hugeicons/core-free-icons'

import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the letter. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1400))

// Press it: the button unfolds into the question. The focus is on "Not yet", the answer that changes
// nothing; Escape and a press outside are the same answer. Press Send and the question waits, with a
// spinner in the answer, until the letter is out; then it folds back into the button, which says so.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPopconfirm
        size="lg"
        title={sent ? 'Send it once more?' : 'Send to all 214 guests?'}
        description="They get the letter at once. It cannot be called back."
        confirmLabel="Send"
        cancelLabel="Not yet"
        pendingLabel="Sending"
        onConfirm={async () => {
          await send()
          setSent(true)
        }}
      >
        <HugeiconsIcon icon={MailSend01Icon} />
        {sent ? 'Letter sent' : 'Send the letter'}
      </GlassPopconfirm>
    </div>
  )
}
```

**Şunun için**

- Geri alması zor ve yanındaki şeye ait küçük bir eylem: satır silmek, geziden ayrılmak, mektup göndermek.
- Bir listenin ya da tablonun satırı: soru satırının yanında kalır, sayfa kullanılabilir olmayı sürdürür.

**Şunun için değil**

- Her şeyin beklemesi gereken bir soru: `alert` ile Dialog kullan.
- Geri alınabilen bir şey: hemen yap ve bir Toast içinde Geri al sun.
- Çaba istemesi gereken bir adım, örneğin hesap kapatmak: Slide to Confirm kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popconfirm.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (en üst katman, yerleşim, odak, Escape, dışarı basma ve ARIA) UI SDK'nın Popover'ından gelir; bu yüzden Popconfirm `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

<GlassPopconfirm
  title="Leave this trip?"
  description="Your seat goes to the next in line."
  confirmLabel="Leave"
  cancelLabel="Stay"
  tone="red"
  onConfirm={() => leave(trip.id)}
>
  Leave trip
</GlassPopconfirm>
```

Başlık sorar, işi yapan buton bir fiille yanıtlar, öteki hiçbir şeyi değiştirmez: odak orada başlar. `onConfirm`'dan bir promise döndür; soru, sonuçlanana kadar yanıtın içinde dönen çizgilerle açık kalır ve bu sırada onu hiçbir şey kapatmaz. Promise başarısız olursa soru yerinde durur, açıklamasının yerine `errorLabel`'ı söyler ve yeniden yanıtlanabilir. Butona yapılan çift tıklamanın ikincisi hiçbir şeyi yanıtlamaz.

## Örnekler

### Bir listenin satırlarında

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const all = [
  { id: 'hut', name: 'Hut on the glacier', note: '2 nights · $120' },
  { id: 'jeep', name: 'Jeep to Stepantsminda', note: 'Friday, 06:00 · $80' },
  { id: 'guide', name: 'Guide, Ana Beridze', note: '3 days · $300' },
]

/** Takes a booking back. The first try for the guide fails, as a server sometimes does. */
let tries = 0
const cancel = (id: string) => new Promise<void>((done, fail) => setTimeout(() => (id === 'guide' && !tries++ ? fail(new Error('No answer')) : done()), 1000))

// Every row has the question on a button of its own (`asChild`), and it opens beside it, lined up with
// the row's end. While the promise runs neither answer can be pressed. Remove the guide: the first try
// fails, and the question says so and stays; the second works.
export default function Demo() {
  const [bookings, setBookings] = useState(all)
  return (
    <div className="flex min-h-[18rem] w-full max-w-md flex-col items-center gap-4">
      <GlassPanel className="w-full overflow-clip">
        {bookings.length > 0 ? (
          <GlassItemGroup variant="bare" aria-label="Bookings">
            {bookings.map(({ id, name, note }) => (
              <GlassItem
                key={id}
                title={name}
                description={note}
                actions={
                  <GlassPopconfirm
                    asChild
                    align="end"
                    tone="red"
                    title={`Remove “${name}”?`}
                    description="The place goes back on sale."
                    confirmLabel="Remove"
                    cancelLabel="Keep"
                    pendingLabel="Removing"
                    onConfirm={async () => {
                      await cancel(id)
                      setBookings((rows) => rows.filter((row) => row.id !== id))
                    }}
                  >
                    <GlassSoftButton variant="bare" iconOnly aria-label={`Remove ${name}`} className="data-open:opacity-100">
                      <HugeiconsIcon icon={Delete02Icon} />
                    </GlassSoftButton>
                  </GlassPopconfirm>
                }
              />
            ))}
          </GlassItemGroup>
        ) : (
          <GlassEmptyState size="sm" title="Nothing is booked" />
        )}
      </GlassPanel>
      {bookings.length < all.length && (
        <GlassButton size="sm" onClick={() => setBookings(all)}>
          Put them back
        </GlassButton>
      )}
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Item.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

`asChild` onu kendi butonuna koyar; soru o butonun yanında, kendi kartında açılır. Sorulana kadar hiçbir şey çizilmez, bu yüzden uzun bir tablonun her satırında bir tane olabilir. `align="end"` onu satırın sonuyla hizalar; satıra basınca olan şeyi yanıtlar tetiklemez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Birkaç sözcükle soru. |
| `description` | `ReactNode` | — | Sorunun söyleyemediği: neyin kaybolacağı, kime haber gideceği. |
| `confirmLabel` | `ReactNode` | `'Confirm'` | İşi yapan yanıt: bir fiil. |
| `cancelLabel` | `ReactNode` | `'Cancel'` | Her şeyi olduğu gibi bırakan yanıt. |
| `tone` | `'blue' \| 'red'` | `'blue'` | İşi yapan yanıtın rengi: bir şey yok ediliyorsa `red`. |
| `onConfirm` | `() => unknown` | — | İşi yapar. Promise döndürürsen soru sonuçlanana kadar meşgul durumda kalır. |
| `pendingLabel` | `string` | `'Loading'` | Promise sürerken ekran okuyucunun duyduğu. Sayfanın dilinde yaz. |
| `errorLabel` | `ReactNode` | `'That did not work. Try again.'` | Promise başarısız olunca sorunun söylediği. |
| `asChild` | `boolean` | `false` | Tek çocuk elemana, kendi butonuna koyar; soru o zaman onun yanında açılır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Cam buton: Button gibi 32, 40 ya da 48 px yükseklik. |
| `side` | `'top' \| 'bottom'` | `'bottom'` | Sorunun hangi yöne açıldığı. Yer yoksa öbür yana döner. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Butonla nasıl hizalandığı. |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` | — | Sorulup sorulmadığı: sen tutuyorsan ya da başlangıçta; ve değişiklik. |
| `disabled` | `boolean` | `false` | Butona basılamaz. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Butonun hangi camdan olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: 250 ms'de açılır, 200 ms'de kapanır. Verilmezse sayfanın hızı. |
| `…` | `button props` | — | `aria-label`, `id`, `className` ve öteki bütün buton prop'ları butona gider. |

## Erişilebilirlik

- Sorusuyla adlandırılan, altındaki metinle açıklanan bir iletişim kutusu. Odak hiçbir şeyi değiştirmeyen yanıta gider, Tab ötekine; Escape ve dışarı basmak vazgeçer, odak butona döner.
- Meşgulken yanıtlar odağı korur, çalışan yanıt `aria-busy` taşır ve bir durum mesajı `pendingLabel`'ı söyler. Başarısızlık hemen söylenir.
- Satır sorusuyla birlikte giderse odak, onun yerini alan butondadır.
- Hareketi azalt açıksa yerinde belirir; WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/popconfirm
