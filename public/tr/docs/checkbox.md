# Checkbox

> Berrak bir cam kapağın altındaki onay kutusu: kutu ve işareti hep merceğin içinden görünür.

```tsx
'use client'

import { useState } from 'react'

import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

export default function Demo() {
  const [remember, setRemember] = useState(true)
  return (
    <div className="flex flex-col gap-4">
      <Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
      <Checkbox label="Circle" shape="circle" checked={false} />
    </div>
  )
}
```

**Şunun için**

- Bir listede ya da formda istediğin kadar öğe seçmek.
- Sonradan gönderilecek bir şeyi onaylamak.

**Şunun için değil**

- Hemen etkili olan bir ayar: Switch kullan.
- Birkaç seçenekten biri: Radio Group kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/checkbox.json
```

## Kullanım

```tsx
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

const [remember, setRemember] = useState(true)

<Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
```

Cam kapak yalnız basılıyken değil, dururken de oradadır. Slider gibi UI SDK gerektirir.

## Örnekler

### Renkler

```tsx
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

// `color` is the box while checked. Without it the checkbox is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-5">
      <Checkbox label="Blue" />
      <Checkbox label="Green" color="#34c759" />
      <Checkbox label="Orange" color="#ff9500" />
      <Checkbox label="Pink" color="#ff2d55" />
    </div>
  )
}
```

`color` işaretliyken kutunun rengidir; verilmezse onay kutusu kitin mavisidir. İşaret beyaz kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `checked` | `boolean` | `true` | İşaretli ya da değil. |
| `onChange` | `(checked: boolean) => void` | — | Yeni durumla çağrılır. Sakla ve geri ver: almadığın değer gösterilmez. |
| `label` | `string` | `'Remember this device'` | Kutunun yanındaki metin; boş dize yalnız kutuyu bırakır. |
| `description` | `string` | — | Etiketin altında ikinci, daha sessiz bir satır. |
| `name` | `string` | — | Çevresindeki formla bu adla gönderilir. |
| `required` | `boolean` | `false` | İşaretlenmeden form gönderilmez; bunu söyler ve sallanır. |
| `shape` | `'rounded' \| 'circle'` | `'rounded'` | Köşeleri yuvarlak kare ya da daire. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Kutu boyutu 18, 22 ya da 28 px. |
| `color` | `string` | `'#3291FF'` | İşaretliyken kutunun rengi: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `theme` | `'light' \| 'dark'` | — | Bu onay kutusu için sayfa temasını ezer. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `swell` | `number` | `1.18` | Kapağın basılıyken ne kadar büyüdüğü. |

## Erişilebilirlik

- `aria-checked` taşıyan bir `<button role="checkbox">`: Space ile işaretlenir.
- `label`, butona bağlı gerçek bir `<label>` öğesidir.
- Hareketi azalt açıksa işaret ve kapak yaysız değişir.
- WebGL2 yoksa işaretiyle düz bir kutudur.

Source: https://liquidglasskit.vercel.app/tr/docs/checkbox
