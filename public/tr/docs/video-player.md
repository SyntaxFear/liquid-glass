# GlassVideoPlayer

> Kontrolleri tek bir berrak cam hapta duran bir video; cam, arkasından akıp geçen görüntüyü büker. Ortadaki büyük mercek, oynatma başlarken görüntünün içinde erir.

```tsx
'use client'

import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

/** The poster: a flat picture where you would have `/boat.jpg`. */
const poster = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90"><path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 26h160v40H0z"/><circle cx="112" cy="33" r="11" fill="#fff1c9"/><path fill="#b9788a" d="m0 58 18-13 13 8 17-15 22 20z"/><path fill="#8f5f7d" d="m104 58 14-9 12 6 16-12 14 8v10h-56z"/><path fill="#4d93ad" d="M0 57h160v33H0z"/><path fill="#fdf6ea" d="M61 27v30h19c-2-14-9-25-19-30z"/><path fill="#f2d9b8" d="M58 33v24H47c1-11 5-19 11-24z"/><path fill="#c8402f" d="M42 59h42c-3 7-8 9-12 9H53c-5 0-9-4-11-9z"/><path fill="#2f6f8f" d="M0 66h160v24H0z"/><path fill="#8cc3d1" d="M0 79h160v2.6H0z"/><path fill="#235a78" d="M0 85h160v5H0z"/></svg>',
)}`

const vtt = (...lines: string[]) => `data:text/vtt,${encodeURIComponent(['WEBVTT', ...lines].join('\n\n'))}`
const english = vtt('00:01.000 --> 00:04.500\nWe left Batumi a little after six.', '00:05.000 --> 00:08.000\nThe wind was with us,\nall the way along the coast.', '00:08.500 --> 00:11.500\nThat is Kobuleti, over there.')
const turkish = vtt('00:01.000 --> 00:04.500\nBatum\'dan altıyı biraz geçe çıktık.', '00:05.000 --> 00:08.000\nRüzgâr kıyı boyunca\nhep arkamızdaydı.', '00:08.500 --> 00:11.500\nŞu karşıdaki Kobuleti.')

// Play it: the lens in the middle runs out into the picture, and the pill bends the waves as they go by.
// Move along the timeline for the time under the pointer; k, the arrows, m, c and f do the rest. Leave it
// alone and the controls go. On a phone a double tap at a side goes ten seconds.
export default function Demo() {
  return (
    <GlassVideoPlayer src={boat} poster={poster} label="A boat on its way to Kobuleti" className="max-w-2xl">
      <track kind="captions" srcLang="en" label="English" src={english} />
      <track kind="captions" srcLang="tr" label="Türkçe" src={turkish} />
    </GlassVideoPlayer>
  )
}

/** Twelve seconds, where you would have `/boat.mp4`. */
const boat = 'data:video/webm;base64,…'
```

**Şunun için**

- Birinin izlemeye geldiği bir video: altyazısı, hızı ve tam ekranıyla.
- Sonu olmayan bir kamera ya da canlı yayın: zaman çizgisinin yerinde Live yazar.

**Şunun için değil**

- Yazıların arkasında dönen, basılacak bir şeyi olmayan bir video: düz bir `<video muted loop>` kullan.
- Yalnızca ses: Audio Player kullan.
- Art arda bakılacak resimler ve videolar: Lightbox kullan, bunu da onun içine koy.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/video-player.json
```

> Zaman çizgisi, menü ve ipuçları, davranışı UI SDK'dan gelen Slider, Menu ve Tooltip'tir; bu yüzden Video Player `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

<GlassVideoPlayer poster="/walk.jpg" label="A walk along the pier">
  <source src="/walk.webm" type="video/webm" />
  <source src="/walk.mp4" type="video/mp4" />
  <track kind="captions" srcLang="en" label="English" src="/walk.en.vtt" default />
</GlassVideoPlayer>
```

Senin `<source>` ve `<track>` elemanlarınla yerel bir `<video>`'dur; bir videonun her prop'u ona gider. Zaman çizgisi neyin şimdiden geldiğini ve işaretçinin altındaki zamanı gösterir. Oynarken, hiçbir şeyin kımıldamadığı iki buçuk saniyeden sonra kontroller gider. Oynatıcı darsa, sığmayanlar menüye geçer. Bir sayfada aynı anda tek bir oynatıcı duyulur; Audio Player da buna dahildir.

Cam yalnızca sayfanın okuyabildiği bir dosyayı okuyabilir. Başka bir adresten gelen video için `crossOrigin="anonymous"` ekle ve o sunucunun izin vermesini sağla (CORS). Yoksa video yine oynar, kontroller de düz, buzlu görünümünde kalır.

## Örnekler

### Sonu olmayan

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

/** Where you would have a camera: a street at night, drawn on a canvas 24 times a second. */
function street(ctx: CanvasRenderingContext2D, seconds: number) {
  const box = (colour: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = colour
    ctx.fillRect(x, y, w, h)
  }
  box('#24304f', 0, 0, 640, 360)
  for (const [x, height, lit] of [[-10, 210, 2], [96, 268, 5], [214, 176, 1], [330, 244, 4], [470, 296, 3], [586, 200, 6]]) {
    box('#17203a', x, 300 - height, 104, height)
    for (let i = 0; i < 12; i++) box((i * 7 + lit) % 5 < 2 ? '#f7c873' : '#2b3860', x + 14 + (i % 3) * 28, 318 - height + Math.floor(i / 3) * 34, 16, 20)
  }
  box('#39466b', 0, 288, 640, 72)
  for (let i = 0; i < 9; i++) box('#8a96b8', i * 80 + 8, 332, 40, 4)
  const tram = ((seconds * 90) % 1000) - 300
  box('#c8402f', tram, 218, 280, 92)
  box('#fdf6ea', tram, 226, 280, 10)
  for (let i = 0; i < 6; i++) box('#ffe9b0', tram + 14 + i * 44, 244, 32, 30)
  for (const x of [40, 220]) box('#101626', tram + x, 306, 24, 10)
}

// A stream has no end, so there is a word where the timeline would be. Give it to the video as you always do,
// through a `ref`: press play, and the tram goes by under the glass.
export default function Demo() {
  const video = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState('')
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 360
    const ctx = canvas.getContext('2d')
    if (!ctx || !video.current) return
    const draw = () => street(ctx, performance.now() / 1000)
    draw()
    setStill(canvas.toDataURL('image/webp'))
    const timer = setInterval(draw, 1000 / 24)
    const stream = canvas.captureStream(24)
    video.current.srcObject = stream
    return () => {
      clearInterval(timer)
      for (const track of stream.getTracks()) track.stop()
    }
  }, [])
  return <GlassVideoPlayer ref={video} poster={still} label="The corner of Rustaveli and Agmashenebeli" speeds={[]} className="max-w-md rounded-[28px]" />
}
```

`ref`, `<video>`'nun kendisidir: ona bir akış ver (`srcObject`) ya da yayınını oynatan kütüphaneye teslim et. `speeds={[]}` hızları menüden çıkarır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `label` | `string` | — | Videonun ne gösterdiği, birkaç sözcükle: ekran okuyucu için adı. |
| `src` | `string` | — | Dosyanın adresi. Birden çok dosya türü için bunu boş bırak ve `<source>` elemanları ver. |
| `poster` | `string` | — | Oynayana kadar orada duran resim. |
| `children` | `ReactNode` | — | Videonun kendi `<source>` ve `<track>` elemanları. `captions` ve `subtitles` türündeki track'ler gösterilir. |
| `speeds` | `number[]` | `[0.5, 1, 1.25, 1.5, 2]` | Menüdeki hızlar; boş liste onları çıkarır. |
| `color` | `string` | — | Zaman çizgisinin dolu kısmının rengi: hex, rgb() ya da adlı bir renk. Varsayılan: kitin mavisi. |
| `labels` | `Partial<GlassVideoPlayerLabels>` | — | Sözcükleri, sayfanın dilinde: `play`, `pause`, `replay`, `timeline`, `mute`, `unmute`, `volume`, `captions`, `captionsOff`, `options`, `speed`, `pictureInPicture`, `fullscreen`, `exitFullscreen`, `live`, `loading`, `error`. |
| `locale` | `string` | — | Zamanların yazıldığı dil. Varsayılan: sayfanınki. |
| `className` | `string` | — | Tamamında: biçimi (varsayılan `aspect-video`), genişliği, köşeleri (varsayılan `rounded-[32px]`). |
| `…` | `video props` | — | Her yerel video prop'u videoya gider: `autoPlay`, `muted`, `loop`, `preload` (varsayılan `metadata`), `crossOrigin`, `onEnded`, `ref`… |

## Erişilebilirlik

- Klavyeyle, oynatıcının herhangi bir yerinde: k ya da boşluk oynatır ve durdurur, sol ve sağ oklar beş saniye, j ve l on saniye gider, yukarı ve aşağı sestir, m sessiz, c altyazı, f tam ekran. İpuçları bunu söyler.
- Her buton, adıyla birlikte ayrı bir Tab durağıdır. Zaman çizgisi, zamanını sözcüklerle söyleyen bir kaydırıcıdır. Klavye üstlerindeyken ya da menüleri açıkken kontroller kalır.
- Altyazılar görüntünün üstünde, koyu bir zeminde duran yazıdır ve hap gelince yukarı çıkar. Söylenen her şey için ver: altyazısız bir video, duyamayan birine kapalıdır.
- Parmak, bir dokunuşla kontrolleri getirir; iki yandan birine çift dokunuşla on saniye gider. Zaman her dilde soldan akar.
- Hareketi azalt açıksa mercek ve kontroller yalnızca solar. WebGL2 yoksa hap ve mercek buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/video-player
