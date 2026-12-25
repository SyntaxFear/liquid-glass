# GlassMessage

> Bir konuşmanın tek sırası: bir arkadaşınki, seninki ya da bir asistanın uzun cevabı. Aynı kişinin mesajları bir dizide birleşir; yolda olan bir cevap sözcük sözcük gelir.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowTurnBackwardIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction, type GlassMessageReaction } from '@/components/liquid-glass/glass-message'

const trip = [
  { id: 1, name: 'Nino Beridze', time: '9:41', text: 'The minibus leaves at seven, from platform 3.' },
  { id: 2, name: 'Nino Beridze', time: '9:41', text: 'By the bakery' },
  { id: 3, from: 'me', time: '9:43', text: 'I have the tickets.' },
  { id: 4, from: 'me', time: '9:43', text: 'And coffee for all of us' },
  { id: 5, name: 'Kwame Mensah', time: '9:44', text: 'Then I bring the bread.' },
] as const

const answers: Record<number, GlassMessageReaction[]> = { 2: [{ emoji: '🥐', count: 2, label: 'Kwame and Mei' }], 4: [{ emoji: '❤️', label: 'Nino' }] }

// Messages by one person join by themselves: one name, one picture, one time. Rest the pointer on one, or
// go to it with Tab, for what can be done with it; on a phone, tap it. The smile opens a bar of glass to
// answer with, and an answer that is there already is given or taken back with a press.
export default function Demo() {
  const [reactions, setReactions] = useState(answers)
  const react = (id: number, emoji: string) =>
    setReactions((all) => {
      const those = all[id] ?? []
      const one = those.find((other) => other.emoji === emoji)
      const count = (one?.count ?? (one ? 1 : 0)) + (one?.mine ? -1 : 1)
      const next = { ...one, emoji, count, mine: !one?.mine }
      return { ...all, [id]: (one ? those.map((other) => (other === one ? next : other)) : [...those, next]).filter((other) => other.count !== 0) }
    })
  return (
    <div className="w-full max-w-md">
      {trip.map(({ id, text, ...message }) => (
        <GlassMessage
          key={id}
          {...message}
          avatar={'name' in message && <GlassAvatar name={message.name} aria-hidden />}
          status={id === 4 ? 'read' : undefined}
          reactions={reactions[id]}
          onReact={(emoji) => react(id, emoji)}
          actions={
            <>
              <GlassMessageAction asChild label="Copy">
                <GlassCopyButton variant="soft" size="sm" iconOnly value={text} />
              </GlassMessageAction>
              <GlassMessageAction label="Reply">
                <HugeiconsIcon icon={ArrowTurnBackwardIcon} />
              </GlassMessageAction>
            </>
          }
        >
          {text}
        </GlassMessage>
      ))}
      <GlassMessage streaming joined={false} name="Mei Chen" avatar={<GlassAvatar name="Mei Chen" aria-hidden />} />
    </div>
  )
}
```

**Şunun için**

- İnsanlar arasında bir sohbet: resimler, saatler, tepkiler ve bir mesajın akıbetiyle.
- Bir asistanın cevapları, yazılırken (`variant="plain"`, `streaming`).
- Bir şeyin altındaki yorum ya da yanıt.

**Şunun için değil**

- İçinde kaydıkları ve en yenisine yetişen kutu: onları bir Message Scroller'a koy.
- Bir gün ya da katılan biri: Marker kullan.
- Uygulamadan gelen ve kendi kendine giden haber: Toast kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar, Copy Button ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/copy-button.json
```

> Tepki çubuğu UI SDK'nın Popover'ında açılır; bu yüzden Message `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. UI SDK'da mesaj yoktur, gerisi kitin kendisinindir. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

<GlassMessage
  name="Ana Beridze"
  avatar={<GlassAvatar name="Ana Beridze" aria-hidden />}
  time="14:02"
  reactions={[{ emoji: '👍', count: 2, mine: true }]}
  onReact={(emoji) => react(emoji)}
  actions={<GlassMessageAction label="Reply" onClick={reply}><ReplyIcon /></GlassMessageAction>}
>
  Are you at the gate?
</GlassMessage>
<GlassMessage from="me" time="14:03" status="read">Two minutes.</GlassMessage>

<GlassMessage variant="plain" streaming={writing}>
  <Markdown>{answer}</Markdown>
</GlassMessage>
```

Her mesaja `name`, `avatar` ve `time` ver. Kardeş olarak art arda duran ve aynı kişiden gelenler kendiliğinden birleşir: ad ilkinin üstünde, resim ve saat sonuncudadır, aralarındaki köşeler küçüktür. `joined` bunu sen söylersin: `false` bir saat sonra yeni bir dizi başlatır; sayfayı sunucu yazıyorsa ve ikiden çok kişi konuşuyorsa ilk görünümü doğru kılar.

`streaming` yolda olan bir mesaj içindir. İçinde henüz bir şey yokken üç noktadır: yazan bir insan ve düşünen bir asistan için. Sonra sözcükleri geldikçe belirir, sonuncunun ardında bir imleç durur. Yerlerini hemen alırlar; yazılmış hiçbir satır bir daha kımıldamaz. Çevrelerine hiçbir şey sarılmaz, bu yüzden bir dize gibi işlenmiş Markdown da gelebilir. Uzun bir konuşmada satırını React'in `memo`suna sar: o zaman yalnızca büyüyen mesaj yeniden çizilir.

## Örnekler

### Yazılan bir cevap

```tsx
'use client'

import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ThumbsDownIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

const answer = `## Two days in Kakheti

Stay in Sighnaghi and leave the car there. The wall is best before nine, when the buses have not come yet.

- Saturday: the wall, then lunch at the market in Bodbe
- Sunday: Gremi, and the cellar at Napareuli

Book the cellar today. It takes twelve people, and it was full on both of the last weekends.`

/** A few lines of Markdown, set as they come. (Yours is a library: react-markdown, marked…) */
function Markdown({ children }: { children: string }) {
  return children.split('\n\n').map((block, i) =>
    block.startsWith('## ') ? (
      <h2 key={i}>{block.slice(3)}</h2>
    ) : block.startsWith('-') ? (
      <ul key={i}>
        {block
          .split('\n')
          .map((line) => line.replace(/^- ?/, ''))
          .map((line, n) => line && <li key={n}>{line}</li>)}
      </ul>
    ) : (
      block && <p key={i}>{block}</p>
    ),
  )
}

// Ask again: three dots while it thinks, then the words come in out of nothing with a caret after the
// last. A line that is written never moves again. The buttons under it have their room from the start, and
// come once it is whole.
export default function Demo() {
  const [length, setLength] = useState(0)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    let at = 0
    let timer = setTimeout(function write() {
      at = Math.min(answer.length, at + 3 + Math.round(Math.random() * 9))
      setLength(at)
      if (at < answer.length) timer = setTimeout(write, 30 + Math.random() * 50)
    }, 1200)
    return () => clearTimeout(timer)
  }, [turn])
  const again = () => {
    setLength(0)
    setTurn((before) => before + 1)
  }
  return (
    <div className="flex min-h-[31rem] w-full max-w-lg flex-col">
      <GlassMessage from="me">Two days in Kakheti, with a car. What would you do?</GlassMessage>
      <GlassMessage
        variant="plain"
        streaming={length < answer.length}
        actions={
          <>
            <GlassMessageAction asChild label="Copy">
              <GlassCopyButton variant="soft" size="sm" iconOnly value={answer} />
            </GlassMessageAction>
            <GlassMessageAction label="Good answer">
              <HugeiconsIcon icon={ThumbsUpIcon} />
            </GlassMessageAction>
            <GlassMessageAction label="Bad answer">
              <HugeiconsIcon icon={ThumbsDownIcon} />
            </GlassMessageAction>
          </>
        }
      >
        {length > 0 && <Markdown>{answer.slice(0, length)}</Markdown>}
      </GlassMessage>
      <GlassButton size="sm" className="mt-auto self-center" onClick={again}>
        Ask again
      </GlassButton>
    </div>
  )
}
```

`variant="plain"` balonsuzdur: cevap bütün genişliği alır ve `GlassProse` olarak düzenlenir. `actions` altında durur; yazılırken yerleri ayrılıdır, sonunda hiçbir şey sıçramaz.

### Gönderiliyor, gönderildi, okundu

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassMessage, type GlassMessageProps } from '@/components/liquid-glass/glass-message'

const sent: { id: number; text: string; status: GlassMessageProps['status']; time?: string }[] = [
  { id: 1, text: 'Landed. The bags took an hour.', status: 'read', time: '18:20' },
  { id: 2, text: 'I am in the taxi now', status: 'sent', time: '18:34' },
  { id: 3, text: 'Is the key still under the blue pot?', status: 'failed' },
]

// The last one was not sent: try again, and the word under it goes from Sending to Sent to Read. What
// failed keeps its word wherever it stands in the run; the others are said once, under the last.
export default function Demo() {
  const [messages, setMessages] = useState(sent)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const send = (id: number) => {
    const set = (status: GlassMessageProps['status'], time?: string) => setMessages((all) => all.map((one) => (one.id === id ? { ...one, status, time } : one)))
    set('sending')
    timers.current = [window.setTimeout(set, 1200, 'sent', '18:41'), window.setTimeout(set, 2800, 'read', '18:42')]
  }
  return (
    <div className="w-full max-w-sm">
      {messages.map(({ id, text, ...message }) => (
        <GlassMessage key={id} from="me" {...message} onRetry={() => send(id)}>
          {text}
        </GlassMessage>
      ))}
    </div>
  )
}
```

`status`, dizinin son mesajının altındaki tek sözcüktür ve harf harf değişir. `failed` ait olduğu mesajda kalır; `onRetry` varsa bir butonla. Bütün sözcükler `labels` içindedir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Söylenen: yazı ya da herhangi bir şey. Bir dizedeki satır sonu korunur. |
| `from` | `'me' \| 'them'` | `'them'` | Kimin olduğu: seninki sonda mavi, onlarınki başta ince beyaz bir plakada. |
| `variant` | `'bubble' \| 'plain'` | `'bubble'` | Balon ya da yeri kadar geniş, balonsuz bir cevap. |
| `name` | `string` | — | Kimin söylediği: dizinin ilkinin üstünde; her biriyle birlikte okunur. |
| `avatar` | `ReactNode` | — | Resimleri, bir `GlassAvatar`: dizinin sonuncusunun yanında. |
| `time` | `ReactNode` | — | Ne zaman, istediğin biçimde: dizinin sonuncusunun altında; ötekilerde işaretçi üstündeyken yanlarında. |
| `status` | `'sending' \| 'sent' \| 'read' \| 'failed'` | — | Seninkinin akıbeti. |
| `onRetry` | `() => void` | — | Gönderilemeyeni yeniden gönderir; verilirse bir buton olur. |
| `streaming` | `boolean` | `false` | Yolda: boşken üç nokta, sonra sözcükleri geldikçe belirir. |
| `attachments` | `ReactNode` | — | Balonun üstündeki dosyalar ve resimler: bir `GlassAttachmentGroup`. `children` yoksa mesaj onlardır ve eylemler onların yanında durur. |
| `reactions` | `{ emoji, count?, mine?, label? }[]` | — | Yanıt olarak verilen emojiler, balonun kenarında. `label` kimler olduğunu söyler. |
| `onReact` | `(emoji: string) => void` | — | Basılan emojiyle çalışır: vermek ya da geri almak için. Verilirse çubuğu açan bir buton olur. |
| `actions` | `ReactNode` | — | Onunla yapılabilecekler: iki üç `GlassMessageAction`; biri (`asChild`) `variant="soft" size="sm" iconOnly` ile bir `GlassCopyButton`'ı sarabilir. |
| `joined` | `boolean` | — | Üsttekinin devamı olup olmadığı. Varsayılan: o da aynı kişidense. |
| `labels` | `Partial<GlassMessageLabels>` | — | Kendi getirdiği sözcükler: `me`, `sending`, `sent`, `read`, `failed`, `retry`, `typing`, `react`. Varsayılan: İngilizce. |
| `bubbleClassName` | `string` | — | Balonun ya da balonsuz olanın yazısının üzerinde: renkleri (`bg-*`, `text-*`), köşeleri. |
| `className` | `string` | — | Bütün satırın üzerinde: dış boşlukları. |
| `GlassMessageAction label` | `string` | — | Butonun ne yaptığı: erişilebilir adı; işaretçi üstünde durunca bir ipucunda da görünür. |
| `GlassMessageAction asChild` | `boolean` | `false` | Onu tek çocuğunun üzerinde çizer: `GlassCopyButton` gibi kendi başına bir buton; adı o zaman aynı ipucunda görünür. |

## Erişilebilirlik

- Her biri, yazarının adını taşıyan bir `article`dır. Tab, kendisiyle bir şey yapılabilenlere ulaşır, bir Tab daha butonlarına; dokunmatik ekranda bir dokunuş aynısını yapar.
- Yoldayken `aria-busy` durumundadır. Bir Message Scroller içinde bir kez, tamamlanınca okunur.
- Mavisinin üstündeki beyaz 4,6:1'dir. Durum bir sözcüktür, asla yalnızca bir renk değil.
- Hareketi azalt açıksa noktalar yalnızca solar, balon açılmaz, hiçbir şey yer değiştirmez. CSS Custom Highlight API'si olmayan bir tarayıcıda sözcükler hemen oradadır.

Source: https://liquidglasskit.vercel.app/tr/docs/message
