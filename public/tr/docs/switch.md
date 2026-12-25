# Switch

> Topuzu rayı geçerken berrak bir merceğe şişen aç/kapa anahtarı.

```tsx
'use client'

import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'

export default function Demo() {
  const [on, setOn] = useState(true)
  return <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
}
```

**Şunun için**

- Hemen etkili olan bir ayar: Wi-Fi, bildirimler, koyu mod.

**Şunun için değil**

- Sonradan formla kaydedilen bir seçim: Checkbox kullan.
- İkiden fazla durum: Tabs kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/switch.json
```

## Kullanım

```tsx
import { Switch } from '@/components/liquid-glass/controls/Switch'

const [on, setOn] = useState(false)

<Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
```

Dokununca çevrilir; ya da topuzu tutup karşıya sürükle. Slider gibi UI SDK gerektirir.

## Örnekler

### Renkler

```tsx
import { Switch } from '@/components/liquid-glass/controls/Switch'

// `color` is the track while on. Without it the switch is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-5">
      <Switch label="Blue" checked />
      <Switch label="Green" color="#34c759" checked />
      <Switch label="Orange" color="#ff9500" checked />
      <Switch label="Pink" color="#ff2d55" checked />
    </div>
  )
}
```

`color` açıkken rayın rengidir; verilmezse anahtar kitin mavisidir. Topuz beyaz kalır. `onChange` vermezsen anahtar, `checked` ile başlayıp kendi durumunu tutar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | Açık ya da kapalı. |
| `onChange` | `(checked: boolean) => void` | — | Yeni durumla çağrılır. Sakla ve geri ver: almadığın değer gösterilmez. |
| `label` | `string` | `'Notifications'` | Anahtarın yanındaki metin; boş dize yalnız anahtarı bırakır. |
| `description` | `string` | — | Etiketin altında ikinci, daha sessiz bir satır. |
| `name` | `string` | — | Çevresindeki formla bu adla gönderilir. |
| `required` | `boolean` | `false` | Açık olmadan form gönderilmez; bunu söyler ve sallanır. |
| `labelSide` | `'left' \| 'right'` | `'right'` | Etiketin hangi yanda durduğu. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ray yüksekliği 22, 28 ya da 36 px. |
| `color` | `string` | `'#3291FF'` | Açıkken rayın rengi: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `theme` | `'light' \| 'dark'` | — | Bu anahtar için sayfa temasını ezer. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `lensScale` | `number` | `1.55` | Yolculuk eden merceğin duran topuza göre boyutu. |
| `refraction / knobBounce` | `number` | `26 / 0.3` | Merceğin rayı ne kadar büktüğü; topuzun ne kadar taştığı. |

## Erişilebilirlik

- `aria-checked` taşıyan bir `<button role="switch">`: Space ve Enter çevirir.
- `label`, butona bağlı gerçek bir `<label>` öğesidir.
- Hareketi azalt açıksa topuz doğrudan yer değiştirir.
- WebGL2 yoksa beyaz topuzlu düz bir raydır.

Source: https://liquidglasskit.vercel.app/tr/docs/switch
