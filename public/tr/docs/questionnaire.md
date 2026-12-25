# GlassQuestionnaire

> Tek bir cam kartın üstünde, teker teker birkaç soru. Bir yanıta ya da numarasına bas; cam boyutunu alırken sonraki soru kayarak gelir.

```tsx
'use client'

import { GlassQuestionnaire, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const questions: GlassQuestion[] = [
  {
    id: 'who',
    title: 'Who is coming along?',
    required: true,
    options: [
      { value: 'one', label: 'Just me' },
      { value: 'two', label: 'Two of us' },
      { value: 'family', label: 'A family', description: 'Rooms next to each other, dinner at seven' },
    ],
    other: true,
  },
  {
    id: 'likes',
    type: 'multiple',
    title: 'What should there be time for?',
    description: 'As many as you like.',
    options: [
      { value: 'walks', label: 'Long walks' },
      { value: 'food', label: 'Good food' },
      { value: 'old', label: 'Old towns' },
      { value: 'nothing', label: 'Nothing at all' },
    ],
  },
  { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'One thing', maxLabel: 'Every hour' },
  { id: 'more', type: 'text', title: 'Anything we should know?', placeholder: 'A knee, a birthday, a fear of boats' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the answers. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1200))

// Press an answer, or its number once you have pressed the card: the question slides away, and the glass
// takes the size of the next one. Where several can be chosen, Next or Enter goes on. At the end all the
// answers stand on the card; press one to change it, and Next brings you back. Behind it, only the Press
// demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line,
// fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-start justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassQuestionnaire aria-label="About your trip" questions={questions} onComplete={send} />
    </div>
  )
}
```

**Şunun için**

- Devam etmeden önce bir şeyi bilmesi gereken bir asistan.
- Birinin ilk gününde üç ila altı soru: ne için geldiği, nasıl sevdiği.

**Şunun için değil**

- İnsanların belgelerden doldurduğu ya da içinde gidip geldiği şeyler: Form kullan.
- İçinde kendi alanların olan, daha uzun bir işin adımları: Stepper kullan.
- Tek bir evet ya da hayır: Popconfirm ya da Dialog kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/questionnaire.json
```

> Seçeneklerin ve alanın davranışı (tek sekme durağı ve ok tuşları, kutular, ARIA) UI SDK'nın Radio Group, Checkbox Group ve Textarea'sından gelir; bu yüzden Questionnaire `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'

<GlassQuestionnaire
  aria-label="About your trip"
  questions={[
    { id: 'who', title: 'Who is coming?', required: true, other: true, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }] },
    { id: 'likes', type: 'multiple', title: 'What do you like?', options: [{ value: 'walks', label: 'Long walks' }, { value: 'food', label: 'Good food' }] },
    { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'Slow', maxLabel: 'Full' },
    { id: 'more', type: 'text', title: 'Anything else?' },
  ]}
  onComplete={(answers) => plan(answers)} // { who: 'two', likes: ['food'], pace: 3, more: null }
/>
```

Yanıtlar, her soru için `id`'siyle bir kaydı olan bir nesnedir: seçeneğin değeri ya da Other'ın yanına yazılan sözcükler, `multiple` için bir dizi, `scale` için bir sayı, atlanan içinse `null`. Tek yanıt seçilebiliyorsa ona basmak, seçildiği görülür görülmez kendiliğinden devam eder; `autoAdvance={false}` bunu Next'e bırakır. Göndermek hep ayrı bir basıştır. `onComplete`'ten bir Promise döndür, buton o sonuçlanana kadar meşgul görünür; sonra kart, söylenenlerin kaydı olarak kalır.

## Örnekler

### Bir konuşmanın içinde tek soru

```tsx
'use client'

import { useState } from 'react'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassQuestionnaire, type GlassAnswers, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const question: GlassQuestion = {
  id: 'when',
  title: 'Which weekend do you mean?',
  description: 'The jeep is free on two of them.',
  options: [
    { value: 'the 10th', label: '10 and 11 April' },
    { value: 'the 24th', label: '24 and 25 April', description: 'Snow is likely above 2,000 m' },
  ],
  other: true,
}

// An assistant that needs to know one thing before it goes on. With one question there is no progress and
// no list of answers at the end: choose, and Done sends it. Skip is an answer too (`null`). The card stays
// as a record of what was said, and the assistant goes on under it.
export default function Demo() {
  const [answers, setAnswers] = useState<GlassAnswers>()
  return (
    <div className="flex min-h-[28rem] w-full max-w-[28rem] flex-col gap-4 text-[15px] leading-5.5 text-neutral-900 dark:text-white">
      <GlassMessage from="me">Book the jeep for the weekend in April</GlassMessage>
      <GlassQuestionnaire aria-label="One question" questions={[question]} labels={{ summary: 'You said', skipped: 'Either is fine' }} onComplete={setAnswers} />
      {answers && <p className="px-2 transition-opacity duration-200 starting:opacity-0">{answers.when ? `Booked for ${answers.when}. Ana drives, and leaves at six.` : 'I took the 10th: the road is dry by then.'}</p>}
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

Tek soruda ilerleme çizgisi ve göndermeden önceki yanıt listesi olmaz. Kartın bütün sözcükleri `labels` içindedir; yazmadıkların İngilizce kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `questions` | `GlassQuestion[]` | — | Sorular, sırasıyla. Her birinin bir `id`'si, bir `title`'ı ve `type`'ının gerektirdikleri vardır. |
| `onComplete` | `(answers) => unknown` | — | Bütün yanıtlarla çalışır, sorularının `id`'siyle. Bir Promise butonu meşgul tutar; başarısız olursa yeniden basılabilir. |
| `defaultAnswers` | `GlassAnswers` | — | Başladığı yanıtlar. |
| `onAnswersChange` | `(answers) => void` | — | Bir yanıt her değiştiğinde o ana kadarkilerin hepsiyle çalışır: yarı yolda kaydetmek için. |
| `autoAdvance` | `boolean` | `true` | Tek yanıt seçilebilen yerde bir yanıta ya da numarasına basmak devam eder. |
| `summary` | `boolean` | — | Son sorudan sonra, gönderilmeden önce bütün yanıtlar; birine basınca ona dönülür. Varsayılan: birden çok soru varsa. |
| `disabled` | `boolean` | `false` | Artık yanıtlanamaz ve soluktur. |
| `labels` | `Partial<GlassQuestionnaireLabels>` | — | Sözcükleri, sayfanın dilinde: `next`, `back`, `skip`, `done`, `other`, `progress`, `summary`, `change`, `skipped`, `busy`, `failed`. |
| `className` | `string` | — | Kartın üzerinde: genişliği (en çok 28rem), köşeleri (`rounded-*`). |
| `question type` | `'single' \| 'multiple' \| 'text' \| 'scale'` | `'single'` | Seçeneklerden biri, istenen kadarı, bir metin ya da bir ölçekte bir sayı. |
| `question title / description` | `ReactNode` | — | Soru ve neden sorulduğu. |
| `question required` | `boolean` | `false` | Atlanamaz. |
| `question options` | `GlassQuestionOption[]` | — | `single` ve `multiple` için: her birinin bir `value`'su, bir `label`'ı ve gerekirse `description`'ı ya da `disabled`'ı vardır. |
| `question other` | `boolean` | `false` | İçinde kendi yanıtını yazacak bir alan olan bir seçenek daha. |
| `question placeholder` | `string` | — | `text` için: boş alanda duran yazı. |
| `question min / max` | `number` | `1 / 5` | `scale` için: ilk ve son sayı, en çok on bir tane. |
| `question minLabel / maxLabel` | `string` | — | `scale` için: uçlarının ne anlama geldiği. |

## Erişilebilirlik

- Odak karttayken 1'den 9'a kadar olan tuşlar seçer (ölçekte 0, varsa 0'ı, yoksa 10'u seçer), Enter devam eder. Bir metinde Enter devam eder, Shift+Enter yeni satır açar.
- Ok tuşları ve ekran okuyucudan gelen bir basış seçer ve kalır: istenmeden hiçbir şey ilerlemez. Other'ın üstünde hemen yazılabilir: ilk harf onun alanına gider.
- Odak sonraki soruya birlikte gider; seçenekler adını sorudan, açıklamasını nerede olunduğundan alır: "2 of 4".
- Hareketi azalt açıksa sorular solar, hiçbir şey kaymaz; WebGL2 yoksa düz, buzlu bir karttır.

Source: https://liquidglasskit.vercel.app/tr/docs/questionnaire
