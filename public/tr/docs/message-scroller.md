# GlassMessageScroller

> Bir konuşmanın yaşadığı kutu. Sondayken en yenisine yetişir, değilken okuduğunu yerinde tutar.

```tsx
'use client'

import { Fragment, useEffect, useRef, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

type Message = { id: number; day: string; time: string; text: string; name?: string }

const nino = 'Nino Beridze'
const kwame = 'Kwame Mensah'
const days: { day: string; said: [time: string, text: string, name?: string][] }[] = [
  { day: 'Monday', said: [['8:02', 'Who is in for Svaneti, from Friday to Sunday?', nino], ['8:10', 'Me, if I can leave work at noon.', kwame], ['8:31', 'In. I have a tent for three.'], ['8:33', 'No tent. My aunt has a house in Mestia', nino], ['8:33', 'With a stove', nino], ['8:40', 'Then I bring wood, not a tent.']] },
  { day: 'Tuesday', said: [['12:15', 'The pass is open. I called the ranger.', kwame], ['12:16', 'Snow above 2,700 m, so boots.', kwame], ['12:40', 'Boots it is.'], ['19:05', 'There are four seats in the minibus on Friday. Shall I take them?', nino], ['19:06', 'Yes, please.'], ['19:20', 'Take them', kwame]] },
  { day: 'Today', said: [['9:41', 'We have the seats. It leaves at seven, from platform 3.', nino], ['9:41', 'By the bakery', nino], ['9:43', 'I will be there at half past six.'], ['9:44', 'Then I bring the bread.', kwame]] },
]
const all: Message[] = days.flatMap(({ day, said }) => said.map(([time, text, name]) => ({ day, time, text, name }))).map((one, id) => ({ ...one, id }))
const answers = ['Did anybody ask about the dog?', 'She can come. My aunt likes dogs.', 'Has everybody got a torch?', 'I have two.']

// Write something: it lands at the end, and an answer comes. Then scroll up. What you read stays where it is,
// the day stays at the top, older messages are loaded as you get there, and once an answer has come a
// button says so and takes you back.
export default function Demo() {
  const [field] = useState(createInputController)
  const [from, setFrom] = useState(9)
  const [more, setMore] = useState<Message[]>([])
  const [typing, setTyping] = useState(false)
  const messages = [...all.slice(from), ...more]
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const say = (text: string, name?: string) => setMore((before) => [...before, { id: all.length + before.length, day: 'Today', time: '9:45', text, name }])
  const send = (text: string) => {
    if (!text.trim()) return
    say(text.trim())
    field.clear()
    const answer = answers[timers.current.length % 8 >> 1]
    timers.current.push(
      window.setTimeout(setTyping, 700, true),
      window.setTimeout(() => {
        setTyping(false)
        say(answer, nino)
      }, 2400),
    )
  }
  const load = () => new Promise<void>((done) => setTimeout(() => (setFrom((before) => Math.max(0, before - 5)), done()), 700))
  const avatar = (name: string) => <GlassAvatar name={name} aria-hidden />
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {/* A page, with a button of glass over it: flat, and no panel (grey, or their white bubbles would be lines alone) */}
      <GlassMessageScroller aria-label="Trip to Svaneti" onReachStart={from ? load : undefined} className="h-96 sm:h-91 rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]">
        {messages.map(({ id, day, ...message }, i) => (
          <Fragment key={id}>
            {day !== messages[i - 1]?.day && <GlassMarker sticky>{day}</GlassMarker>}
            <GlassMessage from={message.name ? 'them' : 'me'} name={message.name} time={message.time} avatar={message.name && avatar(message.name)}>
              {message.text}
            </GlassMessage>
          </Fragment>
        ))}
        {typing && <GlassMessage key="typing" streaming name={nino} avatar={avatar(nino)} />}
      </GlassMessageScroller>
      <GlassTextarea controller={field} rows={1} maxRows={4} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
```

**Şunun için**

- İnsanlar arasında bir sohbet: yüklenecek eski mesajlar ve her an gelebilecek yenileriyle.
- Bir asistanla konuşma; cevabın satır satır büyüdüğü yer.
- En yeni ucundan okunan bir günlük ya da akış.

**Şunun için değil**

- Başından okunan bir liste: Scroll Area kullan.
- Kutusu olmayan, sayfanın kendisi olan bir konuşma: kaydırmasını tarayıcıya bırak.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message-scroller.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar, Message ve Textarea.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/message.json https://liquidglasskit.vercel.app/r/textarea.json
```

> Kaydırma Scroll Area'nındır, buton bir GlassButton'dır; bu yüzden Message Scroller `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Yeri tutmak, sayaç, günler ve tuşlar kitin kendisinindir. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

<GlassMessageScroller aria-label="Trip to Svaneti" className="h-96" onReachStart={older ? loadOlder : undefined}>
  {messages.map((message) => (
    <Fragment key={message.id}>
      {message.newDay && <GlassMarker sticky>{message.day}</GlassMarker>}
      <GlassMessage from={message.mine ? 'me' : 'them'} name={message.author} time={message.time}>
        {message.text}
      </GlassMessage>
    </Fragment>
  ))}
</GlassMessageScroller>
```

Ona bir yükseklik ver, bir de mesajları, en eskisi başta. Verine değil sayfada olana bakar, bu yüzden ona söylenecek bir şey yoktur: sonuncudan sonra gelen yenidir, ilkinden önce gelen eskidir. Kendi mesajın (`from="me"`) hep sona gider. Bir parmağın altındayken ya da bir yazı seçilirken bekler.

`onReachStart`, en eskiler yaklaşınca çalışır. Bir promise döndür, sonuçlanana dek bir çark döner; aynıları için iki kez sorulmaz. Daha eskisi kalmayınca prop'u verme. Üstüne ne yüklenirse yüklensin, görünen ilk mesaj pikseli pikseline yerinde kalır; kaydırmayı kendisi sabitlemeyen eski Safari'de de.

- Her mesaja hep aynı `key`'i ver. Sunucu cevap verince `key`'i değişen mesajın onun için yenidir: bir daha belirir ve seni sona götürür.
- Bir kutu birden çok konuşma gösteriyorsa, kaydırıcıya konuşmanın kendi `key`'ini ver (`key={chat.id}`); her biri sonundan açılsın.
- Kendi kodundan bir mesaja gitmek için (bir arama sonucu, bir alıntı) öğesinde `scrollIntoView({ block: 'center' })` çağır, `behavior: 'smooth'` olmadan: o sırada yukarıda bir şeyin yüksekliği değişirse yumuşak kaydırma yarıda kalır.

## Örnekler

### Büyüyen bir cevap

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

const questions = [
  { asked: 'Which bread for a three-day walk?', answer: 'Take shotis puri for the first day only: it is hard by the evening.\n\nFor the days after, a dense rye keeps, and does not mind being sat on. Cut it before you leave. A loaf of 800 g is enough for two people, with cheese and walnuts beside it.\n\nWrap it in cloth and not in plastic, or the crust goes soft and the inside goes damp.' },
  { asked: 'And water, up on the pass?', answer: 'There are two springs on the way up, the last one an hour under the pass. After that there is none until the river on the other side, about four hours on.\n\nFill three litres each at the second spring. The river comes from the glacier and is grey with stone: let it stand for ten minutes, then filter it.\n\nIn a dry September the first spring may be gone. Ask at the last house in the village; they know that day by day.' },
]

// Ask: the question goes up, and the answer is kept in view as it is written, line by line, without a jump.
// Scroll up while it writes, and it writes on under you: nothing you read moves, and the button takes you
// back to the end.
export default function Demo() {
  const [asked, setAsked] = useState(1)
  const [length, setLength] = useState(Infinity)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const writes = length < questions[(asked - 1) % 2].answer.length
  const ask = () => {
    const { answer } = questions[asked % 2]
    setAsked(asked + 1)
    setLength(0)
    let at = 0
    const write = () => {
      at += 4 + Math.round(Math.random() * 8)
      setLength(at)
      if (at < answer.length) timer.current = window.setTimeout(write, 40)
    }
    timer.current = window.setTimeout(write, 1000)
  }
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      {/* A page, with a button of glass over it: flat, and no panel */}
      <GlassMessageScroller aria-label="Packing" className="h-96 w-full rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
        {Array.from({ length: asked }, (_, i) => {
          const { asked: question, answer } = questions[i % 2]
          const last = i === asked - 1
          return [
            <GlassMessage key={`${i}-asked`} from="me">
              {question}
            </GlassMessage>,
            <GlassMessage key={`${i}-answer`} variant="plain" name="Guide" streaming={last && writes}>
              {last ? answer.slice(0, length) : answer}
            </GlassMessage>,
          ]
        })}
      </GlassMessageScroller>
      <GlassButton size="sm" onClick={ask} disabled={writes}>
        Ask the next one
      </GlassButton>
    </div>
  )
}
```

Sondayken her yeni satır ötekileri yumuşakça yukarı iter. Tekerleği yukarı çevirmek hemen bırakır; sona dönünce yeniden izler. Bir cevap tamamlanınca yeni sayılır ve okunur.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Konuşma, en eskisi başta: `GlassMessage`, `GlassMarker` ve aralarında senin olan her şey. |
| `aria-label / aria-labelledby` | `string` | — | Konuşmaya ekran okuyucu için ad verir. |
| `onReachStart` | `() => void \| Promise<unknown>` | — | Başa yaklaşınca, eskileri yüklemek için çalışır. Bir promise çarkı döndürür. |
| `newLabel` | `(count: number) => string` | `'3 new messages'` | Yeni bir şey gelince butonun söylediği. |
| `jumpLabel` | `string` | `'Go to the newest'` | Yeni bir şey yokken butonun erişilebilir adı. |
| `loadingLabel` | `string` | `'Loading older messages'` | Eskiler yüklenirken ekran okuyucunun duyduğu. |
| `edges` | `'fade' \| 'blur' \| 'line' \| 'none'` | `'fade'` | Devamı olan bir kenarın nasıl göründüğü, Scroll Area'daki gibi. Yapışkan günler varsa üstteki açıktır; solmasınlar diye. |
| `className` | `string` | — | Kutunun üzerinde: boyutu (`h-96`) ve köşeleri. |
| `contentClassName` | `string` | `'p-4'` | Konuşmanın üzerinde: iç boşluğu. |

## Erişilebilirlik

- Bir `log`dur. Her mesaj, yazarıyla birlikte, tamamlanınca, nazikçe ve bir kez okunur: bir cevap asla sözcük sözcük okunmaz, kendi mesajların da okunmaz.
- Tab en yeni mesaja ulaşır; ↑ ve ↓ birinden ötekine, Home ve End en eskisine ve en yenisine gider. Bir Tab daha o mesajla yapılabileceklere, sonra kutunun dışına çıkar. Kutudan uzun bir mesajı oklar önce kaydırır.
- Buton, yazılan alandan odağı almaz; tuşla basılınca odağı en yeni mesaja verir.
- Hareketi azalt açıksa hemen sondadır ve yeni mesaj yalnızca belirir. WebGL2 yoksa buton düz, buzlu bir butondur.

Source: https://liquidglasskit.vercel.app/tr/docs/message-scroller
