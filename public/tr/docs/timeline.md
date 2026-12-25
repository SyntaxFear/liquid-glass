# GlassTimeline

> Olan bitenler, sırayla ve bir çizgi boyunca: her olaya bir nokta, bir ikon ya da bir yüz ve insanların söylediği gibi zaman.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { DeliveryTruck01Icon, Home03Icon, PackageIcon, ShoppingBasket01Icon } from '@hugeicons/core-free-icons'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()

const steps = [
  { id: 'ordered', title: 'Ordered', time: now - 52 * HOUR, icon: <HugeiconsIcon icon={ShoppingBasket01Icon} /> },
  { id: 'packed', title: 'Packed', time: now - 26 * HOUR, icon: <HugeiconsIcon icon={PackageIcon} />, body: 'Two boxes, 4 kg' },
  { id: 'way', title: 'On the way', time: now - 2 * HOUR, icon: <HugeiconsIcon icon={DeliveryTruck01Icon} />, body: 'With Tomasz, three stops before you', active: true },
  { id: 'door', title: 'At your door', timeLabel: 'Today, around five', icon: <HugeiconsIcon icon={Home03Icon} /> },
]

// The line is drawn as far as the step it stands at, once, when that comes into view. The times are said
// as people say them, and keep up; rest the pointer on one for the whole date. Tab reaches the list, and
// the arrow keys go from one event to the next.
export default function Demo() {
  return <GlassTimeline aria-label="Order 4118" items={steps} className="max-w-sm text-neutral-900 dark:text-white" />
}
```

**Şunun için**

- Yoldaki bir sipariş, içinde bugün olan bir plan.
- Bir sayfanın, bir rezervasyonun, bir kişinin geçmişi: kim, neyi, ne zaman yaptı.

**Şunun için değil**

- Ziyaretçinin geçtiği adımlar: Stepper kullan.
- Tek bir işin ne kadar ilerlediği: Progress kullan.
- Açılacak ve üstünde işlem yapılacak satırlar: Item kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/timeline.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (tek Tab durağı, olaydan olaya ok tuşları ve ARIA) UI SDK'nın Timeline'ından gelir; bu yüzden Timeline `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

<GlassTimeline
  aria-label="Order 4118"
  items={[
    { id: 'packed', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes, 4 kg' },
    { id: 'way', title: 'On the way', time: '2026-12-24T06:30Z', active: true },
    { id: 'door', title: 'At your door', timeLabel: 'Around five' },
  ]}
/>

<GlassTimeline reversed groupByDay items={events} onLoadMore={hasMore ? loadMore : undefined} aria-label="History" />
```

`time` bir ISO metni, milisaniye ya da Date alır ve insanlar gibi söyler: şimdi, 3 saat önce, dün, 4 Aralık. Sayfa açıkken güncel kalır, sayfanın dilindedir ve tam tarih, işaretçi üzerindeyken çıkan ipucundadır. Saat dilimi yazılmamış bir metin oradaki duvar saatidir ve herkes için aynıdır; dilimi yazılı olan ziyaretçinin saatiyle söylenir. `timeLabel` yerine kendi sözcüklerini koyar.

Olaylardan biri `active` olabilir: o doludur, öncekiler geçmiştir, sonrakiler geri çekilir. Çizgi ona bir kez, görünür olunca çizilir; başka biri `active` olunca oradan devam eder.

İlk olay en eskisidir. En yenisi üstte olan bir liste için `reversed` ver: çizgi o zaman sondan yukarı gelir.

## Örnekler

### Günlere göre ve devamı

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()
const By = ({ name, did }: { name: string; did: string }) => (
  <>
    {name} <span className="font-normal opacity-70">{did}</span>
  </>
)
const event = (id: string, name: string, did: string, hours: number, body?: string) => ({ id, title: <By name={name} did={did} />, time: now - hours * HOUR, icon: <GlassAvatar name={name} aria-hidden />, body })

const pages = [
  [event('1', 'Lena', 'moved the ferry to Friday', 0.4), event('2', 'Tariq', 'added a note', 3, 'The hut has no stove. Bring the small one.')],
  [event('3', 'Mei', 'put in six photos', 25), event('4', 'Lena', 'made the plan', 29)],
  [event('5', 'Tariq', 'asked who is coming', 98)],
]
const wait = () => new Promise((done) => setTimeout(done, 900))

// The newest on top, under the names of their days, each with the hour. Load more: the button waits for
// the answer, the older ones come in under the line, and after the last page the button is gone and the
// first of what it brought has the focus.
export default function Demo() {
  const [shown, setShown] = useState(1)
  const more = async () => {
    await wait()
    setShown((count) => count + 1)
  }
  return (
    <div className="flex min-h-[26rem] w-full max-w-md">
      <GlassTimeline reversed groupByDay aria-label="What changed" items={pages.slice(0, shown).flat()} onLoadMore={shown < pages.length ? more : undefined} className="text-neutral-900 dark:text-white" />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`groupByDay` bir günün olaylarını adının altına toplar ve her biri saatini söyler. `onLoadMore` ile çizginin bittiği yerde bir buton durur: eski olayları `items`a ekle, Promise döndürürsen buton onu bekler; daha fazlası yoksa prop'u verme.

### Yan yana

```tsx
'use client'

import { useState } from 'react'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const stages = [
  { id: 'plan', title: 'Drawn', timeLabel: 'March', body: 'Four floors, one garden' },
  { id: 'ground', title: 'Ground broken', timeLabel: 'May' },
  { id: 'frame', title: 'Frame up', timeLabel: 'August', body: 'Larch from Tusheti' },
  { id: 'roof', title: 'Roof on', timeLabel: 'October' },
  { id: 'keys', title: 'Keys', timeLabel: 'December', body: 'Ten families move in' },
]

// Side by side, in a row that scrolls where it does not fit and fades out where there is more. Press
// Next: the line goes on from where it is, and the dot turns as it gets there.
export default function Demo() {
  const [at, setAt] = useState(1)
  return (
    <div className="flex w-full max-w-2xl flex-col items-start gap-6">
      <GlassTimeline orientation="horizontal" size="sm" aria-label="The house" items={stages.map((stage, i) => ({ ...stage, active: i === at }))} className="text-neutral-900 dark:text-white" />
      <GlassButton size="sm" onClick={() => setAt((at + 1) % stages.length)}>
        {at === stages.length - 1 ? 'From the start' : 'Next'}
      </GlassButton>
    </div>
  )
}
```

`orientation="horizontal"` olayları bir sıraya dizer. Sığmadığı yerde kayar, devamı olan yanda silikleşir ve etkin olayı görünür yere getirir.

### Çizginin iki yanında

```tsx
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const years = [
  { id: '1902', title: 'A ferry, once a day', timeLabel: '1902', body: 'Forty seats, and goats went free.' },
  { id: '1934', title: 'The lighthouse', timeLabel: '1934', body: 'Seen from nineteen miles. Its keeper, Irakli Lomidze, wrote down every ship.' },
  { id: '1971', title: 'Electric light in every house', timeLabel: '1971' },
  { id: '2009', title: 'The school opens again', timeLabel: '2009', body: 'With eleven children.' },
  { id: '2026', title: 'Fifty-two children', timeLabel: 'This year', tone: 'blue' as const },
]

// `alternate` lets the events change sides of the line, in a place at least 640 px wide; in a narrower
// one they stand under one another. `timeLabel` says when in words of your own.
export default function Demo() {
  return <GlassTimeline alternate aria-label="The island" items={years} className="max-w-2xl text-neutral-900 dark:text-white" />
}
```

`alternate`, en az 640 px genişliğinde bir yerde olayların yan değiştirmesini sağlar. Pencerenin değil, yerin genişliğine bakar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `items` | `GlassTimelineEvent[]` | — | Olaylar, sırayla: `{ id, title, time?, timeLabel?, icon?, tone?, active?, body? }`. |
| `GlassTimelineEvent time` | `string \| number \| Date` | — | Ne zaman. Yalnızca gün (`2026-12-24`) verilirse saati yoktur. |
| `GlassTimelineEvent timeLabel` | `ReactNode` | — | Zamanın sözcüklerinin yerinde duran. |
| `GlassTimelineEvent icon` | `ReactNode` | — | Noktanın yerine bir ikon ya da GlassAvatar. |
| `GlassTimelineEvent tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | — | Noktanın ya da ikonun arkasındaki diskin rengi. |
| `GlassTimelineEvent active` | `boolean` | `false` | İşlerin şu an geldiği yer. En fazla bir tane. |
| `GlassTimelineEvent body` | `ReactNode` | — | Başlığın altında, hakkında daha fazlası. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Alt alta ya da kayan bir sırada yan yana. |
| `reversed` | `boolean` | `false` | En yenisi en başta. |
| `alternate` | `boolean` | `false` | Olaylar 640 px'ten sonra yan değiştirir (yalnızca sütunda). |
| `groupByDay` | `boolean` | `false` | Günlerinin adının altında: Bugün, Dün, tarih (yalnızca sütunda). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 13, 15 ya da 17 px'lik adlar; 24, 32 ya da 40 px'lik disklerle. |
| `onLoadMore` | `() => unknown` | — | Devamı var: listenin altındaki buton onu ister ve bir Promise'i, yazısının yerinde bir spinner ile bekler. |
| `loadMoreLabel` | `string` | `'Load more'` | O butonun söylediği. |
| `locale` | `string` | — | Zamanların dili. Varsayılan: sayfanınki (`<html lang>`). |
| `className` | `string` | — | Tamamının üzerinde: genişliği, boşlukları. |
| `…` | `div props` | — | Diğer her yerel prop. `aria-label` listeye gider. |

## Erişilebilirlik

- Her olayında bir `<time>` olan sıralı bir liste; günlere göreyse adları günler olan listelerin listesi. Ona bir `aria-label` ver.
- Tab listeye bir kez, etkin olayda ulaşır; ↑ ve ↓ (sırada ← ve →) olaydan olaya, Home ve End uçlara gider. Olayların içindeki bağlantı ve butonlara ayrıca ulaşılır.
- Etkin olay şu anki adım olarak okunur. Bir rengin ya da ikonun söylediğini sözcüklerle de söyle.
- Devamı isteyen buton gidince odak, getirdiği ilk olaya geçer.
- Hareketi azalt açıksa çizgi doğrudan oradadır. WebGL2 gerekmez.

Source: https://liquidglasskit.vercel.app/tr/docs/timeline
