# Progress

> Berrak bir cam tüpün içindeki ilerleme çubuğu. Dolgusu her yeni değere yaylanır; henüz değer yokken tüpün içinden bir renk parçası geçer.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Press Upload: how long it will take is not known at first, so a stretch of colour runs through
// the tube; then the parts arrive, each one as late as it likes, and the fill springs after them.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 520)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <Progress label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} value={sent ?? 0} indeterminate={sent === null} size="lg" />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
```

**Şunun için**

- Birkaç saniye ya da daha uzun süren ve ne kadar ilerlediğini söyleyen bir iş: yükleme, dışa aktarma.
- Aynı işin, henüz bilmediği hâli: `indeterminate`.

**Şunun için değil**

- Birinin ayarladığı bir değer: Slider kullan.
- Kısa süre meşgul olan bir buton: Action Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/progress.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

## Kullanım

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

<Progress label="Uploading" value={sent} max={total} />
<Progress label="Preparing" indeterminate />
```

Slider gibi UI SDK gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`); kurulum komutu onu, bileşenin yazıldığı tam sürümle ekler.

## Örnekler

### Boyutlar ve renkler

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Three sizes, each in a colour of its own. Without `color` the fill is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress label="Photos" size="sm" value={82} />
      <Progress label="Music" size="md" value={46} color="#ff2d55" />
      <Progress label="Backup" size="lg" value={24} color="#34c759" />
    </div>
  )
}
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number` | `0` | İşin ne kadar ilerlediği, 0 ile `max` arasında. |
| `max` | `number` | `100` | İş bittiğindeki değer. |
| `indeterminate` | `boolean` | `false` | İş sürüyor ama ne kadar ilerlediği bilinmiyor: tüpten bir renk parçası geçer. |
| `label` | `string` | — | Çubuğun adı, başlangıcının üstünde. Yoksa çubuğa `ariaLabel` ile ad ver. |
| `ariaLabel` | `string` | — | `label` yoksa çubuğun ekran okuyucudaki adı. |
| `showValue` | `boolean` | `true` | Sonunun üstünde, dönerek gelen basamaklarla yüzde. |
| `locale` | `string` | — | Yüzdenin dili. Varsayılan olarak sayfanınki. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ray yüksekliği 6, 10 ya da 16 px. Kabı kadar geniştir, en çok 448 px. |
| `color` | `string` | `'#3291FF'` | Dolu kısım: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `tube` | `boolean` | `true` | Rayın çevresindeki cam tüp; `false` rayı yalnız bırakır. |
| `fillBounce` | `number` | `0.15` | Dolgunun yerine oturmadan önce değerini ne kadar geçtiği (0 = hiç). |
| `theme` | `'light' \| 'dark'` | — | Yalnız bunun için sayfanın temasını geçersiz kılar. |

## Erişilebilirlik

- Adını etiketinden alan ve yüzdesini okuyan bir `progressbar`; belirsizken değeri olmadığını söyler.
- Hareketi azalt açıksa dolgu değerini hemen alır, geçen renk parçası ortada durur.
- WebGL2 yoksa aynı ray ve dolgu düz CSS'tir.

Source: https://liquidglasskit.vercel.app/tr/docs/progress
