# GlassImageCropper

> Berrak camdan bir çerçevenin altında kaydırılan ve yakınlaştırılan bir resim. Çerçevenin dışında kalan kararır ve bulanıklaşır; içinde kalan, alacağın dosyadır.

```tsx
import { GlassImageCropper } from '@/components/liquid-glass/glass-image-cropper'

/** A flat picture where you would have a photo: a bay in the evening, 1600 by 1200. */
const bay = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 160 120"><path fill="#f6b38b" d="M0 0h160v120H0z"/><path fill="#f9cba0" d="M0 34h160v40H0z"/><circle cx="112" cy="40" r="13" fill="#fff1c9"/><path fill="#b0607a" d="M0 66 26 40l18 17 20-24 30 33 22-15 44 22v20H0z"/><path fill="#7b3f5e" d="M0 78 20 62l24 14 28-18 26 20z"/><path fill="#2f6f8f" d="M0 74h160v46H0z"/><path fill="#3f86a6" d="M0 82h160v5H0zm0 14h160v4H0z"/><path fill="#fff1c9" d="M96 78h32v2H96zm5 6h22v2h-22zm-3 7h28v2H98z"/><path fill="#fdf6ea" d="M52 56v32h20C70 74 62 62 52 56zM49 64v24H36c1-10 6-19 13-24z"/><path fill="#c8402f" d="M32 91h46c-3 7-8 9-12 9H42c-5 0-9-4-10-9z"/><path fill="#fff" d="M10 70h6v6h-6zm9-3h5v9h-5zm8 4h6v5h-6z"/><path fill="#c8402f" d="m9 70 4-4 4 4zm9-3 3.500-4 3.500 4zm8 4 4-3 4 3z"/></svg>`,
)}`

// Drag the picture under the frame, and past its edge: it gives, and comes back when it is let go. Two
// fingers or the slider zoom it, and the wheel too once you have pressed the picture: until then the wheel
// scrolls the page. A grid of thirds is there while it moves. Pull a side of the frame: once it is let go
// it fills the stage again. The two buttons turn and mirror the picture.
export default function Demo() {
  return <GlassImageCropper src={bay} alt="A boat in a bay, in the evening" />
}
```

**Şunun için**

- Bir yere sığması gereken resim: bir avatar, bir kapak, bir kart.
- File Upload'ın hemen ardından, resim gönderilmeden önce.

**Şunun için değil**

- Dosyayı sayfaya almak: File Upload kullan.
- Bir resme yakından bakmak: Lightbox kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/image-cropper.json
```

> Durum (resmin kendi pikselleriyle kırpma), tuşlar ve ARIA UI SDK'nın Image Cropper'ından gelir; bu yüzden Image Cropper `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında, bu parçası deneysel olarak işaretli ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

const cropper = useRef<GlassImageCropperHandle>(null)

<GlassImageCropper ref={cropper} src={file} alt="Your picture" aspect={1} shape="round" />
<GlassButton
  onClick={async () => {
    const picture = await cropper.current?.getCropped({ type: 'image/webp', quality: 0.9, width: 512 })
    if (picture) await send(picture)
  }}
>
  Save
</GlassButton>
```

Resmi sürükle, iki parmakla, tekerlekle ya da kaydırıcıyla yakınlaştır, iki butonla döndür ya da aynala. Sayfa içinde tekerlek, odak kırpıcıdayken (içine bir kez basmak yeter) ya da Ctrl veya Cmd basılıyken yakınlaştırır; o zamana kadar sayfa kayar. Dialog içinde her zaman yakınlaştırır. Kenarını aşınca seni giderek daha az, en çok yarım çerçeve kadar izler ve bırakınca geri gelir; çerçeve hiçbir zaman boş kalmaz. Bir şey hareket ederken üçte birlik bir ızgara görünür. `src`, File Upload'ın verdiği bir File ya da bir adrestir; başka bir siteden gelen resim okunmasına izin vermelidir (CORS), yoksa hiçbir tarayıcı kesilmesine izin vermez.

## Örnekler

### Çerçevenin biçimi

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** A flat picture where you would have a photo: a street with three houses, 1600 by 1200. */
const street = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 160 120"><path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/></svg>',
)}`

const frames = [
  { value: 'free', label: 'Free' },
  { value: '1', label: '1:1' },
  { value: '4/3', label: '4:3' },
  { value: '16/9', label: '16:9' },
] as const
type Frame = (typeof frames)[number]['value']
const aspect = { free: 'free', '1': 1, '4/3': 4 / 3, '16/9': 16 / 9 } as const

// Another shape, and the frame goes over to it with the picture in it. Cut writes what is in the frame
// as a file of its own, 800 px wide here, and it stands beside the button.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [frame, setFrame] = useState<Frame>('16/9')
  const [cut, setCut] = useState<{ url: string; size: string }>()
  useEffect(() => () => void (cut && URL.revokeObjectURL(cut.url)), [cut])
  return (
    <div className="flex w-96 max-w-full flex-col items-center gap-5">
      <GlassTabs aria-label="Frame" options={frames} value={frame} onValueChange={setFrame} />
      <GlassImageCropper ref={cropper} src={street} alt="A street with three houses" aspect={aspect[frame]} className="w-full" />
      <div className="flex h-14 items-center gap-4">
        <GlassButton
          onClick={async () => {
            const file = await cropper.current?.getCropped({ type: 'image/jpeg', quality: 0.9, width: 800 })
            if (file) setCut({ url: URL.createObjectURL(file), size: `${Math.round(file.size / 1000)} kB` })
          }}
        >
          Cut
        </GlassButton>
        {cut && (
          <>
            <img src={cut.url} alt="What was in the frame" className="h-14 max-w-32 rounded-[10px] object-contain" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">{cut.size}</span>
          </>
        )}
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

`aspect`, çerçevenin genişliğinin yüksekliğine oranıdır. `free` ile kenarları ve köşeleri çekilebilir; bırakınca çerçeve, içinde resmin aynı kısmıyla sahneyi yeniden doldurur. `getCropped` istediğin genişlikte ayrı bir dosya yazar.

### Dialog içinde bir avatar

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

/** A flat portrait where you would have a photo: a guide on a hill, 1200 by 900. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90"><path fill="#f2c14e" d="M0 0h120v90H0z"/><path fill="#e0a93b" d="M0 60 34 34l24 18 26-26 36 30v34H0z"/><path fill="#7a9e7e" d="M0 74c30-10 80-12 120-2v18H0z"/><path fill="#3b2417" d="M64 40c0-11 5-16 12-16s13 5 13 16v17H64z"/><path fill="#f1c9a5" d="M71 47h10v10H71z"/><ellipse cx="76.500" cy="40" rx="9" ry="11" fill="#f1c9a5"/><path fill="#3b2417" d="M67 39c0-9 4-13 10-13s10 4 10 13c-3-1-5-4-5-6-4 3-10 3-15 6z"/><path fill="#2f6f8f" d="M56 90c0-20 6-31 15-33 2 3 8 3 10 0 10 2 16 13 16 33z"/></svg>',
)}`

// Choose a picture, or drop one on the round well: the dialog opens with it, and what you save is what
// was in the frame. × puts the first one back. Without a picture of your own, press Crop.
// UI SDK keeps the dialog open while `action` cuts the picture.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState<string | File>(portrait)
  const [picture, setPicture] = useState<File[]>([])
  return (
    <div className="flex flex-col items-center gap-5">
      <GlassFileUpload
        variant="avatar"
        size="lg"
        src={portrait}
        value={picture}
        onValueChange={([file]) => {
          setSource(file ?? portrait)
          if (file) setOpen(true)
          else setPicture([])
        }}
      >
        Change your picture
      </GlassFileUpload>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger>Crop</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Your Picture</GlassDialogTitle>
          {/* As far from the pane's edge as its buttons are, and corners that run along the pane's. */}
          <GlassImageCropper ref={cropper} src={source} shape="round" minWidth={128} className="-mx-2 w-auto" stageClassName="rounded-[24px]" />
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              action={async () => {
                const file = await cropper.current?.getCropped({ type: 'image/webp', width: 512 })
                if (file) setPicture([file])
              }}
            >
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Dialog ve File Upload.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json https://liquidglasskit.vercel.app/r/file-upload.json
```

File Upload resmi verir, Dialog onunla açılır ve Save, dosya yazılana kadar dialog'u açık tutar. Kaydırıcı ve butonlar sahnede, resmin üstünde durur; böylece panelin camının üstünde camdan bir şey olmaz. Alçak bir pencerede, yan tutulan bir telefonda, sahne kendiliğinden kısalır; başlık ve butonlar görünür kalır. Kendi verdiğin yüksekliği (`stageClassName`) sığdırmak sana kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `src` | `string \| Blob` | — | Resim: bir File, bir Blob ya da bir adres. |
| `alt` | `string` | — | Ne gösterdiği, ekran okuyucu için. |
| `aspect` | `number \| 'free'` | `'free'` | Çerçevenin genişliğinin yüksekliğine oranı (`1`, `4 / 3`, `16 / 9`) ya da `free`. Yuvarlak olan hep 1'dir. |
| `shape` | `'rect' \| 'round'` | `'rect'` | Avatar için `round`. |
| `ref getCropped` | `({ type?, quality?, width? }) => Promise<File>` | — | Çerçevenin içindeki, bir dosya olarak: `type` varsayılan `image/png`, `width` ise resmin orada sahip olduğu piksel sayısıdır. Yuvarlak olanın köşeleri saydamdır; JPEG ise kareyi korur. |
| `crop / defaultCrop` | `{ x, y, width, height, rotation?, flipX?, flipY? }` | — | Resmin kendi pikselleriyle kırpma; sen tutuyorsan ya da başladığı. Varsayılan: çerçevenin alabildiği kadarı. |
| `onCropChange` | `(crop, details) => void` | — | Kırpma her değiştiğinde ve resim geldiğinde çalışır. |
| `maxZoom` | `number` | `4` | Ne kadar yakınlaştığı: 1, çerçevenin resimden alabildiği en büyük kısımdır. |
| `minWidth` | `number` | `1` | Çerçevenin genişliğini doldurabilecek en az piksel; küçük bir resim fazla büyütülmez. |
| `controls` | `boolean` | `true` | Sahnenin altındaki kaydırıcı ve iki buton. |
| `controller` | `ImageCropperController` | — | `createImageCropperController()` ile: her yerden `rotate`, `flip`, `setZoom`, `setCrop` ve `getCrop`; kendi kontrollerin için. |
| `disabled` | `boolean` | `false` | Hiçbir şey değiştirilemez. |
| `cropLabel / zoomLabel / rotateLabel / flipLabel` | `string` | `'Crop' / 'Zoom' / 'Rotate' / 'Flip'` | Ekran okuyucunun çerçeve, kaydırıcı ve iki buton için söyledikleri; butonlarınki bir ipucunda da görünür. |
| `edgeLabel` | `(edge: 'top' \| 'right' \| 'bottom' \| 'left') => string` | — | Serbest çerçevenin kenarları için aynısı. Varsayılan `Top edge`… |
| `positionLabel` | `(crop) => string` | — | Çerçevenin nerede olduğu için söylediği. Varsayılan `600 by 600 pixels, at 120, 40`. |
| `loadingLabel / errorLabel` | `string` | `'Loading' / 'This picture cannot be shown'` | Resim yoldayken ve gösterilemeyen bir resmin yerinde. |
| `className` | `string` | — | Tamamının üzerinde: genişliği (varsayılan 24rem). |
| `stageClassName` | `string` | — | Sahnenin üzerinde: yüksekliği (varsayılan `aspect-square`, alçak pencerede daha kısa; ya da `h-80`, `aspect-video`) ve köşeleri (`rounded-*`). |

## Erişilebilirlik

- Çerçeve, `Crop` adlı bir kaydırıcıdır: ok tuşları altındaki resmi kaydırır (Shift ile on kat), + ve − yakınlaştırır, R döndürür, Shift ile R geri döndürür. Kırpmanın ne kadar büyük ve nerede olduğunu söyler.
- Serbest çerçevenin her kenarı ok tuşlarıyla hareket eden ayrı bir kaydırıcıdır; köşeler yalnızca işaretçi için kısayoldur.
- Sürüklerken Escape her şeyi geri alır ve çevresindeki dialog'u açık bırakır.
- Hareketi azalt açıksa her şey yeni yerine hemen geçer; WebGL2 yoksa çerçeve düz, soluk bir kenardır.

Source: https://liquidglasskit.vercel.app/tr/docs/image-cropper
