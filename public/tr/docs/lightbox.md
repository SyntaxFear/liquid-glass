# GlassLightbox

> Yakından bakılan resimler. Küçük resmin kendisi ekranın ortasına uçar, arkasındaki sayfa kararır ve bulanıklaşır; geri konunca yerine döner.

```tsx
'use client'

import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo. */
const picture = (width: number, height: number, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`

const trip = [
  {
    alt: 'A road over a mountain pass',
    caption: 'The pass above Kazbegi, an hour before the snow.',
    src: picture(180, 120, '<path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/><path fill="#e9e2d0" d="M70 120c8-10 34-12 34-20s-28-7-28-13 16-6 24-7l3 1c-6 2-16 3-16 6s30 4 30 13-26 12-28 20z"/><path fill="#c8553d" d="M92 95h11v5H92zm2-4h7v4h-7z"/>'),
  },
  {
    alt: 'A red and white lighthouse',
    src: picture(100, 140, '<path fill="#f7c59f" d="M0 0h100v140H0z"/><path fill="#fbe0c3" d="M0 52h100v30H0z"/><path fill="#2f6f8f" d="M0 92h100v48H0z"/><path fill="#4487a5" d="M0 99h100v3H0zm0 12h100v3H0z"/><path fill="#4b3b47" d="M22 140c2-20 12-32 30-32s30 14 34 32z"/><path fill="#fff" d="M43 44h16l6 66H37z"/><path fill="#c8402f" d="m41.700 58 18.600 0 1.300 14H40.400zM39 86h24l1.400 14H37.800z"/><path fill="#2b2b33" d="M40 40h22v5H40z"/><path fill="#fff4d2" d="M45 29h12v11H45z"/><path fill="#c8402f" d="m43 29 8-9 8 9z"/><path fill="#fff" d="M74 30c4-5 8-3 9 0 2-3 6-4 8 0-4-1-7 0-8 3-2-3-5-4-9-3z"/>'),
  },
  {
    alt: 'Three houses on a street',
    caption: 'Lunch was in the red one.',
    src: picture(160, 120, '<path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/>'),
  },
  {
    alt: 'A tent under the stars',
    caption: 'No signal until Sunday.',
    src: picture(120, 120, '<path fill="#1f2a4d" d="M0 0h120v120H0z"/><path fill="#2c3a66" d="m0 78 26-30 18 18 24-32 26 34 26-20v72H0z"/><circle cx="92" cy="24" r="9" fill="#fdf0c8"/><circle cx="96" cy="21" r="8" fill="#1f2a4d"/><path fill="#fdf0c8" d="M18 18h2v2h-2zm22 10h2v2h-2zm18-16h2v2h-2zm14 20h2v2h-2zm-42-2h1v1h-1zm76 14h2v2h-2zM8 38h2v2H8z"/><path fill="#16321f" d="M0 88h120v32H0z"/><path fill="#e7a13a" d="m60 60 30 38H30z"/><path fill="#b9762a" d="m60 60 30 38H72z"/><path fill="#fdf0c8" d="m56 74 9 24H48z"/>'),
  },
  {
    alt: 'Fruit on a market stall',
    src: picture(160, 110, '<path fill="#f3ead7" d="M0 0h160v110H0z"/><path fill="#c8553d" d="M0 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#fff" d="M20 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#8a5a1c" d="M8 76h144v34H8z"/><path fill="#a8712b" d="M8 76h46v34H8zm98 0h46v34h-46z"/><g fill="#e7863a"><circle cx="20" cy="72" r="8"/><circle cx="35" cy="71" r="8"/><circle cx="28" cy="61" r="8"/></g><g fill="#7a9e3f"><circle cx="68" cy="72" r="8"/><circle cx="83" cy="72" r="8"/><circle cx="76" cy="61" r="8"/><circle cx="96" cy="71" r="7"/></g><g fill="#b83b4b"><circle cx="118" cy="72" r="7"/><circle cx="131" cy="72" r="7"/><circle cx="144" cy="72" r="7"/><circle cx="125" cy="62" r="7"/><circle cx="138" cy="62" r="7"/></g>'),
  },
  {
    alt: 'A boat in a bay, in the evening',
    caption: 'The last evening, from the pier at Batumi.',
    src: picture(200, 110, '<path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fff1c9" d="M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/>'),
  },
]

// Press a picture: it flies up out of its own box while the page goes dark behind it. Swipe or use the
// arrow keys for the next one, zoom with the wheel, two fingers or a double press, and pull it down or
// press Escape to put it back: it flies home to its place, or to the one you went on to.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3">
        {trip.map((shot) => (
          <GlassLightboxImage key={shot.alt} {...shot} className="aspect-square" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

**Şunun için**

- Sayfada küçük duran ve yakından bakmaya değen resimler: bir galeri, bir ürün, bir gönderi.
- Sayfadan ayrılmadan bir dizi resmi gezmek.
- Sayfanın üstünde oynayan bir video (`video`).

**Şunun için değil**

- Bir resmin iki hali: Compare Slider kullan.
- Resmin görünecek kısmını seçmek: Image Cropper kullan.
- Sayfanın üstünde yazı, form ya da soru: Dialog kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lightbox.json
```

> Üst katman, etkisizleşen sayfa, odak ve Escape UI SDK'nın Dialog'undan gelir; bu yüzden Lightbox `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

<GlassLightbox>
  <div className="grid grid-cols-3 gap-2">
    {photos.map((photo) => (
      <GlassLightboxImage
        key={photo.id}
        src={photo.large}
        thumbnail={photo.small}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        caption={photo.caption}
        className="aspect-square"
      />
    ))}
  </div>
</GlassLightbox>
```

Resimler GlassLightbox'ın içinde, kendi düzeninde, istediğin yerde durur ve sayfadaki sırayla gezilir. Sonraki için kaydır ya da bir ok tuşuna bas; iki parmak, tekerlek ya da çift basış yakınlaştırır; kenarı ya da son yakınlığı aşınca resim biraz esner ve geri gelir. Aşağı çek, yanına bas ya da Escape'e bas: yerine, geçtiğin resmin küçük haline uçar; o da görünür alana getirilir. Kontroller resmin üstünde berrak camdan butonlardır; üç saniye hiçbir şey kıpırdamazsa kaybolurlar.

`thumbnail` ile sayfa yalnızca küçük dosyayı yükler; büyüğü açılınca indirilir, o ana kadar yerinde küçüğü uçar ve durur. Küçük resim başka bir biçimde kesilmişse büyüğün `width` ve `height` değerlerini ver.

## Örnekler

### Birçoğundan birkaçı, indirme butonuyla

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Download04Icon, Link01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage, type GlassLightboxPicture } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo: a chair, in the colours it is sold in. */
const chair = (wall: string, floor: string, seat: string, side: string, wood: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 150 120"><path fill="${wall}" d="M0 0h150v120H0z"/><path fill="${floor}" d="M0 88h150v32H0z"/><path fill="${wood}" d="m46 78-6 32h5l8-32zm52 0 8 32h5l-6-32zM56 78l-2 20h4l3-20zm34 0 3 20h4l-2-20z"/><path fill="${seat}" d="M48 22c0-6 4-9 10-9h34c6 0 10 3 10 9l3 42H45z"/><path fill="${side}" d="M36 48c6-2 11 1 12 8l1 10h52l1-10c1-7 6-10 12-8l-5 28c-1 5-4 8-9 8H50c-5 0-8-3-9-8z"/></svg>`,
  )}`

const views = [
  { alt: 'The chair in red', caption: 'Brick, in wool.', src: chair('#e9e2d6', '#cdbfa8', '#c8553d', '#a9442f', '#6b4a2b') },
  { alt: 'The chair in green', caption: 'Moss, in wool.', src: chair('#e4e8dd', '#c3c9b2', '#5d8a6b', '#47705a', '#6b4a2b') },
  { alt: 'The chair in yellow', caption: 'Straw, in linen.', src: chair('#dfe6ea', '#b9c6cc', '#d9a441', '#b9862c', '#4a3524') },
  { alt: 'The chair in blue', caption: 'Dusk, in linen.', src: chair('#efe3dc', '#d4beb1', '#3f6f9f', '#315a83', '#8a5a1c') },
  { alt: 'The chair in dark grey', caption: 'Slate, in wool.', src: chair('#e6e6e8', '#c5c5ca', '#4a4d57', '#393b44', '#8a5a1c') },
]

/** What stands beside Close, for the picture that is open. */
function Actions({ src, alt }: GlassLightboxPicture) {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    await navigator.clipboard.writeText(`https://example.com/chair#${alt.split(' ').at(-1)}`)
    setCopied(src)
  }
  return (
    <>
      <GlassLightboxAction label="Copy link" onClick={copy}>
        <HugeiconsIcon icon={copied === src ? Tick02Icon : Link01Icon} />
      </GlassLightboxAction>
      <GlassLightboxAction label="Download" asChild>
        <a href={src} download={`${alt}.svg`}>
          <HugeiconsIcon icon={Download04Icon} />
        </a>
      </GlassLightboxAction>
    </>
  )
}

// Three of five pictures stand on the page. The third has a number over it, and the two after it have no
// place of their own: go on to them, close, and they sink away where they are instead of flying home.
export default function Demo() {
  return (
    <GlassLightbox actions={(picture) => <Actions {...picture} />}>
      <div className="grid w-full max-w-md grid-cols-3 grid-rows-2 gap-2">
        <GlassLightboxImage {...views[0]} className="col-span-2 row-span-2 aspect-square" />
        <GlassLightboxImage {...views[1]} />
        <GlassLightboxImage {...views[2]}>
          <img src={views[2].src} alt={views[2].alt} className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/55 text-lg backdrop-blur-md font-semibold text-white">+{views.length - 3}</span>
        </GlassLightboxImage>
        {views.slice(3).map((view) => (
          <GlassLightboxImage key={view.alt} {...view} className="hidden" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`actions` kapatma butonunun yanında durur; her biri bir `GlassLightboxAction`'dır ve bir fonksiyona o an açık olan resim verilir. Küçük resim, içinde bir `<img>` olan herhangi bir şey olabilir (`children`); sayfada yeri olmayan bir resim de (`className="hidden"`) dizinin parçasıdır.

### Bir video

```tsx
'use client'

import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const SEA = '<path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 30h160v28H0z"/><circle cx="118" cy="34" r="10" fill="#fff1c9"/>'
const BOAT = '<path fill="#fdf6ea" d="M62 28v30h20c-2-14-10-25-20-30zm-3 7v23H46c1-10 6-18 13-23z"/><path fill="#c8402f" d="M42 61h46c-3 7-8 9-12 9H52c-5 0-9-4-10-9z"/>'
const WAVES = '<path fill="#2f6f8f" d="M-20 64c10-4 10 4 20 0s10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0v40H-20z"/>'

/** The still: a flat picture where you would have the first frame. */
const still = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90">${SEA}${BOAT}${WAVES}</svg>`)}`

/** Where you would have `<video src="/boat.mp4" controls autoPlay />`: the same picture, moving. */
function Player() {
  const [plays, setPlays] = useState(true)
  const state = plays ? '' : '[animation-play-state:paused]!'
  return (
    <div className="relative overflow-hidden">
      <style>{'@keyframes boat{50%{transform:translateY(3px) rotate(3deg)}}@keyframes waves{to{transform:translateX(20px)}}'}</style>
      <svg viewBox="0 0 160 90" aria-label="A boat on the waves" role="img" className="size-full">
        <g dangerouslySetInnerHTML={{ __html: SEA }} />
        <g className={`origin-[64px_66px] motion-safe:[animation:boat_3s_ease-in-out_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: BOAT }} />
        <g className={`motion-safe:[animation:waves_2.4s_linear_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: WAVES }} />
      </svg>
      <GlassLightboxAction label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute! bottom-3 left-3">
        <Glyph key={String(plays)} name={plays ? 'pause' : 'play'} />
      </GlassLightboxAction>
    </div>
  )
}

// The thumbnail is a still. It flies up like any picture, and the player takes its place once it has
// landed; closed, the still flies home. The controls go away after three seconds, the player stays.
export default function Demo() {
  return (
    <GlassLightbox label="Video">
      <GlassLightboxImage src={still} alt="A boat on the waves" caption="Off Batumi, twelve seconds." video={<Player />} className="aspect-video w-full max-w-sm" />
    </GlassLightbox>
  )
}
```

`video`, bir `<video>` ya da kendi oynatıcındır: resim yerine oturunca onun yerini alır, resim de kapağıdır. Oynatıcının kontrolleri kendinde kalır: kaydırma, altındaki 72 px dışında her yerden başlar (Firefox yerel oynatıcıya her basışı kendine saklar: orada butonlar ve tuşlar sonrakine geçirir).

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassLightbox open / defaultOpen / onOpenChange` | `boolean / boolean / (open, details) => void` | — | Dialog'daki gibi. Resim aşağı çekildiyse neden `swipe`'tır. |
| `GlassLightbox index / defaultIndex / onIndexChange` | `number / number / (index: number) => void` | `0` | Sayfadaki sırayla hangi resmin açık olduğu. |
| `GlassLightbox actions` | `ReactNode \| (({ src, alt, index }) => ReactNode)` | — | Kapatma butonunun yanında: GlassLightboxAction'lar. |
| `GlassLightbox strip` | `boolean` | `true` | Birden çok resim varsa alttaki küçük resim sırası. |
| `GlassLightbox maxZoom` | `number` | `4` | Ne kadar yakınlaştığı: 1, resmin tamamının ekranda olmasıdır. |
| `GlassLightbox dim` | `number` | `0.72` | Sayfanın ne kadar karardığı (0–1). Üstünde beyaz yazı durur: 0.6'nın üstünde tut. |
| `GlassLightbox label` | `string` | `'Pictures'` | Ekran okuyucunun bütünü için söylediği. |
| `GlassLightbox countLabel` | `(position: number, count: number) => string` | — | Kaçıncı resim olduğu; üstte görünür ve okunur. Varsayılan `2 of 6`. |
| `GlassLightbox closeLabel / previousLabel / nextLabel` | `string` | `'Close' / 'Previous' / 'Next'` | Butonların adları, sayfanın dilinde. |
| `GlassLightbox loadingLabel / errorLabel` | `string` | `'Loading' / 'This picture cannot be shown'` | Büyük bir resim yoldayken ve gösterilemeyen bir resmin yerinde; sayfada da. |
| `GlassLightbox className` | `string` | — | Sayfanın üstünde açılanda. |
| `GlassLightboxImage src` | `string` | — | Resim, elindeki en büyük haliyle. |
| `GlassLightboxImage alt` | `string` | — | Ne gösterdiği. Küçük resim bu adda bir butondur. |
| `GlassLightboxImage thumbnail` | `string` | `src` | Sayfa için daha küçük bir dosya. |
| `GlassLightboxImage caption` | `ReactNode` | — | Açık resmin altında bir iki satır. Uzunu kayar. |
| `GlassLightboxImage width / height` | `number` | — | Büyük resmin kendi boyutu: gelmeden önceki biçimi. |
| `GlassLightboxImage video` | `ReactNode` | — | Resmin yerini alan bir `<video>` ya da oynatıcı. Yakınlaştırılmaz. |
| `GlassLightboxImage children` | `ReactNode` | — | Sayfada düz `<img>` yerine duran. Resim, içindeki ilk `<img>`'den uçar. |
| `GlassLightboxImage className` | `string` | — | Küçük resimde: boyutu (`aspect-square`, `h-40`) ve köşeleri (varsayılan `rounded-2xl`). |
| `GlassLightboxAction label` | `string` | — | Adı. Gerisi GlassButton'ındır: `onClick`, bağlantı için `asChild`, `icon`. |

## Erişilebilirlik

- Bir `dialog`: arkasındaki sayfa etkisizdir, odak içinde kalır ve en son açık olan resmin küçük haline döner. Her yeni resim numarasıyla okunur.
- Elle yapılan her şeyin bir tuşu vardır: ← ve → (sağdan sola yazılan sayfada ters döner), Home ve End, yakınlaştırmak için + ve −, tamamı için 0. Yakınken ok tuşları resmi kaydırır, Page Up ve Page Down sonrakine geçer.
- Kontroller klavye ya da işaretçi üzerlerindeyken kaybolmaz; bir dokunuş onları geri getirir.
- Hareketi azalt açıksa resimler durdukları yerde belirir ve solar. WebGL2 yoksa butonlar buzludur ve resmi CSS hareket ettirir.

Source: https://liquidglasskit.vercel.app/tr/docs/lightbox
