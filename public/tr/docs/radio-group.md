# RadioGroup

> Hepsi göz önünde duran birkaç seçenekten tek bir yanıt. Her seçenek, berrak bir cam kapağın altındaki yuvarlak bir yuvadır; birini seçince noktası büyüyerek gelir, öncekininki gider.

```tsx
'use client'

import { useState } from 'react'

import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

export default function Demo() {
  const [plan, setPlan] = useState('pro')
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onChange={setPlan}
      options={[
        { value: 'free', label: 'Free', description: 'For personal projects' },
        { value: 'pro', label: 'Pro', description: 'For a small team' },
        { value: 'studio', label: 'Studio', description: 'For everyone you work with' },
      ]}
    />
  )
}
```

**Şunun için**

- İki ila altı seçenekten, seçmeden önce okunmaya değer tek bir yanıt.
- Formla birlikte gönderilen bir seçim: plan, teslimat, ödeme yolu.

**Şunun için değil**

- İstenen sayıda yanıt: Checkbox kullan.
- Yanındaki görünümü hemen değiştirmek: Tabs kullan.
- Uzun bir liste ya da ona yer olmaması: Select kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radio-group.json
```

## Kullanım

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

const [plan, setPlan] = useState('pro')

<RadioGroup
  label="Plan"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'free', label: 'Free', description: 'For personal projects' },
    { value: 'pro', label: 'Pro', description: 'For a small team' },
  ]}
/>
```

Checkbox gibi UI SDK gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`); kurulum komutu onu, bileşenin yazıldığı tam sürümle ekler.

## Örnekler

### Yan yana ve renkli

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

// Short answers stand in a row; `color` is the chosen one's well. Without it the group is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-7">
      <RadioGroup
        label="Repeat"
        direction="horizontal"
        color="#34c759"
        value="weekly"
        options={[
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
      />
      <RadioGroup
        label="Delivery"
        direction="horizontal"
        color="#ff9500"
        value="standard"
        options={[
          { value: 'standard', label: 'Standard' },
          { value: 'express', label: 'Express' },
          { value: 'pickup', label: 'Pickup', disabled: true },
        ]}
      />
    </div>
  )
}
```

Kısa yanıtlar `direction="horizontal"` ile yan yana durur. `color` seçili olanın yuvasını boyar; nokta beyaz kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value, label, description?, disabled? }[]` | — | Yanıtlar, okuma sırasıyla. |
| `value` | `string` | `the first option` | Seçili yanıtın değeri; hiçbir yanıtta olmayan bir değer (`""`) hiçbirini seçmez. |
| `onChange` | `(value: string) => void` | — | Yeni değerle çağrılır. Sakla ve geri ver: almadığın değer gösterilmez. |
| `label` | `string` | — | Grubun adı, yanıtların üstünde. Yoksa gruba `ariaLabel` ile ad ver. |
| `ariaLabel` | `string` | — | `label` yoksa grubun ekran okuyucudaki adı. |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Alt alta ya da yan yana. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Yuva boyutu 18, 22 ya da 28 px; Checkbox'ınkiler gibi. |
| `color` | `string` | `'#3291FF'` | Seçili yanıtın yuvası: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `name` | `string` | — | Değeri çevresindeki formla bu adla gönderir. |
| `required` | `boolean` | `false` | Bir yanıt seçilmeden form gönderilmez; bunu söyler ve sallanır. `value=""` ile başla, yoksa ilki seçilidir. |
| `disabled` | `boolean` | `false` | Bütün yanıtları kapatır; bir seçeneğin kendi `disabled`'ı yalnız onu kapatır. |
| `swell` | `number` | `1.18` | Basılıyken kapağın ne kadar şiştiği. |
| `theme` | `'light' \| 'dark'` | — | Yalnız bunun için sayfanın temasını geçersiz kılar. |

## Erişilebilirlik

- Adını etiketinden alan, tek sekme durağı olan bir `radiogroup`; ok tuşları yanıtlar arasında gezer ve seçer.
- Her yanıt, adını metninden, açıklamasını ikinci satırından alan bir radyodur; metne basmak da onu seçer.
- Hareketi azalt açıksa nokta doğrudan yerindedir; WebGL2 yoksa yuvalar düz CSS'tir.

Source: https://liquidglasskit.vercel.app/tr/docs/radio-group
