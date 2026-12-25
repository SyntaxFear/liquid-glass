# GlassVoiceInput

> Yazmak yerine söyle: dinlerken bir hapa dönüşen, sesinin ne kadar yüksek olduğunu gösteren ve başladığı yerden gönderen, camdan yuvarlak bir buton.

```tsx
'use client'

import { useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

type Note = { id: number; url: string; duration: number }

// Press the microphone and say something: the button swells over the whole row and shows how loud you are. The
// same place sends it, the cross or Escape throws it away. What you send stands over the field as a player.
// Nothing leaves this page.
export default function Demo() {
  const [notes, setNotes] = useState<Note[]>([])
  const [speaking, setSpeaking] = useState(false)
  return (
    <div className="flex min-h-[15rem] w-88 max-w-full flex-col justify-end gap-2">
      <GlassMessage>Which way is it from the station?</GlassMessage>
      {notes.map(({ id, url, duration }) => (
        <GlassAudioPlayer key={id} src={url} duration={duration} label="Your voice message" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white" />
      ))}
      <div className="mt-2 flex items-center justify-end gap-2">
        {!speaking && <GlassInput aria-label="Message" placeholder="Message" className="min-w-0 flex-1" />}
        <GlassVoiceInput
          className="w-full"
          onOpenChange={setSpeaking}
          onSend={({ blob, duration }) => setNotes((before) => [...before.slice(-1), { id: Date.now(), url: URL.createObjectURL(blob), duration }])}
        />
      </div>
    </div>
  )
}
```

**Şunun için**

- Bir sohbetin alanının yanında sesli mesaj.
- Tarayıcının sözcükleri duyduğu yerde, bir alana yazmak yerine konuşmak (`transcribe`).

**Şunun için değil**

- Kaydedileni çalmak: Audio Player kullan.
- Zaten var olan bir ses dosyası: File Upload kullan.
- Bir şey söylemenin tek yolu olarak: şu an konuşamayanlar için yanında bir alan bırak.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/voice-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Audio Player, Input ve Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/audio-player.json https://liquidglasskit.vercel.app/r/input.json https://liquidglasskit.vercel.app/r/message.json
```

> Kaydı tarayıcının kendisi yapar, kütüphane istemez; ama camı Button'ın dosyasını paylaşır, bu yüzden Voice Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

<GlassVoiceInput
  maxDuration={120}
  onSend={({ blob, duration }) => upload(blob, duration)}
/>
```

Mikrofon basıldığında istenir, daha önce asla; kayıt gönderilir gönderilmez ya da atılır atılmaz yine kapanır. Kayıt, tarayıcının biçiminde bir `Blob`'dur (Chrome'da `audio/webm`, Firefox'ta `audio/ogg`, Safari'de `audio/mp4`): `type`'ını da onunla gönder. Yerini yanında durandan alır: açılacağı genişliği `className` verir, yer açmanı `onOpenChange` söyler. Sayfa https üzerinden sunulmalıdır.

## Örnekler

### Basılı tut, göndermek için bırak

```tsx
'use client'

import { useState } from 'react'

import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Hold the button and speak, and let go to send. Slide along the pill, to where it began, and let go there:
// nothing is sent. A tap leaves it open, with a cross and a button to send, and so do Enter and the space bar.
export default function Demo() {
  const [said, setSaid] = useState('Hold to talk')
  return (
    <div className="flex h-44 w-72 max-w-full flex-col items-center justify-center gap-5">
      <GlassVoiceInput mode="hold" size="lg" maxDuration={60} onSend={({ duration }) => setSaid(`Sent, ${Math.max(1, Math.round(duration))} s`)} onCancel={() => setSaid('Thrown away')} />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{said}</p>
    </div>
  )
}
```

`mode="hold"` ile basılı tutulduğu sürece dinler. Hap boyunca uzağa kaydırıp orada bırakırsan hiçbir şey gönderilmez. Kısa bir dokunuş onu butonlarıyla açık bırakır, klavye de öyle: kimse basılı tutmak zorunda değildir.

### Söylenirken sözcükler

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Press it and say something in English: the words are written into the field while you speak, after what is
// there already, and stay when you send. Thrown away, the field is as it was. Firefox cannot hear words: there
// the field stays empty, and you have the sound alone.
export default function Demo() {
  const [text, setText] = useState('')
  const before = useRef('')
  const add = (words: string) => setText([before.current, words].filter(Boolean).join(' '))
  return (
    <div className="flex w-88 max-w-full flex-col items-end gap-3">
      <GlassTextarea rows={3} maxRows={6} value={text} onValueChange={setText} aria-label="Note" placeholder="Write a note, or say it" className="w-full" />
      <GlassVoiceInput
        transcribe
        lang="en-GB"
        labels={{ record: 'Dictate', send: 'Done' }}
        onOpenChange={(open) => open && (before.current = text)}
        onTranscript={add}
        onSend={(recording) => recording.text && add(recording.text)}
        onCancel={() => setText(before.current)}
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Textarea.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/textarea.json
```

`transcribe` sözcükleri de duyar: `onTranscript` o ana kadarkilerin hepsini, `onSend` ise son halini `text` olarak verir. Bu, tarayıcının kendi konuşma tanımasıdır. Chrome ve Safari'de vardır ve sesi bunun için kendi hizmetlerine gönderebilirler: önemli olduğu yerde bunu söyle. Firefox'ta yoktur; orada `text` boştur, elinde yalnızca ses olur. Güvenebileceğin sözcükler için kaydı kendi hizmetine gönder.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `onSend` | `(recording: { blob, duration, text }) => void` | — | Kaydedilenle çalışır: ses, saniye olarak uzunluğu ve `transcribe` ile sözcükleri. |
| `mode` | `'press' \| 'hold'` | `'press'` | Bir basış başlatır, ikincisi gönderir; ya da basılı tutulduğu sürece dinler. |
| `transcribe` | `boolean` | `false` | Tarayıcı yapabiliyorsa sözcükleri de duyar. |
| `onTranscript` | `(text: string, final: boolean) => void` | — | `transcribe` ile: her yenisi geldiğinde o ana kadar duyulanın hepsi; tarayıcı emin olunca `final`. |
| `lang` | `string` | — | `transcribe` ile: konuşulan dil, `tr-TR` gibi. Varsayılan: sayfanınki. |
| `maxDuration` | `number` | — | Bu kadar saniye sonra dinlemeyi bırakır ve gönderilmeyi bekler. |
| `onOpenChange` | `(open: boolean) => void` | — | Açılırken ve kapanırken çalışır: ona yer açmak için. |
| `onCancel` | `() => void` | — | Bir kayıt atıldığında çalışır. |
| `onProblem` | `(problem: 'denied' \| 'missing' \| 'unsupported') => void` | — | Dinleyemediğinde çalışır. Hap bunu sözcüklerle de söyler. |
| `constraints` | `MediaTrackConstraints` | — | Mikrofondan ne isteneceği, `getUserMedia`'nın aldığı gibi: bir aygıt, gürültü engellemesiz. |
| `mimeType` | `string` | — | Tarayıcı yapabiliyorsa kaydedilecek biçim; yoksa kendisininki. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft`'un kendi camı yoktur: zaten cam olan bir şeyin içi için, Prompt Input'taki gibi. |
| `sendIcon` | `ReactNode` | — | Dinlerken gönderme oku yerine düğmede ne görüneceği. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px, Button ve Input gibi. |
| `disabled` | `boolean` | `false` | Kullanılamaz ve soluktur. Dinlerken kapatılırsa kaydı atar. |
| `labels` | `Partial<GlassVoiceInputLabels>` | — | Sözcükleri, sayfanın dilinde: `record`, `send`, `cancel`, `recording`, `slide`, `letGo`, `denied`, `missing`, `unsupported`. |
| `className` | `string` | — | Camın üzerinde: açıkkenki genişliği (varsayılan `w-72`, `w-full`) ve yeri. |

## Erişilebilirlik

- Enter ya da boşluk başlatır; odağı koruyan aynı buton gönderir. Escape kaydı atar. Çarpı da öyle yapar ve odağı butona geri verir.
- Ekran okuyucuya kaydettiği ve neden kaydedemediği söylenir. Çubuklar yalnızca göz içindir; süre metin olarak oradadır.
- Basılı tutmak ve kaydırmak hiçbir zaman tek yol değildir: bir dokunuş, bir tuş ve iki buton hepsini yapar.
- Hareketi azalt açıksa hemen açılır; ses düzeyini kaç çubuğun yandığı gösterir. WebGL2 yoksa buzlu bir haptır.

Source: https://liquidglasskit.vercel.app/tr/docs/voice-input
