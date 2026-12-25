# RangeSlider

> Cam tutamaklı aralık kaydırıcısı: dururken küçük bir hap, basılı tutunca geniş bir merceğe açılır.

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

export default function Demo() {
  const [brightness, setBrightness] = useState(40)
  return (
    <div className="w-full max-w-sm">
      <RangeSlider label="Brightness" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
    </div>
  )
}
```

**Şunun için**

- Sürekli bir aralıkta değer seçmek: ses, parlaklık, opaklık.

**Şunun için değil**

- Kullanıcının yazması gereken kesin sayılar: Number Input kullan.
- Tek bir eylemi onaylamak: o iş Slide to Confirm'in.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

> Slider, Switch ve Checkbox kendi çizicileriyle, grafik kütüphanesi olmadan düz WebGL2 ile çizilir; davranışlarını (klavye, etiket, formun okuduğu girdi) UI SDK'dan alır: `@ui-sdk/core` ve `@ui-sdk/react`. Kurulum komutu ikisini de ekler; UI SDK beta aşamasında olduğu için bileşenin yazıldığı tam sürümle eklenir.

## Kullanım

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const [volume, setVolume] = useState(60)

<RangeSlider label="Volume" value={volume} onChange={setVolume} />
```

Camı sürükle ya da raya basıp oraya getir. Basılı tutulduğunda hap, altındaki rayı ve dolguyu büken berrak bir merceğe şişer, hızına göre basılıp esner; bırakınca yay gibi küçük hapa döner.

## Örnekler

### Renkler

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

// `color` is the filled part of the track. Without it the slider is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <RangeSlider label="Blue" value={30} />
      <RangeSlider label="Green" color="#34c759" value={45} />
      <RangeSlider label="Orange" color="#ff9500" value={60} />
      <RangeSlider label="Pink" color="#ff2d55" value={75} />
    </div>
  )
}
```

`color` rayın dolu kısmıdır; verilmezse kaydırıcı kitin mavisidir. Tutamak dururken beyaz, basılıyken berrak cam kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `number` | `50` | Geçerli değer. |
| `onChange` | `(value: number) => void` | — | Yeni değerle çağrılır. Sakla ve geri ver: almadığın değer gösterilmez. |
| `min / max / step` | `number` | `0 / 100 / 1` | Aralık ve adımı. |
| `label` | `string` | `'Volume'` | Rayın üstündeki etiket; boş dize gizler. |
| `ariaLabel` | `string` | — | Görünen bir etiket yoksa (`label=""`) ekran okuyucu için adı. |
| `disabled` | `boolean` | `false` | Oynatılamaz ve soluktur. Kapalı bir Field ya da fieldset de bunu yapar. |
| `name` | `string` | — | Değeri, çevresindeki formla bu adla gönderir. |
| `showValue` | `boolean` | `true` | Değeri etiketin yanında gösterir. Basamakları yeni değere tambur üzerinde, değerin gittiği yöne dönerek geçer (GlassCounter, `glass-counter.tsx`). |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Ray yüksekliği 8, 12, 18 ya da 26 px; cam onunla ölçeklenir. Kabı kadar geniştir, en çok 448 px. |
| `startIcon / endIcon` | `IconName \| 'none'` | `'none'` | Rayın iki ucundaki ikonlar. |
| `color` | `string` | `'#3291FF'` | Rayın dolu kısmı: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `theme` | `'light' \| 'dark'` | — | Bu kaydırıcı için sayfa temasını ezer. |
| `restFrost` | `number` | `1` | Dururken tutamak: 1 = beyaz hap, 0 = berrak cam. Basılıyken hep berrak cam. |
| `lensScale` | `number` | `1` | Basılıyken merceğin boyutu: 1 tam mercek; 0,57'ye kadar iner, orada duran tutamaktan daha yüksek olmaz. Optikleri de onunla küçülür. |
| `refraction` | `number` | `37` | Merceğin altındakini ne kadar büktüğü. |
| `dispersion / rimIntensity / magnification` | `number` | `0.12 / 0.55 / 0` | Merceğin renk saçılması, kenar ışığı ve büyütmesi. |
| `motionStretch / motionSmoothing` | `number` | `3 / 30` | Hıza göre basılıp esneme; camın ne kadar sıkı izlediği. |
| `pressSpeed / pressBounce` | `number` | `16 / 0.4` | Merceği açıp kapatan yay. |
| `trackColor` | `string` | — | Dolmayan kısmın rengi: hex, rgb() ya da adlandırılmış bir renk. Varsayılan: kitin grisi. |
| `buffered` | `number` | — | Rayın bu değere kadar ikinci bir katı (bir filmin yüklenen kısmı). Yarı saydam bir `trackColor` ile görünür. |
| `format` | `Intl.NumberFormatOptions \| ((value: number) => string)` | — | Ekran okuyucunun değeri nasıl söylediği: `Intl.NumberFormat` seçenekleri ya da kendi sözlerin (80 için "1 dakika 20 saniye"). |
| `locale` | `string` | — | Değerin dili. Varsayılan olarak sayfanınki. |

## Erişilebilirlik

- İşi yerel bir range girişi yapar: ok tuşları, Home, End ve Page Up / Down; ekran okuyucular değeri okur.
- `label` girişi adlandırır.
- Hareketi azalt açıksa cam yaysız izler.
- WebGL2 yoksa beyaz tutamaklı düz bir raydır.

Source: https://liquidglasskit.vercel.app/tr/docs/slider
