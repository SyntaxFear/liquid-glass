# GlassTrace

> Bir asistanın yanıtına giderken yaptıkları: ne düşündüğü, ne aradığı, ne okuduğu, ne çalıştırdığı. Çalışırken açıktır, bitince tek satıra katlanır.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTrace, type GlassSource, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', site: 'caucasus-trekking.com' },
]
const thoughts = 'They want to drive up on Friday. That is late in October, so the pass may already be icy in the morning. I should look at the road first, then at the weather, and only then say when to leave.'

/** What happens, and when it is over (ms after the question). Yours comes from the model. */
const script: { from: number; to: number; running: string; step: GlassTraceStep }[] = [
  { from: 0, to: 3600, running: 'Thinking about the pass', step: { id: 'think', kind: 'think', title: 'Thought about the pass', detail: thoughts } },
  { from: 3600, to: 6000, running: 'Looking for the state of the road', step: { id: 'road', kind: 'search', title: 'Looked for the state of the road', sources } },
  { from: 6000, to: 8000, running: 'Reading 3 pages', step: { id: 'read', kind: 'read', title: 'Read 3 pages' } },
]
const END = 8000

// It runs once by itself: the thoughts are written, the pages are found, and when the answer comes it all
// folds into one line. Press that line, or a step in it, to look again. Touch it while it runs, and it stays
// open at the end. "Ask again" plays it anew.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const from = performance.now()
    const timer = setInterval(() => {
      const now = performance.now() - from
      setAt(now)
      if (now > END) clearInterval(timer)
    }, 100)
    return () => clearInterval(timer)
  }, [turn])
  const steps = script
    .filter(({ from }) => at >= from)
    .map(({ from, to, running, step }): GlassTraceStep => {
      if (at >= to) return step
      const words = thoughts.split(' ')
      return { ...step, title: running, status: 'running', sources: undefined, detail: step.detail && words.slice(0, Math.ceil((words.length * (at - from)) / (to - from - 600))).join(' ') }
    })
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col items-start gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassMessage from="me" className="w-full">
        Can we drive to Kazbek on Friday?
      </GlassMessage>
      <GlassTrace key={turn} running={at < END} steps={steps} />
      {at >= END && (
        <div className="flex flex-col items-start gap-5 transition-opacity duration-200 starting:opacity-0">
          <p>Yes, but not early. The road is open, and the pass is below zero until nine. Leave Tbilisi at eight and you cross it in the sun.</p>
          <GlassButton
            size="sm"
            onClick={() => {
              setAt(0)
              setTurn(turn + 1)
            }}
          >
            Ask again
          </GlassButton>
        </div>
      )}
    </div>
  )
}
```

**Şunun için**

- Düşünen, arayan ya da araç kullanan bir asistanın yanıtının üstünde.
- Bir yanıtta, dayandığı sayfalara götüren numaralar (`GlassCitation`).

**Şunun için değil**

- Bir siparişin ya da bir sayfanın geçmişi: Timeline kullan.
- Birinin kendi atması gereken adımlar: Stepper kullan.
- Hakkında söylenecek bir şey olmayan bir bekleyiş: Spinner ya da Message'ın noktalarını kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/trace.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

> Katlanması Collapsible'dan, kartı Hover Card'dan gelir; ikisi de UI SDK'ya dayanır. Bu yüzden Trace `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTrace } from '@/components/liquid-glass/glass-trace'

<GlassTrace
  running={busy}
  steps={[
    { id: 'think', kind: 'think', title: 'Thought about the pass', duration: 4000, detail: thoughts },
    { id: 'road', kind: 'search', title: 'Searched for the road', duration: 3000, sources },
    { id: 'files', kind: 'read', title: 'Reading 3 files', status: 'running' },
  ]}
/>
```

O an çalışan adımın üstünden bir ışık geçer ve `detail`'i açıktır: düşünceler yazılırken, son dokuz satırıyla okunabilir. Adım bitince ayrıntısı, hepsi bitince de bütünü katlanır. Birinin dokunduğu şey bıraktığı gibi kalır. Süre, sayfada çalıştığı sürece kendiliğinden sayılır; daha önceki bir yanıt için `duration`'ı milisaniye olarak ver. `title`'ı bulunduğu duruma göre yaz: önce Aranıyor, sonra Arandı.

## Örnekler

### Yanıttaki numaralar

```tsx
'use client'

import type { ReactNode } from 'react'

import { GlassCitation, GlassCitations, GlassTraceSources, type GlassSource } from '@/components/liquid-glass/glass-trace'

/** Yours is an `<img>` of the page's favicon. */
const icon = (letter: string, colour: string): ReactNode => <span className={`grid size-full place-items-center text-[10px] leading-none font-bold text-white ${colour}`}>{letter}</span>

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge', icon: icon('G', 'bg-red-700'), excerpt: 'Jvari pass: open for all vehicles. Winter tyres are required above Pasanauri from the first of November.' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge', icon: icon('M', 'bg-sky-700'), excerpt: 'Friday: clear, −2° at sunrise, 9° at noon. Light wind from the north.' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', icon: icon('C', 'bg-emerald-700'), excerpt: 'The last week is quiet: the huts are shut, the village is not. Bring something warm for the evening.' },
]

// Rest the pointer on a number: a card says what stands on that page, and goes along to the next number, or
// to the chips under the answer. A press opens the page. From the keyboard, Tab does the same.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassCitations sources={sources}>
        <p>
          Yes, but not early. The road is open <GlassCitation n={1} />, and the pass is below zero until nine <GlassCitation n={2} />. Leave Tbilisi at eight and you cross it in the sun. The huts are shut by then <GlassCitation n={3} />, so book a room in the village.
        </p>
        <GlassTraceSources />
      </GlassCitations>
    </div>
  )
}
```

Yanıtın çevresine, dayandığı sayfalarla `GlassCitations` koy. `GlassCitation n={1}` metindeki bir numaradır: önce bir kart açan bir bağlantı; hepsi aynı kartı paylaşır. `sources` verilmeyen `GlassTraceSources` aynı sayfaları numaralarıyla sıralar. `icon` bir favicon'un yeridir.

### Bir araca ne verildi

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const call = JSON.stringify({ from: 'Tbilisi', to: 'Stepantsminda', date: '2026-10-30', seats: 3 }, null, 2)

const steps: GlassTraceStep[] = [
  { id: 'think', kind: 'think', title: 'Thought about who drives', duration: 2100, detail: 'Three people and skis: the small car will not do. A van from the station, or a jeep with a driver.' },
  { id: 'vans', kind: 'tool', title: 'find_vans', status: 'failed', duration: 5000, detail: 'The timetable did not answer within 5 seconds.' },
  { id: 'jeeps', kind: 'tool', title: 'find_jeeps', duration: 840, detail: <GlassCodeBlock size="sm" lang="json" code={call} /> },
  { id: 'compare', title: 'Compared 4 offers', duration: 3300 },
]

// What an assistant ran, after the fact, with `defaultOpen`: nothing folds by itself. Press a step for what is
// in it: a thought, or what a tool was given. The one that failed says why without being asked.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassTrace defaultOpen steps={steps} duration={11240} />
      <p>Nino has a jeep with room for three and the skis: 180 ₾ there and back.</p>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Code Block.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-block.json
```

`detail` her şeyi alır: burada bir Code Block. Başarısız olan bir adım bunu sözcüklerle söyler ve nedeni açıktır. `defaultOpen` ile hiçbir şey kendiliğinden katlanmaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassTrace steps` | `GlassTraceStep[]` | — | Yapılanlar, sırasıyla. |
| `GlassTrace running` | `boolean` | — | Hâlâ çalışıyor. Varsayılan: adımlardan biri çalıştığı sürece. |
| `GlassTrace duration` | `number` | — | Hepsinin ne kadar sürdüğü, ms. Verilmezse sayfada çalışırken sayılır. |
| `GlassTrace open / onOpenChange` | `boolean / (open) => void` | — | Adımların görünüp görünmediği, sen tutuyorsan; ve elle ya da kendiliğinden her değişiklik. |
| `GlassTrace defaultOpen` | `boolean` | — | Başta görünüp görünmedikleri; sonra basılana kadar öyle kalır. Varsayılan: çalışırken açık. |
| `GlassTrace locale` | `string` | — | Sürenin dili. Varsayılan: sayfanınki. |
| `GlassTrace labels` | `Partial<GlassTraceLabels>` | — | Sözcükleri, sayfanın dilinde: `working`, `worked(time)`, `steps(count)`, `failed`. |
| `step title` | `ReactNode` | — | Ne yaptığı ya da yapmakta olduğu. |
| `step kind / icon` | `'think' \| 'search' \| 'read' \| 'tool' / ReactNode` | — | İşareti ya da senin bir işaretin. Varsayılan bir nokta. |
| `step status` | `'running' \| 'done' \| 'failed'` | `'done'` | Ne durumda olduğu. |
| `step duration` | `number` | — | Ne kadar sürdüğü, ms. Verilmezse çalışırken sayılır. |
| `step detail` | `ReactNode` | — | Daha fazlası, satırının altında katlı. |
| `step sources` | `GlassSource[]` | — | Bulduğu sayfalar, satırının altında çip olarak. |
| `GlassCitations sources` | `GlassSource[]` | — | Bir yanıtın arkasındaki sayfalar: `title`, `url` ve varsa `site`, `icon`, `excerpt`. İlki 1 numaradır. |
| `GlassCitation n` | `number` | — | Hangisi olduğu, 1'den başlayarak. Sayfası gelmeden önce yalnızca bir numaradır. |
| `GlassCitation label` | `string` | `'Source'` | Ekran okuyucunun numaradan önce söylediği. |
| `GlassTraceSources sources` | `GlassSource[]` | — | Sayfalar. Varsayılan: çevresindeki GlassCitations'ınkiler. |
| `GlassTraceSources max / moreLabel` | `number / (count) => string` | `6` | Kalanı istenmeden önce kaç tanesinin göründüğü ve kalanların butonunun ne dediği. |
| `GlassTraceSources label` | `string` | `'Sources'` | Ekran okuyucunun listeye verdiği ad. |

## Erişilebilirlik

- Açılan her satır, açık olup olmadığını söyleyen bir butondur. Adımlar sıralı bir listedir; başarısız olan bunu yalnızca rengiyle değil, bir sözcükle söyler.
- Ekran okuyucuya asistanın ne yaptığı adım adım söylenir, saniyeler söylenmez.
- Bir alıntı, "Source 2: …" adlı bir bağlantıdır. Kartı klavyeyle de açılır; dokunmatik ekranda bağlantı doğrudan çalışır, yanıtın altındaki listede de aynı sayfalar vardır.
- Hareketi azalt açıksa ışık geçmez, açılan şey hemen oradadır.

Source: https://liquidglasskit.vercel.app/tr/docs/trace
