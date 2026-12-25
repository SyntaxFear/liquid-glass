# GlassAudioPlayer

> Bir sesli mesaj ya da bir şarkı: bir buton ve bir sıra çubuk olarak çizilmiş sesin kendisi. Yeri bir damla gösterir; çubuklar boyunca sürüklenirken bir merceğe dönüşür.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

/** Where you would have a recording: a murmur with no words in it, as loud as the digits say, written into a WAV file. */
function murmur(syllables: string) {
  const rate = 8000
  const each = 0.21
  const size = Math.floor(syllables.length * each * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  let turn = 0
  for (let i = 0; i < size; i++) {
    const at = i / rate / each
    const loud = Number(syllables[Math.floor(at)]) / 9
    turn += (2 * Math.PI * (150 + 45 * loud - 12 * (at % 1))) / rate
    wav.setUint8(44 + i, 128 + 90 * loud * Math.sin(Math.PI * (at % 1)) ** 0.7 * (0.7 * Math.sin(turn) + 0.3 * Math.sin(2 * turn)))
  }
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

// Play one, and then the other: the first one stops. Press on the bars or drag along them: the drop swells
// into a lens, and the sound goes on from where it is let go. The bars are read from the files. The answer lies
// on a blue of its own, so it takes `tone="current"`.
export default function Demo() {
  const [notes, setNotes] = useState({ hers: '', yours: '' })
  useEffect(() => {
    const made = { hers: murmur('0587026430796302574200386740296850037420'), yours: murmur('0476305820694037200') }
    setNotes(made)
    return () => Object.values(made).forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="ps-4 text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, 9:12</p>
      <GlassAudioPlayer src={notes.hers} label="Voice note from Amara" className="rounded-[28px] rounded-es-[6px]" />
      <GlassAudioPlayer src={notes.yours} label="Your answer" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white" />
    </div>
  )
}
```

**Şunun için**

- Sohbette bir sesli mesaj, listede bir kayıt (`compact`).
- Kapağı ve adıyla bir şarkı ya da bölüm; tek başına ya da birçoğundan biri (`card`).

**Şunun için değil**

- Ses kaydetmek: Voice Input kullan.
- Görülecek bir şey de varsa: Video Player kullan.
- Ses düzeyi ya da başka bir değer: Slider ya da Knob kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/audio-player.json
```

> Çubukların tuşları ve ARIA'sı UI SDK'nın Slider'ından gelir; bu yüzden Audio Player `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

<GlassAudioPlayer src="/note.m4a" label="Voice note from Amara" />

<GlassAudioPlayer
  variant="card"
  src={song.src}
  title={song.title}
  artist={song.artist}
  cover={<img src={song.cover} alt="" />}
  onPrevious={previous}
  onNext={next}
  onEnded={next}
/>
```

Çubukların herhangi bir yerine bas ya da onlar boyunca sürükle. Ses elinin altında çalmaya devam eder ve bıraktığın yere gider. Çubuklar, görünür olunca dosyadan okunur; bu, dosyanın tamamını indirir. Uzun bir dosya için (yirmi dakikadan uzunu okunmaz) ya da buna izin vermeyen bir adres için (CORS) çubukları `peaks` ile kendin ver. Bir sayfada aynı anda tek bir oynatıcı duyulur.

`tone="current"`, kendi rengi olan bir balon içindir: çubuklar yazının rengini alır, buton da onun yumuşak bir dolgusudur.

## Örnekler

### Art arda şarkılar

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

/** Where you would have an album: a tune for a music box, a note (or a rest) for every beat, written into a WAV file. */
function tune(notes: number[], beat: number) {
  const rate = 11025
  const size = Math.floor((notes.length * beat + 1.2) * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  const sound = new Float32Array(size)
  notes.forEach((note, n) => {
    const from = Math.floor(n * beat * rate)
    const turn = (2 * Math.PI * 440 * 2 ** ((note - 69) / 12)) / rate
    for (let i = 0; note && from + i < size && i < rate * 1.2; i++) sound[from + i] += Math.sin(turn * i) * Math.exp((-4.5 * i) / rate) * Math.min(1, i / 60) * (n % 4 ? 0.22 : 0.34)
  })
  sound.forEach((value, i) => wav.setUint8(44 + i, 128 + 127 * Math.max(-1, Math.min(1, value))))
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

const songs = [
  { title: 'Night Tram', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { title: 'Rain on Rustaveli', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { title: 'The Long Way Home Along the River', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

// Three songs. Next while one plays, and the next one plays on; at the end of a song it goes on by itself.
// Previous goes back to the beginning of the song first, once it is three seconds in. The speed is one tap.
export default function Demo() {
  const [at, setAt] = useState(0)
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = tune(songs[at].notes, songs[at].beat)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [at])
  const go = (by: number) => setAt((at + by + songs.length) % songs.length)
  const { title, colours } = songs[at]
  return <GlassAudioPlayer variant="card" src={src} title={title} artist="Loma & Co" cover={<Cover colours={colours} />} onPrevious={() => go(-1)} onNext={() => go(1)} onEnded={() => go(1)} />
}
```

Liste senindir: `onNext` ve `onPrevious`, `src`'yi değiştirir; öncekisi çalıyorsa yenisi de çalmaya devam eder. Üç saniyeden sonra Previous önce şarkının başına döner.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `variant` | `'compact' \| 'card'` | `'compact'` | Sohbet ya da liste için tek satır; ya da kapağı ve adıyla bir şarkı. |
| `src` | `string` | — | Dosyanın adresi. Birden çok dosya türü için bunu boş bırak ve `children` olarak `<source>` elemanları ver. |
| `label` | `string` | — | Ekran okuyucunun ona verdiği ad. Varsayılan: düz metinse `title`. |
| `title / artist` | `ReactNode` | — | `card`: adı ve kime ait olduğu. |
| `cover` | `ReactNode` | — | `card`: kareye kesilen bir resim. |
| `onPrevious / onNext` | `() => void` | — | `card`: her biri kendi butonunu gösterir. |
| `peaks` | `number[]` | — | Yol boyunca sesin ne kadar yüksek olduğu: 0'dan 1'e, eşit aralıklı, istediğin kadar. Varsayılan: dosyadan okunur. |
| `duration` | `number` | — | Saniye olarak uzunluğu; dosya kendisi söyleyene kadar gösterilir. |
| `speeds` | `number[]` | `[1, 1.5, 2]` | Hız butonunun sırayla geçtiği hızlar; boş liste onu çıkarır. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral' \| 'current'` | `'blue'` | Çalınmış kısmın ve butonun rengi. |
| `labels` | `Partial<GlassAudioPlayerLabels>` | — | Sözcükleri, sayfanın dilinde: `play`, `pause`, `timeline`, `speed`, `previous`, `next`, `error`. |
| `locale` | `string` | — | Zamanların yazıldığı dil. Varsayılan: sayfanınki. |
| `className` | `string` | — | Tamamında: genişliği (varsayılan 20rem), köşeleri, kendi zeminin ve yazı rengin. |
| `…` | `audio props` | — | Her yerel audio prop'u audio'ya gider: `preload` (varsayılan `metadata`), `loop`, `crossOrigin`, `onPlay`, `onEnded`, `ref`… |

## Erişilebilirlik

- Çubuklar, zamanını sözcüklerle söyleyen bir kaydırıcıdır. Ok tuşları bir saniye; Page Up, Page Down ve Shift ile ok beş saniye gider; bir dakikadan uzun dosyada beş ve otuz. Home ve End uçlara gider.
- Boşluk çubukların üstündeyken, k ise her kontrolden oynatır ve durdurur. Her butonun bir adı vardır; hız butonu hızı da söyler.
- Gelmeyen bir dosya bunu sözcüklerle söyler. Konuşma kaydının yanında metnini de ver.
- Dokunmatik ekranda, yukarı ya da aşağı giden bir parmağın altında sayfa yine kayar. Zaman her dilde soldan akar.
- Hareketi azalt açıksa damla konulduğu yere hemen geçer. WebGL2 yoksa düz bir noktadır, şarkının paneli de buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/audio-player
