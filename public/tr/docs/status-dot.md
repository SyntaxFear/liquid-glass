# GlassStatusDot

> Bir şeyin durumu, bir nokta ve bir sözcükle: Çalışıyor, Derleniyor, Kapalı. Şu anda süren şey için noktadan bir halka büyür; her tonun kendi biçimi, onları renkler olmadan da ayırır.

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const services = [
  { name: 'Bookings', tone: 'green', label: 'Operational', note: '99.98%' },
  { name: 'Payments', tone: 'orange', label: 'Slow', note: '99.71%' },
  { name: 'Website', tone: 'blue', label: 'Deploying', note: '100%', live: true },
  { name: 'Messages', tone: 'red', label: 'Down', note: '97.20%', live: true },
  { name: 'Old app', tone: 'neutral', label: 'Switched off', note: '' },
] as const

// Five states, each in a dot and a word. The two that go on right now have a ring that grows out of the
// dot every two seconds and fades; under reduced motion it stands still round it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm">
      <ul className="text-sm">
        {services.map(({ name, tone, label, note, ...service }) => (
          <li key={name} className="flex h-12 items-center gap-4 border-b border-current/15 px-4 last:border-0">
            <span className="w-20 font-medium">{name}</span>
            <GlassStatusDot tone={tone} label={label} pulse={'live' in service} className="flex-1" />
            <span className="tabular-nums opacity-70">{note}</span>
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

**Şunun için**

- Bir satırda, tabloda ya da başlıkta bir şeyin durumu: bir servis, bir yayın, bir tren.
- Canlı olan ya da şu anda süren bir şey (`pulse`).
- Kaç tanesinin bir durumda olduğu (`count`).

**Şunun için değil**

- Birinin orada olup olmadığı: Avatar'ın kendi `status`'u vardır.
- Bir cümle ya da yapılacak bir şey isteyen haber: Alert kullan.
- "Yeni" gibi göze çarpması gereken bir sözcük: Badge kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/status-dot.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Kullanım

```tsx
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

<GlassStatusDot tone="green" label="Operational" />
<GlassStatusDot tone="blue" pulse label="Building" />
<GlassStatusDot tone="red" shapes label="Down" showLabel={false} />
<GlassStatusDot tone="orange" count={3} label="Warnings" />
```

Sözcük çevresindeki yazının rengini alır; bu yüzden bütünü sayfada, bir tabloda ya da camın üstünde durabilir. Durumu sözcükle söyle: ton yalnızca onu tekrarlar. Renkler açık bir sayfada sisteminkilerden bir ton koyudur; bu kadar küçük bir nokta orada da görünsün diye.

## Örnekler

### Her tona bir biçim

```tsx
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const tones = ['green', 'blue', 'orange', 'red', 'neutral'] as const
const word = { green: 'On time', blue: 'Boarding', orange: 'Late', red: 'Cancelled', neutral: 'Not today' }
const trains = [
  { to: 'Batumi', week: ['green', 'green', 'orange', 'green', 'red', 'green', 'blue'] },
  { to: 'Zugdidi', week: ['green', 'orange', 'orange', 'green', 'green', 'neutral', 'neutral'] },
  { to: 'Gori', week: ['green', 'green', 'green', 'green', 'green', 'green', 'green'] },
] as const

// Dots without their words, close together: with `shapes` each tone has a form as well, so the week reads
// without its colours too. A screen reader hears the word of each. Under them the three sizes of the key.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 text-neutral-900 dark:text-white">
      <ul className="flex flex-col gap-3 text-sm">
        {trains.map(({ to, week }) => (
          <li key={to} className="flex items-center justify-between">
            <span className="font-medium">{to}</span>
            <span className="flex gap-5">
              {week.map((tone, day) => (
                <GlassStatusDot key={day} size="lg" shapes tone={tone} label={word[tone]} showLabel={false} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-current/15 pt-5">
        {tones.map((tone) => (
          <GlassStatusDot key={tone} size="sm" shapes tone={tone} label={word[tone]} className="text-neutral-600 dark:text-neutral-400" />
        ))}
      </div>
    </div>
  )
}
```

`shapes` ile yeşil bir disk, mavi bir halka, turuncu bir üçgen, kırmızı bir kare, nötr bir çizgi olur. Noktaların yan yana ya da sözcüksüz durduğu yerde kullan; `showLabel={false}` sözcüğü ekran okuyucuya bırakır.

### Kaç tane

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

// How many are in a state, in place of the dot. Close one: it leaves the orange count and rolls into the
// green one. The words around them tell a screen reader, as a status, what has changed.
export default function Demo() {
  const [open, setOpen] = useState(4)
  return (
    <div className="flex flex-col items-center gap-7">
      <div role="status" className="flex gap-6 text-neutral-900 dark:text-white">
        <GlassStatusDot tone="orange" count={open} label="Open" />
        <GlassStatusDot tone="green" count={128 - open} max={999} label="Closed" />
        <GlassStatusDot tone="neutral" count={0} label="Waiting" />
      </div>
      <GlassButton onClick={() => setOpen(open ? open - 1 : 4)}>{open ? 'Close one' : 'Open them again'}</GlassButton>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`count`, noktanın yerine tamburlar üzerinde dönen bir sayı koyar; `max`'ı geçince 99+ yazar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | Kapalı, sürüyor, iyi, dikkat, çalışmıyor. |
| `label` | `ReactNode` | — | Durum, bir iki sözcükle. Verilmezse nokta yalnızca göz içindir: onu zaten söyleyen sözcüklerin yanında. |
| `showLabel` | `boolean` | `true` | `false` etiketi yalnızca ekran okuyucuya bırakır. |
| `pulse` | `boolean` | `false` | Canlı ya da şu anda sürüyor: iki saniyede bir noktadan bir halka büyüyüp solar. |
| `shapes` | `boolean` | `false` | Her tona renginin yanında bir de biçim. |
| `count` | `number` | — | Kaç tanesinin bu durumda olduğu, noktanın yerinde. |
| `max` | `number` | `99` | Bundan fazlasını bir artıyla söyler. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 6, 8 ya da 10 px'lik bir nokta ve 13, 14 ya da 15 px'lik sözcükleri. |
| `className` | `string` | — | Bütünün üzerinde: yeri, bir yazı boyutu ya da rengi. |

## Erişilebilirlik

- Durum her zaman sözcüktür: sayfada ya da yalnızca ekran okuyucu için. Noktanın kendisi okunmaz.
- Bir değişikliği kendiliğinden duyurmaz. Birinin beklediği yerde onu `role="status"` olan bir elemanın içine koy.
- Hareketi azalt açıksa `pulse` halkası noktanın çevresinde hareketsiz durur.

Source: https://liquidglasskit.vercel.app/tr/docs/status-dot
