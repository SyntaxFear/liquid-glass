# GlassField

> Tek bir kontrolün çevresindeki sözcükler: adı, bir ipucu ve kontrolden geçemediğinde mesajı; hem basıldığında hem de ekran okuyucuda ona bağlı.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Continue with the fields empty: each one that is wrong shakes and says so under itself, and
// what is below makes room. Put it right and the message goes. The label, the hint and the message
// are tied to the input: a press on the label puts the caret in it.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [saved, setSaved] = useState(false)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-full max-w-lg flex-col gap-5"
        onInput={() => setSaved(false)}
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
      >
        <GlassFieldRow>
          <GlassField name="first">
            <GlassFieldLabel>First name</GlassFieldLabel>
            <GlassInput required autoComplete="given-name" clearable={false} className="w-full" />
            <GlassFieldError match="valueMissing">Enter your first name.</GlassFieldError>
          </GlassField>
          <GlassField name="middle">
            <GlassFieldLabel optional="Optional">Middle name</GlassFieldLabel>
            <GlassInput autoComplete="additional-name" clearable={false} className="w-full" />
          </GlassField>
        </GlassFieldRow>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" clearLabel="Clear email" />
          <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {saved ? 'Saved' : 'Continue'}
        </GlassButton>
      </form>
    </div>
  )
}
```

**Şunun için**

- Kitin herhangi bir kontrolü ya da kendi input'un için etiket, ipucu veya hata.
- Bir ayar satırı: sözcükler başta, sonda bir Switch ya da Select.
- Tek ad altında birkaç alan (`GlassFieldset`) ya da yan yana iki alan (`GlassFieldRow`).

**Şunun için değil**

- Değerleri göndermek, yanıtı beklemek ve sunucunun dediğini göstermek: alanları bir Form'a koy.
- Bir buton hakkında birkaç sözcük: Tooltip kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> Davranış (alanın hangi kontrole ait olduğu, id'ler, ARIA, tarayıcının kendi denetimleri ve mesajın ne zaman göründüğü) UI SDK'nın Field'ından gelir; bu yüzden Field `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassField name="email">
  <GlassFieldLabel>Email</GlassFieldLabel>
  <GlassInput type="email" required className="w-full" />
  <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
  <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
</GlassField>
```

Alan, içindeki kontrolü kendi bulur: Input, Textarea, Input Group, Number Input, Select, Date Reel, Switch, Checkbox, Radio Group, Slider ya da düz bir `<input>`. Cam bir alanın üstünde sözcükler içindeki yazıyla aynı hizadadır; gövdesi olmayan bir kontrolün üstünde onunla aynı yerden başlar. Mesaj, hareketiyle birlikte `GlassInputError`'ın hapıdır; ama burada değer düzelene kadar kalır ve altındakiler ona yer açar, böylece uzun bir formda her mesaj okunur.

Bir form kitaplığıyla karar da sözler de senindir: ikisini de ver, `match` yazma ve forma `noValidate` koy. Mesaj görünürken değişen sözler yeni bir mesaj olarak gelir. Boş değer metinde `''`, listede `[]`, seçimde `null`dır; sunucundan gelen `null` metni ve listeyi de boşaltır, `undefined` ise değeri kontrole bırakır.

```tsx
<form noValidate onSubmit={handleSubmit(save)}>
  <GlassField invalid={!!errors.tax}>
    <GlassFieldLabel>Tax number</GlassFieldLabel>
    <GlassInput {...register('tax', { required: 'This is needed.' })} className="w-full" />
    <GlassFieldError>{errors.tax?.message}</GlassFieldError>
  </GlassField>
</form>
```

react-hook-form odağı yanlış alana `ref` üzerinden götürür; Radio Group, Select ya da Date Picker'da onun için böyle bir ref yoktur. Uzun bir formda bunu `handleSubmit`'in ikinci argümanı olarak kendin yaz. GlassForm bunu kendiliğinden yapar.

```tsx
const toFirstWrong = (_: unknown, event?: React.BaseSyntheticEvent) => {
  const form = event?.target as HTMLFormElement | undefined
  const control = ':is(input, textarea, select, button, [tabindex="0"]):not([type=hidden], [aria-hidden=true], [tabindex="-1"])'
  setTimeout(() => form?.querySelector<HTMLElement>('[data-slot=field][data-invalid] ' + control)?.focus())
}

<form noValidate onSubmit={handleSubmit(save, toFirstWrong)}>{/* your fields */}</form>
```

## Örnekler

### Ayar satırları

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const people = [
  { value: 'everyone', label: 'Everyone' },
  { value: 'admins', label: 'Admins' },
  { value: 'nobody', label: 'Nobody' },
]

// Rows of settings: the words at the start, the control at the end. A press on a label flips its
// switch or goes to its list. The rows lie on one GlassPanel, with a hairline between them.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <div className="divide-y divide-current/15">
        <GlassField orientation="horizontal" name="summary" className="py-4">
          <GlassFieldLabel>Weekly summary</GlassFieldLabel>
          <GlassFieldHint>Every Monday, at nine</GlassFieldHint>
          <Switch label="" checked />
        </GlassField>
        <GlassField orientation="horizontal" name="mentions" className="py-4">
          <GlassFieldLabel>Mentions</GlassFieldLabel>
          <GlassFieldHint>When someone writes your name</GlassFieldHint>
          <Switch label="" checked={false} />
        </GlassField>
        <GlassField orientation="horizontal" name="invite" className="py-4">
          <GlassFieldLabel>Who can invite</GlassFieldLabel>
          <GlassSelect label="Who can invite" options={people} defaultValue="admins" className="w-36" />
        </GlassField>
        <GlassField orientation="horizontal" name="digest" disabled className="py-4">
          <GlassFieldLabel>Digest by post</GlassFieldLabel>
          <GlassFieldHint>Not where you live yet</GlassFieldHint>
          <Switch label="" checked={false} disabled />
        </GlassField>
      </div>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card, Select ve Switch.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/select.json https://liquidglasskit.vercel.app/r/switch.json
```

`orientation="horizontal"` etiketi ve ipucunu başa, kontrolü sona koyar; ikisi aynı hizada durur.

### Tek ad altında bir grup

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const speeds = [
  { value: 'day', label: 'Tomorrow, before noon' },
  { value: 'week', label: 'This week' },
]

// One group under one name, with a hint of its own. The kit's controls bring their labels
// themselves; in a field they leave the name to it (`label={null}`, `label=""`).
export default function Demo() {
  return (
    <GlassFieldset className="max-w-sm">
      <GlassFieldsetLegend>Delivery</GlassFieldsetLegend>
      <GlassFieldHint>To 14 Rua da Prata, Lisbon</GlassFieldHint>
      <GlassField name="speed">
        <GlassFieldLabel>Speed</GlassFieldLabel>
        <RadioGroup label={null} direction="horizontal" options={speeds} />
      </GlassField>
      <GlassField name="tip">
        <GlassFieldLabel optional="Optional">Tip for the driver, in euros</GlassFieldLabel>
        <RangeSlider label={null} value={2} max={10} />
      </GlassField>
      <GlassField name="neighbour">
        <Checkbox label="Leave it with a neighbour" checked={false} />
        <GlassFieldHint>Or we come back the next day.</GlassFieldHint>
      </GlassField>
    </GlassFieldset>
  )
}
```

Bu örnek ayrıca şunları kullanır: Radio Group ve Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radio-group.json https://liquidglasskit.vercel.app/r/slider.json
```

Kendi etiketini getiren bir kontrol adı alana bırakır: Switch ya da Checkbox'ta `label=""`, Radio Group ya da Slider'da `label={null}`. Select `label`'ını korur; onu burada yalnızca ekran okuyucu görür. Checkbox kendi sözcüklerini yanında tutabilir ve alandan yalnız ipucu ile hata alabilir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassField name` | `string` | — | Kontrolün gönderildiği ad; Form'un mesajları da alanı bununla bulur. |
| `GlassField orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Etiket kontrolün üstünde ya da sözcükler başta, kontrol sonda. |
| `GlassField invalid` | `boolean` | — | Senin kararın: `true` hataları hemen gösterir, `false` hiçbirini göstermez. Verilmezse tarayıcının denetimleri, bir gönderim başarısız olunca görünür. |
| `GlassField disabled` | `boolean` | `false` | Kontrolü kapatır ve sözcükleri soldurur. |
| `GlassFieldLabel optional` | `ReactNode` | — | Boş bırakılabilen alan için etiketten sonra sessiz bir sözcük. Sayfanın dilinde yaz. |
| `GlassFieldError match` | `ValidityKey \| boolean` | — | Bu mesajın ne zaman göründüğü: bir geçerlilik bayrağı (`'valueMissing'`, `'typeMismatch'`…), kendi hatan için `true` (içinde söz olduğu sürece, `invalid` ne derse desin görünür) ya da her sorun için boş. |
| `GlassFieldError hideAfter` | `number` | `0` | Mesajın kaldığı süre (ms); `0`, değer yanlış kaldıkça tutar. |
| `GlassFieldError onShownChange` | `(shown: boolean) => void` | — | Mesaj gelirken ve gitmeye başlarken çağrılır. |
| `GlassFieldset disabled` | `boolean` | `false` | Gruptaki bütün kontrolleri kapatır. |
| `GlassFieldHint` | `p props` | — | Alanını açıklar; doğrudan bir `GlassFieldset` içindeyse grubu. |
| `GlassFieldsetLegend` | `legend props` | — | Grubun adı. |
| `GlassFieldRow` | `div props` | — | Yan yana alanlar; satır 480 px'in altındaysa ikisi alt alta durur. |
| `className` | `string` | — | Parçaların herhangi birinde. Verdiğin `w-*` alanın, grubun ve satırın tam genişliğinin yerini alır. |

## Erişilebilirlik

- Etiket kontrole ad verir, ona basmak kontrole gider; ipucu ve mesaj onu açıklar.
- Başarısız bir denetim kontrolü `aria-invalid` olarak işaretler ve odağı ilk yanlış olana taşır. Hap, mesajın ekran okuyuculardan gizli bir resmidir; mesajın kendisi değer yanlış kaldıkça yerindedir.
- Grup, adını legend'inden alan yerel bir `<fieldset>`'tir.
- Hareketi azalt açıksa mesaj durduğu yerde solarak gelir, yeri hemen açılır ve hiçbir şey sallanmaz.

Source: https://liquidglasskit.vercel.app/tr/docs/field
