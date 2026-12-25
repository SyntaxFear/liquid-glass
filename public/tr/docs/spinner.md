# GlassSpinner

> Ne kadar süreceği bilinmeyen iş, küçük hâliyle: yanındaki yazının renginde, sırayla solan sekiz çizgi. Sayfanın tek büyük beklemesi içinse bir halkanın çevresinde koşan cam damla.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph, TONE } from '@/components/liquid-glass/glass-parts'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const files = ['Contract, signed.pdf', 'Kazbegi, day 3.jpg', 'Budget 2027.numbers']

// Eight strokes that fade round beside each file on its way, in the colour of the text; a check takes
// its place. Press the button to send them again.
export default function Demo() {
  const [sent, setSent] = useState(0)
  useEffect(() => {
    if (sent === files.length) return
    const id = setTimeout(() => setSent(sent + 1), sent ? 1400 : 2600)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-7">
      <GlassPanel className="w-full px-4 text-sm font-medium">
        <ul>
          {files.map((name, i) => (
            <li key={name} className="flex h-11 items-center justify-between gap-4 border-b border-current/15 last:border-0">
              <span className="truncate">{name}</span>
              {i < sent ? (
                <span className={TONE.green.text}>
                  <Glyph name="check" className="size-5" />
                  <span className="sr-only">Sent</span>
                </span>
              ) : (
                <GlassSpinner label={`Sending ${name}`} className="opacity-70" />
              )}
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassButton size="sm" onClick={() => setSent(0)}>Send again</GlassButton>
    </div>
  )
}
```

**Şunun için**

- Ne kadar ilerlediğini söyleyemeyen, bir saniye ya da daha uzun bir iş: arama, kaydetme, yüklenen bir satır.
- Açılmakta olan bütün bir sayfa ya da pano: `variant="drop"`, sayfada bir kez.

**Şunun için değil**

- Ne kadar ilerlediğini bilen bir iş ya da bir form boyunca uzun bir bekleme: Progress kullan.
- Meşgul bir buton: Action Button kullan.
- Bir anda biten bir iş: hiçbir şey gösterme ya da `delay` ver.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/spinner.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button ve Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/card.json
```

## Kullanım

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

<GlassSpinner />
<GlassSpinner size="sm" label="Looking for flights" showLabel />
<GlassSpinner delay={400} />
<GlassSpinner variant="drop" label="Opening the board" showLabel />
```

Çizgiler yalnızca CSS'tir ve çevrelerindeki yazının rengini alır; bir yazı rengi sınıfı onları renklendirir. Kendi katmanlarında dönerler ve sayfa meşgulken de dönmeyi sürdürürler. `delay` verirsen ondan hızlı biten iş için hiçbir şey görünmez ve okunmaz; yeri ayrılır, bu yüzden göründüğünde hiçbir şey kaymaz.

## Örnekler

### Boyutlar, renkler ve sözcükler

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// 12 to 32 px, in the colour of the text around it, and beside its words (`showLabel`).
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10 text-neutral-900 dark:text-white">
      <div className="flex items-center gap-8">
        {sizes.map((size) => (
          <GlassSpinner key={size} size={size} />
        ))}
      </div>
      <GlassSpinner size="sm" label="Looking for flights to Tbilisi" showLabel className="text-sm text-neutral-600 dark:text-neutral-400" />
      <GlassSpinner size="sm" label="Taking the payment" showLabel className="text-sm font-medium text-blue-700 dark:text-blue-400" />
    </div>
  )
}
```

### Bir damla

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

// For the one large wait of a page: a droplet of glass runs round the ring, gathers at the top and is
// drawn out as it falls. It bends the ring as it goes.
export default function Demo() {
  return <GlassSpinner variant="drop" size="xl" label="Opening the board" showLabel className="text-sm font-medium text-neutral-900 dark:text-white" />
}
```

Damla kitin camıdır: halkayı ve altındaki sayfayı büker, tepede yavaşlayıp toplanır, dönerken kendi hızıyla uzar. Ekranda olduğu sürece her karede çizilir; bu yüzden bir sayfada bir tane olur.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `variant` | `'strokes' \| 'drop'` | `'strokes'` | Bir yazı, bir alan ya da bir liste satırı için sekiz çizgi; ya da tek bir büyük bekleme için halka üstünde cam bir damla. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 12, 16, 20, 24 ya da 32 px'lik çizgiler; damlanın halkası 32, 48, 64, 80 ya da 96 px'tir. |
| `label` | `string` | `'Loading'` | Ekran okuyucunun söylediği. Sözcükler zaten sayfadaysa boş dize onu kaldırır. |
| `showLabel` | `boolean` | `false` | Etiketi gösterir: çizgilerin yanında, halkanın altında. |
| `delay` | `number` | `0` | Görünmeden önce ne kadar beklediği, ms. |
| `className` | `string` | — | Tamamının üzerinde: bir yazı rengi, etiket için bir yazı boyutu. |

## Erişilebilirlik

- Göründüğünde etiketini söyleyen bir `status`. Neyin beklendiğini yaz: "Uçuşlar aranıyor", "Yükleniyor"dan fazlasını anlatır.
- Hareketi azalt açıksa hiçbir şey dönmez ve koşmaz: çizgiler ve damla durur, yalnızca opaklıkları nefes alır gibi değişir.
- WebGL2 yoksa damla aynı halkada düz, buzlu bir damladır.

Source: https://liquidglasskit.vercel.app/tr/docs/spinner
