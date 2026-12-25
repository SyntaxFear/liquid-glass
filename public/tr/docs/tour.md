# GlassTour

> Yeni bir ekranda gezinti. Gösterilen tek şeyin üstündeki pencere dışında sayfa kararır, yanındaki cam kart onun ne olduğunu söyler. İleri de, ikisi birden sıradakine gitsin.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon, PlusSignIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const trips = [
  { id: 'kazbek', name: 'Kazbek on foot', guide: 'Ana Beridze', when: '9 Jun' },
  { id: 'kakheti', name: 'Wine in Kakheti', guide: 'Mateo Silva', when: '12 Jun' },
  { id: 'batumi', name: 'Tbilisi to Batumi', guide: 'Yuki Tanaka', when: '20 Jun' },
  { id: 'svaneti', name: 'Svaneti towers', guide: 'Kwame Mensah', when: '1 Jul' },
  { id: 'gudauri', name: 'Ski in Gudauri', guide: 'Ingrid Dahl', when: '14 Dec' },
]

const steps: GlassTourStep[] = [
  { title: 'This is your season', content: 'Every trip you lead, in one place. Four things are worth knowing.' },
  { target: '#tour-filters', title: 'Narrow it down', content: 'Press one or more, and only those trips stay in the list.' },
  { target: '#tour-gudauri', title: 'The far ones are below', content: 'The list is in the order of the days. It goes on for as long as you have trips.', side: 'top', padding: 0 },
  { target: '#tour-new', title: 'Plan another', content: 'A name and a day are enough to begin with. The rest can wait.', align: 'end' },
]

// Press "Show me around": the page dims, a card of glass says hello in the middle, and the dim closes
// in. Next, and a window opens over the filters; it travels from thing to thing with the card beside
// it, and scrolls the list on the way to the last trip. ← and → go back and on, Escape ends it.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <GlassPanel className="w-full p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="ps-1 text-[17px] leading-6 font-semibold">Trips</h3>
          <GlassSoftButton id="tour-new">
            <HugeiconsIcon icon={PlusSignIcon} />
            New trip
          </GlassSoftButton>
        </div>
        <GlassChipGroup id="tour-filters" aria-label="Filters" className="mt-3 w-fit">
          <GlassChip defaultPressed>Mine</GlassChip>
          <GlassChip defaultPressed={false}>On foot</GlassChip>
          <GlassChip defaultPressed={false}>Full</GlassChip>
        </GlassChipGroup>
        <GlassScrollArea aria-label="Trips" className="-mx-3 mt-3 h-44">
          <GlassItemGroup variant="bare" aria-label="Trips">
            {trips.map(({ id, name, guide, when }) => (
              <GlassItem key={id} id={`tour-${id}`} size="sm" className="rounded-[14px]" media={<GlassAvatar aria-hidden name={guide} />} title={name} description={guide} meta={when} />
            ))}
          </GlassItemGroup>
        </GlassScrollArea>
      </GlassPanel>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={CompassIcon} />} iconPosition="start" onClick={() => setTouring(true)}>
        Show me around
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} />
    </div>
  )
}
```

**Şunun için**

- İlk bakışta anlaşılmayan üç ila beş şeyi olan bir ekrana ilk ziyaret.
- Yardım menüsündeki "Bana etrafı göster" ya da yenilenen tasarımda yeri değişenler.

**Şunun için değil**

- Gösterilecek tek bir şey: Popover kullan.
- Parçalara bölünmüş bir form ya da satın alma: Stepper kullan.
- Daha açık bir etiketin kendi başına söyleyeceğini açıklamak: etiketi değiştir.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tour.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar, Chip, Item, Scroll Area ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/chip.json https://liquidglasskit.vercel.app/r/item.json https://liquidglasskit.vercel.app/r/scroll-area.json
```

> Kartın davranışı (en üst katman, odak, Escape ve ARIA) UI SDK'nın Dialog'undan gelir; bu yüzden Tour `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTour } from '@/components/liquid-glass/glass-tour'

<GlassTour
  storageKey="tour-2026"
  steps={[
    { title: 'Welcome aboard', content: 'Three things, half a minute.' },
    { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
    { target: '#filters', title: 'Narrow it down', side: 'right' },
    { target: '#new-trip', title: 'Your turn', content: 'Press it.', interactive: true },
  ]}
/>
```

`target` bir seçici, bir ref ya da bir fonksiyondur; hedefi olmayan adım ekranın ortasında durur. Pencere, hedefin kendi köşelerini biraz büyüterek alır; görünmeyen bir hedef yolda görünür yere kaydırılır, hem sayfada hem içinde durduğu kutuda. Sayfada olmayan ya da bu ekranda gizli olan bir hedef atlanır ve sayılmaz. Kart hedefin altında ya da verdiğin `side`'da durur, yer yoksa başka bir yana geçer; sayfa kaysa da pencere boyutu değişse de hedefinin yanında kalır.

`storageKey` ile tur ilk seferinde kendiliğinden açılır; bitirilince ya da atlanınca o tarayıcıda bir daha açılmaz. Yeni bir ad yeni bir tur gösterir. Hedeflerinden hiçbirini bulamayan tur görülmüş sayılmaz: onu hedefler sayfadayken çiz. Vermezsen `open` ve `onOpenChange` ile kendin aç.

## Örnekler

### Gösterilen şeye basınca devam etmek

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { QUIET } from '@/components/liquid-glass/glass-parts'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const steps: GlassTourStep[] = [
  { target: '#tour-day', title: 'Choose a day', content: 'Press one: it works while it is shown.', interactive: true },
  { target: '#tour-seats', title: 'Seats on that day', content: 'They came with the day. Before it was chosen there was nothing here to show.' },
]
const days = [
  { id: 'fri', name: 'Fri', date: 9, seats: 6 },
  { id: 'sat', name: 'Sat', date: 10, seats: 2 },
  { id: 'sun', name: 'Sun', date: 11, seats: 9 },
]

// The step is kept here (`step`), so the tour can wait for the thing itself: with `interactive` the days
// can be pressed through the window, or reached with Tab, and a press on one goes on to its seats. They
// are not on the page until then, and a step about something that is not there is not counted: before a
// day is chosen the tour is one step long.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  const [step, setStep] = useState(0)
  const [day, setDay] = useState<string | null>(null)
  const seats = days.find(({ id }) => id === day)?.seats
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8 pb-20">
      <GlassPanel className="flex h-44 w-full flex-col items-start gap-4 p-4">
        <h3 className="ps-1 text-[17px] leading-6 font-semibold">Wine in Kakheti</h3>
        <GlassToggleGroup
          id="tour-day"
          aria-label="Day"
          deselectable={false}
          value={day}
          onValueChange={(next) => {
            setDay(next)
            if (touring && step === 0) setStep(1)
          }}
        >
          {days.map(({ id, name, date }) => (
            <GlassToggleGroupItem key={id} value={id}>
              {`${name} ${date}`}
            </GlassToggleGroupItem>
          ))}
        </GlassToggleGroup>
        {seats && (
          <p id="tour-seats" className={`rounded-full px-1 text-sm ${QUIET}`}>
            {seats} seats left, $140 each
          </p>
        )}
      </GlassPanel>
      <GlassButton
        size="lg"
        icon={<HugeiconsIcon icon={CompassIcon} />}
        iconPosition="start"
        onClick={() => {
          setDay(null)
          setTouring(true)
        }}
      >
        How do I book?
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} step={step} onStepChange={setStep} />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Toggle Group.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json
```

`interactive` ile hedef gösterilirken çalışır, hem işaretçiyle hem Tab ile; başka hiçbir şey çalışmaz. `step`'i kendin tut, tur gösterilen şeye basılınca devam etsin. Sayfaya ancak o zaman gelen şey, o andan itibaren bir adımdır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `steps` | `GlassTourStep[]` | — | Sırasıyla adımlar. |
| `GlassTourStep target` | `string \| RefObject \| () => Element` | — | Adımın konusu. Verilmezse kart ekranın ortasında durur. |
| `GlassTourStep title` | `ReactNode` | — | Birkaç sözcükle ne olduğu. |
| `GlassTourStep content` | `ReactNode` | — | Bir iki cümleyle ne işe yaradığı. |
| `GlassTourStep side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Kartın hedefin hangi yanında durduğu. Yer yoksa başka bir yana geçer. |
| `GlassTourStep align` | `'start' \| 'center' \| 'end'` | `'center'` | Kartın o yan boyunca hedefle nasıl hizalandığı. |
| `GlassTourStep interactive` | `boolean` | `false` | Hedef gösterilirken kullanılabilir. |
| `GlassTourStep padding` | `number` | `8` | Hedefle pencerenin kenarı arasındaki boşluk, px. |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` | — | Turun açık olup olmadığı: sen tutuyorsan ya da sayfa hazır olunca; ve değişiklik. |
| `step / defaultStep / onStepChange` | `number / (step) => void` | `0` | Kaçıncı adımda olduğu, 0'dan başlayarak, ya da başladığı adım; ve değişiklik. |
| `storageKey` | `string` | — | İlk seferinde kendiliğinden açar ve görüldüğünü bu tarayıcıda bu adla hatırlar. |
| `onFinish` | `() => void` | — | Son adım bitince çalışır; tur atlanınca çalışmaz. |
| `dim` | `number` | `0.4` | Sayfanın pencerenin çevresinde ne kadar karardığı, 0–1. Koyu sayfada 0.6. |
| `nextLabel / previousLabel / skipLabel / doneLabel` | `string` | `'Next' / 'Back' / 'Skip' / 'Done'` | Butonların söyledikleri. Sayfanın dilinde yaz. |
| `countLabel` | `(step, steps) => string` | `'2 of 5'` | Ekran okuyucunun noktalar için söylediği; beş adımdan sonra noktaların yerine yazılır. |
| `className` | `string` | — | Kartın üzerinde: genişliği (varsayılan 22rem) ve köşeleri. |

## Erişilebilirlik

- Başlığıyla adlandırılan, sayfayı bekleten (modal) bir iletişim kutusu. Odak İleri'ye gider ve adımdan adıma orada kalır, her yeni adım söylenir; sonunda odak eski yerine döner.
- → ve ← ileri ve geri gider (sağdan sola yazılan metinde tersine), Escape turu atlar. Kartın içindeki bir alanda oklar imleci oynatır.
- `interactive` bir adımda Tab karttan hedefe gider ve döner.
- Hareketi azalt açıksa ve WebGL2 yoksa hiçbir şey yol almaz: her adım görünür yere kaydırılmış olarak hemen oradadır.

Source: https://liquidglasskit.vercel.app/tr/docs/tour
