# GlassAttachment

> Bir mesajla ya da soruyla giden dosya veya resim: bir kare ya da satır, yoldayken üstünde bir halka. Bir grupta resim, Lightbox'ta açılır.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

/** A flat picture where you would have a photo. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`

const all = [
  {
    file: { name: 'Harbour in the evening.jpg', size: 2_400_000 },
    alt: 'A harbour in the evening',
    src: picture('<path fill="#f6b38b" d="M0 0h120v90H0z"/><circle cx="84" cy="34" r="10" fill="#fff1c9"/><path fill="#b0607a" d="m0 54 22-20 16 14 20-22 28 28 34-14v20H0z"/><path fill="#2f6f8f" d="M0 58h120v32H0z"/><path fill="#fdf6ea" d="M44 38v26h18c-2-12-9-22-18-26z"/><path fill="#c8402f" d="M30 66h38c-3 6-7 8-11 8H41c-6 0-9-3-11-8z"/>'),
  },
  {
    file: { name: 'The street.png', size: 1_100_000 },
    alt: 'Three houses on a street',
    src: picture('<path fill="#a9d6e5" d="M0 0h120v90H0z"/><path fill="#d9a441" d="M6 36h34v42H6z"/><path fill="#c8553d" d="M40 26h38v52H40z"/><path fill="#588b8b" d="M78 34h36v44H78z"/><path fill="#fdf6ea" d="M13 44h8v10h-8zm14 0h8v10h-8zm20-8h8v10h-8zm15 0h8v10h-8zm22 8h8v10h-8zm15 0h8v10h-8z"/><path fill="#3a2417" d="M18 62h10v16H18zm36-10h11v26H54zm36 12h11v14H90z"/><path fill="#6b7f5a" d="M0 78h120v12H0z"/>'),
  },
  { file: { name: 'Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', size: 312_000 } },
]

// Press a picture: it flies up, and the arrow keys go on to the next one. The cross takes something away,
// and so does Delete: it goes, the rest closes up, and the focus is on what stands there now.
export default function Demo() {
  const [files, setFiles] = useState(all)
  return (
    <div className="flex min-h-36 w-full max-w-md items-center justify-center text-neutral-900 dark:text-white">
      {files.length ? (
        <GlassAttachmentGroup aria-label="Attachments">
          {files.map((one) => (
            <GlassAttachment key={one.file.name} {...one} onRemove={() => setFiles((before) => before.filter((other) => other !== one))} />
          ))}
        </GlassAttachmentGroup>
      ) : (
        <GlassButton size="sm" onClick={() => setFiles(all)}>
          Bring them back
        </GlassButton>
      )}
    </div>
  )
}
```

**Şunun için**

- Birinin yazdığıyla gidecek dosyalar, alanın üstünde.
- Bir mesajdaki resimler ve dosyalar.

**Şunun için değil**

- Dosya seçmek ve bırakmak, listesiyle birlikte: File Upload kullan.
- Bir galeri: kendi düzeninle Lightbox kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/attachment.json
```

> Halka GlassProgressCircle'dır, resimler bir GlassLightbox'ta açılır; bu yüzden Attachment `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. UI SDK'da böyle bir parça yoktur. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

<GlassAttachmentGroup aria-label="Attachments">
  {files.map(({ id, file, status, progress }) => (
    <GlassAttachment
      key={id}
      file={file}
      status={status}
      progress={progress}
      onRetry={() => send(id)}
      onRemove={() => remove(id)}
    />
  ))}
</GlassAttachmentGroup>

<GlassAttachment file={{ size: 2400000, name: 'Map.pdf' }} href="/map.pdf" download />
```

`file`, tarayıcının bir `File`ı ya da sunucunun onun hakkında bildiğidir: `{ name, type, size }`, resmi için `src`. Resim bir karedir, gerisi satır; ikisi de 64 px yüksekliktedir, tek sırada dururlar. Camı yoktur: dosya, sayfada ince beyaz bir plakanın, camın üstünde ise yazının renginde yumuşak bir dolgunun üzerinde durur. Bu yüzden sayfada, cam bir kartta ve bir alanda yerindedir.

`layout="strip"` ile grup, yana kayan ve devamı olan yerde solan tek bir sıradır; bir alanın üstü için: eklenen görünür kılınır. `onRemove` ile köşede bir çarpı durur; alınan yumuşakça gider, kalanlar toplanır, odak artık orada duranda olur.

## Örnekler

### Yolda ve başarısız

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassAttachment, GlassAttachmentGroup, type GlassAttachmentProps } from '@/components/liquid-glass/glass-attachment'

const tower = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 80 80"><path fill="#cfe3ee" d="M0 0h80v80H0z"/><path fill="#7a9bb0" d="m0 60 24-34 16 18 14-22 26 38v20H0z"/><path fill="#6d5a45" d="M33 26h16v54H33z"/><path fill="#4d3f30" d="M31 22h20v6H31zm7 14h6v8h-6z"/></svg>')}`

type File = Pick<GlassAttachmentProps, 'status' | 'progress'>

// Press the one that failed: the ring fills, and when it is full its veil goes. Until anybody knows how far
// it is, the ring runs round.
export default function Demo() {
  const [picture, setPicture] = useState<File>({ status: 'failed' })
  const [table, setTable] = useState<File>({ status: 'failed' })
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearInterval), [])
  const send = (set: (file: File) => void) => {
    let progress = 0
    set({ status: 'uploading', progress })
    const timer = window.setInterval(() => {
      progress = Math.min(1, progress + 0.07)
      set(progress < 1 ? { status: 'uploading', progress } : {})
      if (progress === 1) clearInterval(timer)
    }, 120)
    timers.current.push(timer)
  }
  return (
    <GlassAttachmentGroup aria-label="On their way" className="w-full max-w-lg justify-center text-neutral-900 dark:text-white">
      <GlassAttachment file={{ name: 'Tower in Mestia.jpg' }} src={tower} status="uploading" progress={0.6} />
      <GlassAttachment file={{ name: 'Tower, from the back.jpg' }} src={tower} status="uploading" />
      <GlassAttachment file={{ name: 'Tower at noon.jpg' }} src={tower} {...picture} onRetry={() => send(setPicture)} />
      <GlassAttachment file={{ name: 'The walk.gpx', size: 48_000 }} variant="tile" />
      <GlassAttachment file={{ name: 'Insurance.pdf', size: 860_000 }} status="uploading" progress={0.35} />
      <GlassAttachment file={{ name: 'Who pays for what.xlsx', size: 48_000 }} errorLabel="No signal" {...table} onRetry={() => send(setTable)} />
    </GlassAttachmentGroup>
  )
}
```

`progress` 0'dan 1'e gider; verilmezse halka döner. `status` kaldırılınca halka kapanır ve örtüsü kalkar. Başarısız olanın, `onRetry` varsa bir butonu olur; `errorLabel` nedenini söyleyebilir, satıra sığmazsa tamamını ipucu söyler. Basılınca buton gider, odak dosyasında kalır.

### Bir konuşmada

```tsx
'use client'

import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

/** Flat pictures where you would have photos. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`
const pass = picture('<path fill="#bfe0ea" d="M0 0h120v90H0z"/><circle cx="94" cy="20" r="8" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 58 24-30 16 18 20-32 26 36 14-14 20 24v30H0z"/><path fill="#fff" d="m60 14 9 13-6-1-4 4-5-5-3 3z"/><path fill="#5d8a6b" d="M0 64c30-10 80 8 120-4v30H0z"/>')
const hut = picture('<path fill="#1f2a4d" d="M0 0h120v90H0z"/><path fill="#2c3a66" d="m0 60 30-28 20 16 22-26 48 38v30H0z"/><circle cx="96" cy="18" r="7" fill="#fdf0c8"/><path fill="#16321f" d="M0 68h120v22H0z"/><path fill="#6d4a35" d="M42 50h36v22H42z"/><path fill="#8a3b2c" d="m36 50 24-16 24 16z"/><path fill="#fdf0c8" d="M54 56h12v16H54z"/>')

// The pictures of two messages stand in one Lightbox, put around the whole conversation: press one, and
// the arrow keys go on to the other. The file is a link.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="w-full max-w-md">
        <GlassMessage
          name="Kwame Mensah"
          avatar={<GlassAvatar name="Kwame Mensah" aria-hidden />}
          time="17:20"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_2041.jpg' }} src={pass} alt="The pass, with a little snow" className="h-36 w-48" />
            </GlassAttachmentGroup>
          }
        >
          The pass is behind us.
        </GlassMessage>
        <GlassMessage
          from="me"
          time="17:32"
          status="sent"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_0077.jpg' }} src={hut} alt="The hut at night" size="lg" />
              <GlassAttachment file={{ name: 'Beds for three.pdf', size: 86_000 }} href="#beds" />
            </GlassAttachmentGroup>
          }
        >
          And this is where you sleep
        </GlassMessage>
      </div>
    </GlassLightbox>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/message.json
```

Grup, bir mesajın `attachments`ına girer. Kendi resimleri için bir Lightbox getirir. Bütün konuşmanın çevresine tek bir `GlassLightbox` koy; ok tuşları hepsini dolaşır. Senin verdiğin bir boyut (`className="h-36 w-48"`) kareninkinin yerini alır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `file` | `File \| { name, type?, size? }` | — | Dosya ya da adı, türü ve bayt olarak boyutu. |
| `src` | `string` | — | Resmi, `File`ın kendisinde değilse: sunucundaki resim, bir belgenin ilk sayfası. |
| `alt` | `string` | — | Resim için: ne gösterdiği. Varsayılan: dosyanın adı. |
| `caption` | `ReactNode` | — | Resim için: açıkken altındaki satır. |
| `variant` | `'tile' \| 'row'` | — | Bir kare ya da adı, türü ve boyutuyla bir satır. Varsayılan: resim için kare, dosya için satır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 48, 64 ya da 128 px kareler; 48, 64 ya da 64 px satırlar. |
| `status` | `'uploading' \| 'failed'` | — | Nerede olduğu. Verilmezse yerindedir. |
| `progress` | `number` | — | Ne kadarının geldiği, 0'dan 1'e. Verilmezse halka döner. |
| `href / download` | `string / boolean \| string` | — | Bağlantı olan bir dosya ve kaydedilip kaydedilmeyeceği. |
| `onClick` | `(event) => void` | — | `href` yoksa bir butondur. Gruptaki bir resim o zaman kendiliğinden açılmaz. |
| `onRemove` | `() => void` | — | Onu alır: köşesinde bir çarpı; Delete ve Backspace aynısını yapar. |
| `onRetry` | `() => void` | — | Başarısız olanı yeniden gönderir. |
| `uploadingLabel / errorLabel / retryLabel / removeLabel` | `string` | `'Uploading' / 'Not uploaded' / 'Retry' / 'Remove'` | Kendi getirdiği sözcükler. Sayfanın dilinde yaz. |
| `locale` | `string` | — | Boyutunun ve yüzdesinin dili. Varsayılan: sayfanınki. |
| `GlassAttachmentGroup layout` | `'wrap' \| 'strip'` | `'wrap'` | Gerektiği kadar satır ya da yana kayan tek satır. |
| `GlassAttachmentGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | İçindekilerin boyutu, kendileri vermediğinde. |
| `GlassAttachmentGroup lightbox` | `boolean` | `true` | Bir resme basmanın onu açıp açmadığı. |

## Erişilebilirlik

- Grup bir listedir ve tek bir sekme durağıdır: ok tuşları, Home ve End içindeki bir kontrolden ötekine gider. `aria-label` ile ad ver.
- Kesildiği yerde de dosyanın adı bütün okunur. Halka, dosyanın adını taşıyan bir `progressbar`dır; başarısızlık bir kez söylenir.
- Sonuncusu alınınca odağı ait olduğu yere, altındaki alana koy: grup gitmiştir.
- Hareketi azalt açıksa yalnızca solarlar. Dosya adını gösteren ipucu dışında içinde cam yoktur; WebGL2 olmadan da aynı görünür.

Source: https://liquidglasskit.vercel.app/tr/docs/attachment
